"""Probe the Picnic storefront API outside Home Assistant.

Step 1 of the project: before any integration code, check on a real account
(France first) which endpoints answer and what they return. Every response is
saved untouched under ``_exchanges/probe/<date>/`` (ignored by git) and a short
summary is printed. Nothing here is imported by the integration.

Credentials come from the environment (``PICNIC_USERNAME``, ``PICNIC_PASSWORD``,
``PICNIC_COUNTRY``) or, failing that, from ``_exchanges/credentials/picnic.env``
(``KEY=value`` lines). The auth token and the device id live in
``_exchanges/credentials/picnic_state.json``.

Two-factor authentication is split in two commands so that nothing waits for
input: ``login`` sends the code, ``verify CODE`` completes the login.

Only the standard library is used: the script runs with any Python 3.12+.

Usage::

    python scripts/probe.py login [--channel SMS|EMAIL]
    python scripts/probe.py verify CODE
    python scripts/probe.py read-all [--term TERM] [--gtin GTIN]
    python scripts/probe.py user
    python scripts/probe.py search TERM
    python scripts/probe.py article ID
    python scripts/probe.py gtin GTIN
    python scripts/probe.py cart
    python scripts/probe.py cart-add ID [COUNT]
    python scripts/probe.py cart-remove ID [COUNT]
    python scripts/probe.py slots
    python scripts/probe.py slot-set SLOT_ID
    python scripts/probe.py deliveries [STATUS ...]
    python scripts/probe.py delivery ID
    python scripts/probe.py purchases

Exit codes: 0 done, 1 request failed, 2 bad usage or missing credentials,
3 rate limited (429, never retried), 4 authentication needed.
"""

from __future__ import annotations

import argparse
from collections.abc import Callable, Iterator
from dataclasses import dataclass
from datetime import datetime
import hashlib
import json
import os
from pathlib import Path
import re
import secrets
import sys
import time
from typing import Any
from urllib import error, parse, request

API_VERSION = "15"
BASE_URL = "https://storefront-prod.{country}.picnicinternational.com/api/{version}"
APP_URL = "https://picnic.app/{country}"
CLIENT_ID = 30100
# The app's identity, as the two maintained libraries send it.
AGENT = "30100;1.252.0-15626;"
USER_AGENT = "okhttp/4.9.0"
AUTH_HEADER = "x-picnic-auth"
AUTH_ERROR_CODES = {"AUTH_ERROR", "AUTH_INVALID_CRED"}
# One request at a time, at least this many seconds apart.
MIN_INTERVAL = 1.5
TIMEOUT = 30
# Headers never written to disk.
SECRET_HEADERS = {AUTH_HEADER, "set-cookie", "cookie"}

ROOT = Path(__file__).resolve().parents[1]
CREDENTIALS_DIR = ROOT / "_exchanges" / "credentials"
ENV_FILE = CREDENTIALS_DIR / "picnic.env"
STATE_FILE = CREDENTIALS_DIR / "picnic_state.json"
OUTPUT_DIR = ROOT / "_exchanges" / "probe"


class ProbeStop(Exception):
    """Stop the run with an exit code and a message."""

    def __init__(self, code: int, message: str) -> None:
        """Keep the exit code next to the message."""

        super().__init__(message)
        self.code = code


@dataclass
class Response:
    """What came back from one request."""

    status: int
    headers: dict[str, str]
    content_type: str
    text: str
    data: Any
    path: Path


class _NoRedirect(request.HTTPRedirectHandler):
    """Let 3xx answers through so that their Location can be read."""

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def load_credentials() -> dict[str, str]:
    """Read the env file, then let the environment override it."""

    values: dict[str, str] = {}
    if ENV_FILE.exists():
        for raw_line in ENV_FILE.read_text(encoding="utf-8-sig").splitlines():
            line = raw_line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, value = line.split("=", 1)
            values[key.strip()] = value.strip().strip('"').strip("'")
    for key in ("PICNIC_USERNAME", "PICNIC_PASSWORD", "PICNIC_COUNTRY"):
        if os.environ.get(key):
            values[key] = os.environ[key]
    return values


def walk(node: Any) -> Iterator[dict]:
    """Yield every dict inside a JSON tree, depth first."""

    if isinstance(node, dict):
        yield node
        for value in node.values():
            yield from walk(value)
    elif isinstance(node, list):
        for item in node:
            yield from walk(item)


def euros(cents: Any) -> str:
    """Format an amount in cents, or a dash."""

    return f"{cents / 100:.2f} EUR" if isinstance(cents, int) else "-"


class Probe:
    """A minimal client that records everything it receives."""

    def __init__(self) -> None:
        """Load credentials and state, and prepare today's output folder."""

        self.credentials = load_credentials()
        self.country = self.credentials.get("PICNIC_COUNTRY", "FR").lower()
        self.base_url = BASE_URL.format(country=self.country, version=API_VERSION)
        self.state: dict[str, Any] = {}
        if STATE_FILE.exists():
            self.state = json.loads(STATE_FILE.read_text(encoding="utf-8"))
        if "device_id" not in self.state:
            # A device id of our own rather than the constant both libraries share.
            self.state["device_id"] = secrets.token_hex(8).upper()
            self.save_state()
        self.output = OUTPUT_DIR / datetime.now().strftime("%Y-%m-%d")
        self._no_redirect = request.build_opener(_NoRedirect)

    # State

    def save_state(self) -> None:
        """Write the token and the device id next to the credentials."""

        CREDENTIALS_DIR.mkdir(parents=True, exist_ok=True)
        STATE_FILE.write_text(json.dumps(self.state, indent=2), encoding="utf-8")

    @property
    def token(self) -> str | None:
        """The current auth token, if any."""

        return self.state.get("token")

    def _keep_token(self, headers: dict[str, str]) -> None:
        token = headers.get(AUTH_HEADER)
        if token and token != self.token:
            self.state["token"] = token
            self.state["token_saved_at"] = datetime.now().isoformat(timespec="seconds")
            self.save_state()

    # Requests

    def _throttle(self) -> None:
        # The last request time is kept in the state file, so that the gap also
        # holds between two runs of the script.
        last = self.state.get("last_request_at", 0.0)
        wait = MIN_INTERVAL - (time.time() - last)
        if wait > 0:
            time.sleep(min(wait, MIN_INTERVAL))
        self.state["last_request_at"] = time.time()
        self.save_state()

    def call(
        self,
        method: str,
        path: str,
        name: str,
        body: Any = None,
        *,
        picnic_headers: bool = True,
        authenticated: bool = True,
        follow_redirects: bool = True,
    ) -> Response:
        """Send one request, save what comes back, and return it."""

        url = path if path.startswith("https://") else self.base_url + path
        headers = {
            "User-Agent": USER_AGENT,
            "Content-Type": "application/json; charset=UTF-8",
            "Accept-Language": self.country,
        }
        if picnic_headers:
            headers["x-picnic-agent"] = AGENT
            headers["x-picnic-did"] = self.state["device_id"]
        if authenticated:
            if not self.token:
                raise ProbeStop(4, "No auth token yet: run `login` first.")
            headers[AUTH_HEADER] = self.token
        payload = None if body is None else json.dumps(body).encode("utf-8")
        req = request.Request(url, data=payload, headers=headers, method=method)

        self._throttle()
        opener = request.urlopen if follow_redirects else self._no_redirect.open
        try:
            with opener(req, timeout=TIMEOUT) as raw:
                status, raw_headers, content = raw.status, raw.headers, raw.read()
        except error.HTTPError as http_error:
            status, raw_headers = http_error.code, http_error.headers
            content = http_error.read()
        except error.URLError as url_error:
            raise ProbeStop(1, f"{name}: network error: {url_error.reason}") from None

        response_headers = {key.lower(): value for key, value in raw_headers.items()}
        self._keep_token(response_headers)
        content_type = response_headers.get("content-type", "")
        text = content.decode("utf-8", errors="replace")
        data = None
        if text and "json" in content_type:
            try:
                data = json.loads(text)
            except ValueError:
                data = None
        saved = self._save(
            name, method, url, body, status, response_headers, data, text
        )
        response = Response(status, response_headers, content_type, text, data, saved)

        if status == 429:
            retry_after = response_headers.get("retry-after", "not given")
            raise ProbeStop(
                3,
                f"{name}: rate limited (429), Retry-After: {retry_after}. "
                "Stopping without retrying.",
            )
        error_code = None
        if isinstance(data, dict) and isinstance(data.get("error"), dict):
            error_code = data["error"].get("code")
        if error_code in AUTH_ERROR_CODES or status == 401:
            raise ProbeStop(
                4,
                f"{name}: authentication refused ({error_code or status}): "
                "run `login` again.",
            )
        return response

    def _save(
        self,
        name: str,
        method: str,
        url: str,
        body: Any,
        status: int,
        headers: dict[str, str],
        data: Any,
        text: str,
    ) -> Path:
        self.output.mkdir(parents=True, exist_ok=True)
        path = self.output / f"{datetime.now().strftime('%H%M%S')}-{name}.json"
        if isinstance(body, dict) and "secret" in body:
            body = {**body, "secret": "<md5 of the password>"}
        record = {
            "request": {"method": method, "url": url, "body": body},
            "status": status,
            "headers": {k: v for k, v in headers.items() if k not in SECRET_HEADERS},
            "body": data if data is not None else text,
        }
        path.write_text(
            json.dumps(record, indent=2, ensure_ascii=False), encoding="utf-8"
        )
        return path


# Summaries: what to print about each answer. They only read, and tolerate any
# shape, since the point of the probe is to discover the shapes.


def describe(response: Response) -> str:
    """Sum up the answer itself in one line."""

    kind = "JSON" if response.data is not None else (response.content_type or "empty")
    return (
        f"HTTP {response.status}, {kind}, {len(response.text)} chars "
        f"-> {response.path.name}"
    )


def selling_units(data: Any) -> list[dict]:
    """Find the product tiles of a PML page, as the Python library does."""

    return [
        node["sellingUnit"]
        for node in walk(data)
        if node.get("type") == "SELLING_UNIT_TILE"
        and isinstance(node.get("sellingUnit"), dict)
    ]


def print_tiles(tiles: list[dict], limit: int = 15) -> None:
    """Print product tiles: id, name, price, unit."""

    for tile in tiles[:limit]:
        print(
            f"  {tile.get('id', '?'):<12} {euros(tile.get('display_price')):>10}  "
            f"{tile.get('name', '?')}  ({tile.get('unit_quantity', '')})"
        )
    if len(tiles) > limit:
        print(f"  ... and {len(tiles) - limit} more")


def print_rsc_hint(response: Response) -> None:
    """Say what a non-JSON answer (React Server Components) seems to hold."""

    ids = sorted(set(re.findall(r'"(s\d{5,})"', response.text)))
    print(f"  not JSON: {len(ids)} ids that look like products {ids[:10]}")


def cart_articles(cart: Any) -> list[dict]:
    """Find the articles of a cart or an order, whatever the nesting."""

    return [node for node in walk(cart) if node.get("type") == "ORDER_ARTICLE"]


def print_slots(slots: list[dict], selected: Any) -> None:
    """Print delivery slots, one per line; the selected one is starred."""

    selected_id = selected.get("slot_id") if isinstance(selected, dict) else None
    for slot in slots:
        mark = "*" if slot.get("slot_id") == selected_id else " "
        print(
            f" {mark}{slot.get('slot_id', '?')}  {slot.get('window_start', '?')} -> "
            f"{slot.get('window_end', '?')}  cut-off {slot.get('cut_off_time', '?')}"
            f"  available={slot.get('is_available')}"
            f"  min={euros(slot.get('minimum_order_value'))}"
        )


def print_cart(cart: Any) -> None:
    """Totals, articles and slot of a cart."""

    if not isinstance(cart, dict):
        return
    selected = (cart.get("selected_slot") or {}).get("slot_id", "-")
    print(
        f"  {cart.get('total_count', '?')} items, total "
        f"{euros(cart.get('total_price'))}, "
        f"{len(cart.get('delivery_slots') or [])} slots, selected: {selected}"
    )
    for article in cart_articles(cart):
        quantity = next(
            (
                decorator.get("quantity")
                for decorator in article.get("decorators") or []
                if decorator.get("type") == "QUANTITY"
            ),
            "?",
        )
        print(
            f"  {article.get('id', '?'):<12} x{quantity}  "
            f"{euros(article.get('price'))}  {article.get('name', '?')}"
        )


# Commands


def cmd_login(probe: Probe, channel: str) -> None:
    """Log in with the password, then ask for a 2FA code if Picnic wants one."""

    username = probe.credentials.get("PICNIC_USERNAME")
    password = probe.credentials.get("PICNIC_PASSWORD")
    if not username or not password:
        raise ProbeStop(
            2, f"Set PICNIC_USERNAME and PICNIC_PASSWORD, or fill {ENV_FILE}."
        )
    probe.state.pop("token", None)
    # The API wants the MD5 of the password, as the app sends it.
    secret = hashlib.md5(password.encode("utf-8")).hexdigest()
    response = probe.call(
        "POST",
        "/user/login",
        "login",
        {"key": username, "secret": secret, "client_id": CLIENT_ID},
        authenticated=False,
    )
    print(describe(response))
    data = response.data if isinstance(response.data, dict) else {}
    if response.status >= 400 or AUTH_HEADER not in response.headers:
        raise ProbeStop(1, f"Login failed: {data.get('error', response.text[:200])}")
    print("  token received")
    if not data.get("second_factor_authentication_required"):
        probe.state["pending_2fa"] = False
        probe.save_state()
        print("Logged in, no second factor asked.")
        return
    probe.state["pending_2fa"] = True
    probe.save_state()
    generated = probe.call(
        "POST", "/user/2fa/generate", "2fa-generate", {"channel": channel}
    )
    print(describe(generated))
    if generated.status >= 400:
        raise ProbeStop(1, f"Could not send the code: {generated.text[:200]}")
    print(f"A code was sent by {channel}: run `verify CODE`.")


def cmd_verify(probe: Probe, code: str) -> None:
    """Complete the login with the code received."""

    previous = probe.token
    response = probe.call("POST", "/user/2fa/verify", "2fa-verify", {"otp": code})
    print(describe(response))
    if response.status >= 400:
        raise ProbeStop(1, f"Code refused: {response.text[:200]}")
    probe.state["pending_2fa"] = False
    probe.save_state()
    renewed = "a new token" if probe.token != previous else "the same token"
    print(f"Second factor accepted, {renewed} kept.")


def cmd_user(probe: Probe) -> None:
    """Read the account and print its keys only: the values are personal."""

    response = probe.call("GET", "/user", "user", picnic_headers=False)
    print(describe(response))
    if isinstance(response.data, dict):
        print(f"  keys: {', '.join(sorted(response.data))}")


def cmd_search(probe: Probe, term: str) -> list[dict]:
    """Search the way the app does, through the search results page."""

    path = f"/pages/search-page-results?search_term={parse.quote(term)}"
    response = probe.call("GET", path, f"search-{re.sub(r'\W+', '_', term)}")
    print(describe(response))
    if response.data is None:
        print_rsc_hint(response)
        return []
    tiles = selling_units(response.data)
    print(f"  {len(tiles)} product tiles")
    print_tiles(tiles)
    return tiles


def cmd_article(probe: Probe, article_id: str) -> None:
    """Read a product page."""

    path = (
        f"/pages/product-details-page-root?id={parse.quote(article_id)}"
        "&show_category_action=true"
    )
    response = probe.call("GET", path, f"article-{article_id}")
    print(describe(response))
    if response.data is None:
        print_rsc_hint(response)
        return
    texts = [
        node["markdown"]
        for node in walk(response.data)
        if isinstance(node.get("markdown"), str)
    ]
    print(f"  {len(texts)} text blocks, first ones: {texts[:4]}")


def cmd_gtin(probe: Probe, gtin: str) -> str | None:
    """Follow the barcode link of the app until it names a product."""

    url = f"{APP_URL.format(country=probe.country)}/qr/gtin/{parse.quote(gtin)}"
    for hop in range(5):
        response = probe.call(
            "GET",
            url,
            f"gtin-{gtin}-{hop}",
            authenticated=False,
            follow_redirects=False,
        )
        location = response.headers.get("location", "")
        print(f"  {describe(response)}  Location: {location or '-'}")
        found = re.search(r";id=([^;&/?]+)", location)
        if found:
            print(f"  product id: {found.group(1)}")
            return found.group(1)
        if not location or "storefront" in location:
            print("  no product for this barcode")
            return None
        url = parse.urljoin(url, location)
    print("  too many redirects")
    return None


def cmd_cart(probe: Probe) -> None:
    """Read the current cart."""

    response = probe.call("GET", "/cart", "cart")
    print(describe(response))
    print_cart(response.data)


def cmd_cart_change(probe: Probe, action: str, article_id: str, count: int) -> None:
    """Add or remove a product; the answer is the new cart."""

    path = "/cart/add_product" if action == "add" else "/cart/remove_product"
    response = probe.call(
        "POST",
        path,
        f"cart-{action}-{article_id}",
        {"product_id": article_id, "count": count},
    )
    print(describe(response))
    print_cart(response.data)


def cmd_slots(probe: Probe) -> None:
    """Read delivery slots, from the cart and from the older endpoint."""

    cart = probe.call("GET", "/cart", "cart-for-slots")
    print(describe(cart))
    if isinstance(cart.data, dict):
        print_slots(
            cart.data.get("delivery_slots") or [], cart.data.get("selected_slot")
        )
    legacy = probe.call(
        "GET", "/cart/delivery_slots", "delivery-slots", picnic_headers=False
    )
    print(f"  /cart/delivery_slots: {describe(legacy)}")


def cmd_slot_set(probe: Probe, slot_id: str) -> None:
    """Choose a delivery slot for the current cart."""

    response = probe.call(
        "POST", "/cart/set_delivery_slot", f"slot-set-{slot_id}", {"slot_id": slot_id}
    )
    print(describe(response))
    if isinstance(response.data, dict):
        selected = (response.data.get("selected_slot") or {}).get("slot_id", "-")
        print(f"  selected now: {selected}")


def cmd_deliveries(probe: Probe, statuses: list[str]) -> list[dict]:
    """Read delivery summaries, newest first, filtered by status if given."""

    name = "deliveries-" + ("-".join(statuses).lower() or "all")
    response = probe.call(
        "POST", "/deliveries/summary", name, statuses, picnic_headers=False
    )
    print(describe(response))
    deliveries = response.data if isinstance(response.data, list) else []
    for delivery in deliveries[:15]:
        slot = delivery.get("slot") or {}
        print(
            f"  {delivery.get('delivery_id', '?')}  {delivery.get('status', '?'):<10} "
            f"{slot.get('window_start', '?')}  "
            f"{len(delivery.get('orders') or [])} orders"
        )
    if len(deliveries) > 15:
        print(f"  ... and {len(deliveries) - 15} more")
    return deliveries


def cmd_delivery(probe: Probe, delivery_id: str) -> None:
    """Read one delivery with its orders and articles."""

    response = probe.call(
        "GET",
        f"/deliveries/{parse.quote(delivery_id)}",
        f"delivery-{delivery_id}",
        picnic_headers=False,
    )
    print(describe(response))
    if isinstance(response.data, dict):
        print(
            f"  status {response.data.get('status', '?')}, "
            f"{len(response.data.get('orders') or [])} orders, "
            f"{len(cart_articles(response.data))} articles; "
            f"keys: {', '.join(sorted(response.data))}"
        )


def cmd_purchases(probe: Probe) -> None:
    """Read the app's purchases page: products bought before."""

    response = probe.call("GET", "/pages/purchases-page-root", "purchases")
    print(describe(response))
    if response.data is None:
        print_rsc_hint(response)
        return
    tiles = selling_units(response.data)
    print(f"  {len(tiles)} product tiles")
    print_tiles(tiles)


def probe_deliveries(probe: Probe) -> None:
    """Read all deliveries, the current ones, then the newest in detail."""

    deliveries = cmd_deliveries(probe, [])
    cmd_deliveries(probe, ["CURRENT"])
    if deliveries and deliveries[0].get("delivery_id"):
        cmd_delivery(probe, deliveries[0]["delivery_id"])


def probe_search(probe: Probe, term: str) -> None:
    """Search, then read the product page of the first result."""

    tiles = cmd_search(probe, term)
    if tiles and tiles[0].get("id"):
        cmd_article(probe, tiles[0]["id"])


def cmd_read_all(probe: Probe, term: str, gtin: str | None) -> None:
    """Run every read-only call in a row; nothing in the account changes."""

    steps: list[tuple[str, Callable[[], object]]] = [
        ("user", lambda: cmd_user(probe)),
        ("cart", lambda: cmd_cart(probe)),
        ("slots", lambda: cmd_slots(probe)),
        ("deliveries", lambda: probe_deliveries(probe)),
        ("search", lambda: probe_search(probe, term)),
        ("purchases", lambda: cmd_purchases(probe)),
    ]
    if gtin:
        steps.append(("gtin", lambda: cmd_gtin(probe, gtin)))
    failed = []
    for title, step in steps:
        print(f"\n== {title}")
        try:
            step()
        except ProbeStop as stop:
            if stop.code in (3, 4):
                raise
            print(f"  failed: {stop}")
            failed.append(title)
        except Exception as unexpected:  # a probe reports and goes on
            print(f"  failed: {type(unexpected).__name__}: {unexpected}")
            failed.append(title)
    print(f"\nSaved in {probe.output}")
    if failed:
        raise ProbeStop(1, f"Failed steps: {', '.join(failed)}")


def build_parser() -> argparse.ArgumentParser:
    """Describe the command line."""

    parser = argparse.ArgumentParser(
        description="Probe the Picnic API on a real account."
    )
    commands = parser.add_subparsers(dest="command", required=True)
    login = commands.add_parser("login", help="log in; sends a 2FA code if needed")
    login.add_argument("--channel", default="SMS", choices=["SMS", "EMAIL"])
    verify = commands.add_parser("verify", help="complete the login with the code")
    verify.add_argument("code")
    read_all = commands.add_parser("read-all", help="every read-only call in a row")
    read_all.add_argument("--term", default="lait")
    read_all.add_argument("--gtin")
    commands.add_parser("user", help="the account (keys only)")
    commands.add_parser("search", help="search products").add_argument("term")
    commands.add_parser("article", help="a product page").add_argument("id")
    commands.add_parser("gtin", help="product id from a barcode").add_argument("gtin")
    commands.add_parser("cart", help="the current cart")
    for action in ("add", "remove"):
        change = commands.add_parser(
            f"cart-{action}", help=f"{action} a product (changes the real cart)"
        )
        change.add_argument("id")
        change.add_argument("count", nargs="?", type=int, default=1)
    commands.add_parser("slots", help="delivery slots")
    slot_set = commands.add_parser(
        "slot-set", help="choose a slot (changes the real cart)"
    )
    slot_set.add_argument("slot_id")
    deliveries = commands.add_parser("deliveries", help="delivery summaries")
    deliveries.add_argument("statuses", nargs="*")
    commands.add_parser("delivery", help="one delivery").add_argument("id")
    commands.add_parser("purchases", help="the purchases page")
    return parser


def main(argv: list[str] | None = None) -> int:
    """Run one command and turn failures into exit codes."""

    # Windows writes redirected output in its ANSI code page, which loses accents.
    for stream in (sys.stdout, sys.stderr):
        stream.reconfigure(encoding="utf-8")
    args = build_parser().parse_args(argv)
    probe = Probe()
    print(f"Picnic {probe.country.upper()} - {args.command}")
    commands: dict[str, Callable[[], object]] = {
        "login": lambda: cmd_login(probe, args.channel),
        "verify": lambda: cmd_verify(probe, args.code),
        "read-all": lambda: cmd_read_all(probe, args.term, args.gtin),
        "user": lambda: cmd_user(probe),
        "search": lambda: cmd_search(probe, args.term),
        "article": lambda: cmd_article(probe, args.id),
        "gtin": lambda: cmd_gtin(probe, args.gtin),
        "cart": lambda: cmd_cart(probe),
        "cart-add": lambda: cmd_cart_change(probe, "add", args.id, args.count),
        "cart-remove": lambda: cmd_cart_change(probe, "remove", args.id, args.count),
        "slots": lambda: cmd_slots(probe),
        "slot-set": lambda: cmd_slot_set(probe, args.slot_id),
        "deliveries": lambda: cmd_deliveries(
            probe, [status.upper() for status in args.statuses]
        ),
        "delivery": lambda: cmd_delivery(probe, args.id),
        "purchases": lambda: cmd_purchases(probe),
    }
    try:
        commands[args.command]()
    except ProbeStop as stop:
        print(f"Stopped: {stop}", file=sys.stderr)
        return stop.code
    return 0


if __name__ == "__main__":
    sys.exit(main())
