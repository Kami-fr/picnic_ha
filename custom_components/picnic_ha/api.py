"""Client for the Picnic storefront API, the one the mobile app talks to.

Picnic publishes no API: these endpoints are the app's, and they change without
notice. Everything that knows a URL or a header lives here; the answers become
tolerant models in `models.py`. Each call was checked on a French account with
`scripts/probe.py` first (see `docs/probe.md`).
"""

from __future__ import annotations

import asyncio
from collections import deque
from collections.abc import Callable
from dataclasses import dataclass, replace
from datetime import UTC, datetime
from email.utils import parsedate_to_datetime
import hashlib
import json
import math
import re
import secrets
import time
from typing import Any
from urllib.parse import quote, urljoin

import aiohttp

from .models import (
    Aisle,
    Cart,
    DeliveryPosition,
    DeliverySummary,
    Product,
    ProductPage,
    aisles_from_page,
    delivered_products,
    product_page,
    products_from_page,
)

API_VERSION = "15"
#: The app's « Nouveautés »: its id names a year, it may change one day.
NEW_PAGE = "new_page_2024"
BASE_URL = "https://storefront-prod.{country}.picnicinternational.com/api/{version}"
APP_URL = "https://picnic.app/{country}"
#: Product pictures, readable without logging in.
IMAGE_URL = (
    "https://storefront-prod.{country}.picnicinternational.com"
    "/static/images/{image_id}/{size}.png"
)
CLIENT_ID = 30100
# The app's identity, as the two maintained libraries send it.
AGENT = "30100;1.252.0-15626;"
USER_AGENT = "okhttp/4.9.0"
AUTH_HEADER = "x-picnic-auth"
AUTH_ERROR_CODES = frozenset({"AUTH_ERROR", "AUTH_INVALID_CRED"})

#: One request at a time, at least this many seconds apart: the API belongs to
#: an app, and a client that hammers it is the first to be blocked.
MIN_INTERVAL = 1.5
#: Seconds without a request after a 429 that does not say how long to wait.
DEFAULT_PAUSE = 600.0
TIMEOUT = aiohttp.ClientTimeout(total=30)
#: How many requests, and how many failures, the diagnostics tell about.
KEPT_REQUESTS = 50
KEPT_FAILURES = 20
#: A barcode link goes through two redirects; more means something changed.
MAX_REDIRECTS = 5
_GTIN_PRODUCT_ID = re.compile(r";id=([^;&/?]+)")

#: Where a second-factor code can go; lowercase, as the config flow shows them.
TWO_FACTOR_CHANNELS = ("sms", "email")


class PicnicError(Exception):
    """Anything that went wrong while talking to Picnic."""


class PicnicConnectionError(PicnicError):
    """Picnic could not be reached, or did not answer in time."""


class PicnicAuthError(PicnicError):
    """The credentials or the token were refused."""


class PicnicTwoFactorError(PicnicError):
    """The second-factor code was refused."""


class PicnicRateLimitedError(PicnicError):
    """Picnic answered 429. Never retried here: the caller waits."""

    def __init__(self, retry_after: str | None) -> None:
        """Keep what Picnic said about waiting."""

        super().__init__(f"Rate limited by Picnic, retry after {retry_after}")
        self.retry_after = retry_after


class PicnicResponseError(PicnicError):
    """Picnic answered with an error, or with something unexpected."""

    def __init__(self, status: int, code: str | None, message: str) -> None:
        """Keep the status and Picnic's own error code."""

        super().__init__(f"Picnic answered {status} ({code or 'no code'}): {message}")
        self.status = status
        self.code = code


def error_key(err: PicnicError) -> str:
    """Name an error, as the translations and the panel do."""

    if isinstance(err, PicnicAuthError):
        return "auth_failed"
    if isinstance(err, PicnicRateLimitedError):
        return "rate_limited"
    if isinstance(err, PicnicConnectionError):
        return "cannot_connect"
    return "unexpected_answer"


def pause_of(retry_after: str | None) -> float:
    """Return the seconds a `Retry-After` header asks for, a number or a date."""

    if retry_after is None:
        return DEFAULT_PAUSE
    try:
        pause = float(retry_after)
    except ValueError:
        try:
            until = parsedate_to_datetime(retry_after)
            pause = (until - datetime.now(UTC)).total_seconds()
        except TypeError, ValueError:
            return DEFAULT_PAUSE
    return pause if math.isfinite(pause) and pause >= 0 else DEFAULT_PAUSE


@dataclass(frozen=True)
class LoginResult:
    """What a password login says."""

    user_id: str
    second_factor_required: bool


@dataclass(frozen=True)
class _Answer:
    status: int
    headers: dict[str, str]
    data: Any


def new_device_id() -> str:
    """Return a device id of our own, rather than the one the libraries share."""

    return secrets.token_hex(8).upper()


def _error_code(data: Any) -> str | None:
    if isinstance(data, dict) and isinstance(data.get("error"), dict):
        code = data["error"].get("code")
        return code if isinstance(code, str) else None
    return None


def _error_message(data: Any) -> str:
    if isinstance(data, dict) and isinstance(data.get("error"), dict):
        return str(data["error"].get("message", ""))
    return str(data)[:200]


class PicnicClient:
    """Talk to Picnic on behalf of one account."""

    def __init__(
        self,
        session: aiohttp.ClientSession,
        country: str,
        *,
        token: str | None = None,
        device_id: str | None = None,
        on_token: Callable[[str], None] | None = None,
        base_url: str | None = None,
        app_url: str | None = None,
        min_interval: float = MIN_INTERVAL,
    ) -> None:
        """Prepare a client; nothing is sent before the first call.

        `on_token` hears every new token Picnic hands out, so that the caller
        can store it. `base_url`, `app_url` and `min_interval` exist for tests.
        """

        self._session = session
        self._country = country.lower()
        self._token = token
        self._device_id = device_id or new_device_id()
        self._on_token = on_token
        self._base_url = base_url or BASE_URL.format(
            country=self._country, version=API_VERSION
        )
        self._app_url = app_url or APP_URL.format(country=self._country)
        self._min_interval = min_interval
        self._lock = asyncio.Lock()
        #: For whoever reads the cart, then changes it accordingly.
        self.cart_lock = asyncio.Lock()
        self._last_request = 0.0
        # Set by a 429: nothing leaves before.
        self._resume_at = 0.0
        #: The last requests, and the last that failed, for the diagnostics.
        self.requests: deque[dict[str, Any]] = deque(maxlen=KEPT_REQUESTS)
        self.failures: deque[dict[str, Any]] = deque(maxlen=KEPT_FAILURES)

    @property
    def token(self) -> str | None:
        """Return the current auth token."""

        return self._token

    @property
    def country(self) -> str:
        """Return the country of the shop, in lower case."""

        return self._country

    @property
    def device_id(self) -> str:
        """Return the device id sent with every request."""

        return self._device_id

    @property
    def pause(self) -> float:
        """Return the seconds left of the pause Picnic asked for."""

        return max(0.0, self._resume_at - time.monotonic())

    # Transport

    async def _request(
        self,
        method: str,
        path: str,
        body: Any = None,
        *,
        authenticated: bool = True,
        follow_redirects: bool = True,
    ) -> _Answer:
        """Send one request, and remember how it went."""

        # Neither what was sent nor what came back: both can be personal.
        note: dict[str, Any] = {
            "at": datetime.now(UTC).isoformat(timespec="seconds"),
            "request": f"{method} {path}",
        }
        try:
            answer = await self._send(
                method,
                path,
                body,
                authenticated=authenticated,
                follow_redirects=follow_redirects,
            )
        except PicnicError as err:
            note["error"] = type(err).__name__
            if isinstance(err, PicnicResponseError):
                note |= {"status": err.status, "code": err.code}
            self.failures.append(note)
            raise
        else:
            note["status"] = answer.status
        finally:
            self.requests.append(note)
        return answer

    async def _send(
        self,
        method: str,
        path: str,
        body: Any = None,
        *,
        authenticated: bool = True,
        follow_redirects: bool = True,
    ) -> _Answer:
        """Send one request, in turn with every other one, and read the answer."""

        url = (
            path if path.startswith(("http://", "https://")) else self._base_url + path
        )
        headers = {
            "User-Agent": USER_AGENT,
            "Content-Type": "application/json; charset=UTF-8",
            "Accept-Language": self._country,
            "x-picnic-agent": AGENT,
            "x-picnic-did": self._device_id,
        }
        if authenticated:
            if not self._token:
                raise PicnicAuthError("Not logged in")
            headers[AUTH_HEADER] = self._token

        async with self._lock:
            # Checked in turn: what was already waiting must not leave either.
            if self.pause:
                raise PicnicRateLimitedError(str(math.ceil(self.pause)))
            wait = self._min_interval - (time.monotonic() - self._last_request)
            if wait > 0:
                await asyncio.sleep(wait)
            try:
                async with self._session.request(
                    method,
                    url,
                    json=body,
                    headers=headers,
                    timeout=TIMEOUT,
                    allow_redirects=follow_redirects,
                ) as response:
                    status = response.status
                    response_headers = {
                        key.lower(): value for key, value in response.headers.items()
                    }
                    if status == 429:
                        self._resume_at = time.monotonic() + pause_of(
                            response_headers.get("retry-after")
                        )
                    text = await response.text()
            except (aiohttp.ClientError, TimeoutError) as err:
                raise PicnicConnectionError(str(err) or type(err).__name__) from err
            finally:
                self._last_request = time.monotonic()

        data: Any = None
        if text:
            if "json" in response_headers.get("content-type", ""):
                # A search page weighs a megabyte: parsed off the event loop.
                try:
                    data = await asyncio.to_thread(json.loads, text)
                except ValueError as err:
                    raise PicnicResponseError(status, None, "invalid JSON") from err
            else:
                data = text

        if (token := response_headers.get(AUTH_HEADER)) and token != self._token:
            self._token = token
            if self._on_token is not None:
                self._on_token(token)

        if status == 429:
            raise PicnicRateLimitedError(response_headers.get("retry-after"))
        code = _error_code(data)
        if status == 401 or code in AUTH_ERROR_CODES:
            raise PicnicAuthError(_error_message(data))
        if status >= 400 or code is not None:
            raise PicnicResponseError(status, code, _error_message(data))
        return _Answer(status, response_headers, data)

    # Login

    async def login(self, username: str, password: str) -> LoginResult:
        """Log in with a password; Picnic may then want a second factor."""

        # Picnic wants the MD5 of the password, as the app sends it.
        secret = hashlib.md5(password.encode("utf-8")).hexdigest()
        self._token = None
        answer = await self._request(
            "POST",
            "/user/login",
            {"key": username, "secret": secret, "client_id": CLIENT_ID},
            authenticated=False,
        )
        data = answer.data if isinstance(answer.data, dict) else {}
        if not self._token or not data.get("user_id"):
            raise PicnicAuthError("Picnic gave no token")
        return LoginResult(
            user_id=str(data["user_id"]),
            second_factor_required=bool(
                data.get("second_factor_authentication_required")
            ),
        )

    async def request_code(self, channel: str) -> None:
        """Have Picnic send a second-factor code by SMS or email."""

        await self._request("POST", "/user/2fa/generate", {"channel": channel.upper()})

    async def verify_code(self, code: str) -> None:
        """Complete the login with the code received; Picnic renews the token."""

        try:
            await self._request("POST", "/user/2fa/verify", {"otp": code.strip()})
        except PicnicResponseError as err:
            raise PicnicTwoFactorError(str(err)) from err

    # Account and cart

    async def get_user(self) -> dict[str, Any]:
        """Return the account, as Picnic describes it."""

        answer = await self._request("GET", "/user")
        return answer.data if isinstance(answer.data, dict) else {}

    async def get_cart(self) -> Cart:
        """Return the cart, with its delivery slots."""

        return Cart.from_api((await self._request("GET", "/cart")).data)

    async def add_product(self, product_id: str, count: int = 1) -> Cart:
        """Add a product to the cart and return the cart."""

        answer = await self._request(
            "POST", "/cart/add_product", {"product_id": product_id, "count": count}
        )
        return Cart.from_api(answer.data)

    async def remove_product(self, product_id: str, count: int = 1) -> Cart:
        """Remove a product from the cart and return the cart."""

        answer = await self._request(
            "POST", "/cart/remove_product", {"product_id": product_id, "count": count}
        )
        return Cart.from_api(answer.data)

    async def set_delivery_slot(self, slot_id: str) -> Cart:
        """Choose the delivery slot of the cart and return the cart."""

        answer = await self._request(
            "POST", "/cart/set_delivery_slot", {"slot_id": slot_id}
        )
        return Cart.from_api(answer.data)

    # Catalogue

    async def _page[T](self, path: str, read: Callable[[Any], T]) -> T:
        """Get a page of the app and read it.

        Off the event loop: a page is a tree of widgets that can weigh two
        megabytes, and walking it takes a moment.
        """

        answer = await self._request("GET", f"/pages/{path}")
        return await asyncio.to_thread(read, answer.data)

    async def search(self, term: str) -> list[Product]:
        """Search products the way the app does, through its results page."""

        return await self._page(
            f"search-page-results?search_term={quote(term)}", products_from_page
        )

    async def get_promotions(self) -> list[Product]:
        """Return the products of the app's promotions page."""

        return await self._page("promo-page-root", products_from_page)

    async def get_new_products(self) -> list[Product]:
        """Return the products of the app's « Nouveautés » page: all of them new."""

        products = await self._page(NEW_PAGE, products_from_page)
        return [replace(product, is_new=True) for product in products]

    async def get_aisles(self) -> list[Aisle]:
        """Return the aisles of the shop, in the order of the app."""

        return await self._page("search-page-root", aisles_from_page)

    async def get_sections(self, aisle_id: str) -> list[Aisle]:
        """Return the sections of an aisle, in the order of the app."""

        return await self._page(
            f"L1-category-page-root?category_id={quote(aisle_id)}", aisles_from_page
        )

    async def get_section(
        self, section_id: str, family_id: str | None = None
    ) -> list[Product]:
        """Return every product of a section of an aisle, family by family."""

        path = f"L2-category-page-root?category_id={quote(section_id)}"
        if family_id is not None:
            # The family the page opens on; it lists the others all the same.
            path += f"&l3_category_id={quote(family_id)}"
        return await self._page(path, products_from_page)

    async def get_product_page(self, product_id: str) -> ProductPage:
        """Return where a product stands in the shop and what is in it."""

        return await self._page(
            f"product-details-page-root?id={quote(product_id)}"
            "&show_category_action=true",
            product_page,
        )

    def image_url(self, image_id: str, size: str = "medium") -> str:
        """Return the address of a product picture; nothing is sent.

        "medium" for a list; "large", a quarter of a megabyte, to look closer.
        """

        return IMAGE_URL.format(
            country=self._country, image_id=quote(image_id), size=size
        )

    async def product_id_from_gtin(self, gtin: str) -> str | None:
        """Follow the app's barcode link until it names a product."""

        url = f"{self._app_url}/qr/gtin/{quote(gtin)}"
        for _ in range(MAX_REDIRECTS):
            answer = await self._request(
                "GET", url, authenticated=False, follow_redirects=False
            )
            location = answer.headers.get("location", "")
            if found := _GTIN_PRODUCT_ID.search(location):
                return found.group(1)
            if not location or answer.status not in (301, 302, 303, 307, 308):
                return None
            url = urljoin(url, location)
        return None

    # Deliveries

    async def get_deliveries(
        self, statuses: list[str] | None = None
    ) -> list[DeliverySummary]:
        """Return delivery summaries, newest first, of the given statuses."""

        answer = await self._request("POST", "/deliveries/summary", statuses or [])
        items = answer.data if isinstance(answer.data, list) else []
        return [
            delivery
            for item in items
            if (delivery := DeliverySummary.from_api(item)) is not None
        ]

    async def get_delivered_products(self, delivery_id: str) -> dict[str, int]:
        """Return how many of each product a delivery brought."""

        answer = await self._request(
            "GET", f"/deliveries/{quote(delivery_id, safe='')}"
        )
        return delivered_products(answer.data)

    async def get_delivery_position(self, delivery_id: str) -> DeliveryPosition:
        """Return where a delivery stands; Picnic tracks it only on its day."""

        answer = await self._request(
            "GET", f"/deliveries/{quote(delivery_id, safe='')}/position"
        )
        return DeliveryPosition.from_api(answer.data)
