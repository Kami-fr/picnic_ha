"""The client, against a local HTTP server playing Picnic."""

from __future__ import annotations

import asyncio
from collections.abc import AsyncIterator, Callable
from dataclasses import dataclass, field
from datetime import UTC, datetime, timedelta
from email.utils import format_datetime
import hashlib
import json
from typing import Any

from aiohttp import ClientSession, web
from aiohttp.test_utils import TestServer
import pytest

from custom_components.picnic_ha.api import (
    AUTH_HEADER,
    DEFAULT_PAUSE,
    PicnicAuthError,
    PicnicClient,
    PicnicConnectionError,
    PicnicRateLimitedError,
    PicnicResponseError,
    PicnicTwoFactorError,
    pause_of,
)
from custom_components.picnic_ha.models import ProductPage

from .conftest import article, cart_answer, delivery_detail, search_answer

Handler = Callable[[web.Request], Any]


@dataclass
class FakePicnic:
    """What the server was asked, and how it answers."""

    routes: dict[tuple[str, str], Handler] = field(default_factory=dict)
    requests: list[dict[str, Any]] = field(default_factory=list)

    async def handle(self, request: web.Request) -> web.StreamResponse:
        body = await request.text()
        self.requests.append(
            {
                "method": request.method,
                "path": request.path_qs,
                "headers": dict(request.headers),
                "json": json.loads(body) if body else None,
            }
        )
        handler = self.routes.get((request.method, request.path))
        if handler is None:
            return web.json_response({"error": {"code": "NOT_FOUND"}}, status=404)
        return handler(request)


@pytest.fixture
async def picnic() -> AsyncIterator[tuple[FakePicnic, PicnicClient, list[str]]]:
    """Return the fake server, a client logged in to it, and the tokens it heard."""

    fake = FakePicnic()
    app = web.Application()
    app.router.add_route("*", "/{tail:.*}", fake.handle)
    server = TestServer(app)
    await server.start_server()
    tokens: list[str] = []
    async with ClientSession() as session:
        client = PicnicClient(
            session,
            "FR",
            token="token-1",
            device_id="DEVICE",
            on_token=tokens.append,
            base_url=str(server.make_url("/api/15")),
            app_url=str(server.make_url("/app/fr")),
            min_interval=0,
        )
        yield fake, client, tokens
    await server.close()


def answer(data: Any, status: int = 200, token: str | None = None) -> Handler:
    """Return a handler answering `data` as JSON, with a token if given."""

    def handler(_: web.Request) -> web.Response:
        headers = {AUTH_HEADER: token} if token else None
        if data is None:
            return web.Response(status=status, headers=headers)
        return web.json_response(data, status=status, headers=headers)

    return handler


async def test_login_sends_the_md5_and_keeps_the_token(picnic) -> None:
    fake, client, tokens = picnic
    fake.routes["POST", "/api/15/user/login"] = answer(
        {"user_id": "u1", "second_factor_authentication_required": True},
        token="token-2",
    )

    result = await client.login("me@example.com", "secret")

    assert (result.user_id, result.second_factor_required) == ("u1", True)
    sent = fake.requests[0]
    assert sent["json"] == {
        "key": "me@example.com",
        "secret": hashlib.md5(b"secret").hexdigest(),
        "client_id": 30100,
    }
    # No old token goes along with a login.
    assert AUTH_HEADER not in {k.lower() for k in sent["headers"]}
    assert client.token == "token-2"
    assert tokens == ["token-2"]


async def test_login_refused(picnic) -> None:
    fake, client, _ = picnic
    fake.routes["POST", "/api/15/user/login"] = answer(
        {"error": {"code": "AUTH_INVALID_CRED", "message": "Wrong"}}, status=400
    )

    with pytest.raises(PicnicAuthError):
        await client.login("me@example.com", "wrong")


async def test_second_factor(picnic) -> None:
    fake, client, tokens = picnic
    fake.routes["POST", "/api/15/user/2fa/generate"] = answer(None, status=204)
    fake.routes["POST", "/api/15/user/2fa/verify"] = answer(
        None, status=204, token="token-3"
    )

    await client.request_code("sms")
    await client.verify_code(" 123456 ")

    assert fake.requests[0]["json"] == {"channel": "SMS"}
    assert fake.requests[1]["json"] == {"otp": "123456"}
    assert fake.requests[1]["headers"][AUTH_HEADER] == "token-1"
    assert tokens == ["token-3"]


async def test_second_factor_refused(picnic) -> None:
    fake, client, _ = picnic
    fake.routes["POST", "/api/15/user/2fa/verify"] = answer(
        {"error": {"code": "OTP_INVALID", "message": "Invalid"}}, status=400
    )

    with pytest.raises(PicnicTwoFactorError):
        await client.verify_code("000000")


async def test_app_headers_go_with_every_request(picnic) -> None:
    fake, client, _ = picnic
    fake.routes["GET", "/api/15/user"] = answer({"firstname": "A"})

    assert await client.get_user() == {"firstname": "A"}

    headers = fake.requests[0]["headers"]
    assert headers["x-picnic-did"] == "DEVICE"
    assert headers["x-picnic-agent"].startswith("30100;")
    assert headers["Accept-Language"] == "fr"


async def test_cart_changes(picnic) -> None:
    fake, client, _ = picnic
    for path in ("add_product", "remove_product", "set_delivery_slot"):
        fake.routes["POST", f"/api/15/cart/{path}"] = answer(cart_answer())

    cart = await client.add_product("s1000001", 2)
    await client.remove_product("s1000001")
    await client.set_delivery_slot("slot-a")

    assert cart.total_count == 3
    assert [r["json"] for r in fake.requests] == [
        {"product_id": "s1000001", "count": 2},
        {"product_id": "s1000001", "count": 1},
        {"slot_id": "slot-a"},
    ]


async def test_search(picnic) -> None:
    fake, client, _ = picnic
    fake.routes["GET", "/api/15/pages/search-page-results"] = answer(search_answer())

    products = await client.search("lait demi-écrémé")

    assert [p.id for p in products] == ["s1000001", "s1000003"]
    assert fake.requests[0]["path"].endswith(
        "search_term=lait%20demi-%C3%A9cr%C3%A9m%C3%A9"
    )


async def test_pages_of_the_shop(picnic) -> None:
    fake, client, _ = picnic
    page = search_answer()
    for name in (
        "promo-page-root",
        "search-page-root",
        "L1-category-page-root",
        "L2-category-page-root",
        "product-details-page-root",
        "new_page_2024",
    ):
        fake.routes["GET", f"/api/15/pages/{name}"] = answer(page)

    assert [p.id for p in await client.get_promotions()] == ["s1000001", "s1000003"]
    assert await client.get_aisles() == []
    assert await client.get_sections("581") == []
    assert len(await client.get_section("626", "826")) == 2
    assert len(await client.get_section("626")) == 2
    assert await client.get_product_page("s1") == ProductPage(None, "")
    new = await client.get_new_products()
    assert [(p.id, p.is_new) for p in new] == [("s1000001", True), ("s1000003", True)]

    assert [request["path"].rsplit("/", 1)[1] for request in fake.requests] == [
        "promo-page-root",
        "search-page-root",
        "L1-category-page-root?category_id=581",
        "L2-category-page-root?category_id=626&l3_category_id=826",
        "L2-category-page-root?category_id=626",
        "product-details-page-root?id=s1&show_category_action=true",
        "new_page_2024",
    ]


async def test_barcode_follows_redirects_without_the_token(picnic) -> None:
    fake, client, _ = picnic

    def redirect(location: str) -> Handler:
        def handler(_: web.Request) -> web.Response:
            return web.Response(status=302, headers={"Location": location})

        return handler

    fake.routes["GET", "/app/fr/qr/gtin/3240931547213"] = redirect("/resolver/3240")
    fake.routes["GET", "/resolver/3240"] = redirect(
        "https://picnic.app/link/store/storefront/product-detail;id=s1080007"
    )

    assert await client.product_id_from_gtin("3240931547213") == "s1080007"
    assert all(AUTH_HEADER not in r["headers"] for r in fake.requests)


async def test_unknown_barcode(picnic) -> None:
    fake, client, _ = picnic
    fake.routes["GET", "/app/fr/qr/gtin/0000"] = answer({"ok": True})

    assert await client.product_id_from_gtin("0000") is None


async def test_deliveries(picnic) -> None:
    fake, client, _ = picnic
    fake.routes["POST", "/api/15/deliveries/summary"] = answer(
        [{"delivery_id": "d1", "status": "CURRENT", "slot": {}}]
    )

    deliveries = await client.get_deliveries(["CURRENT"])

    assert [d.delivery_id for d in deliveries] == ["d1"]
    assert fake.requests[0]["json"] == ["CURRENT"]


async def test_a_delivery_and_where_it_stands(picnic) -> None:
    fake, client, _ = picnic
    fake.routes["GET", "/api/15/deliveries/d 1"] = answer(
        delivery_detail([article("s1", "Lait", 109, 2), article("s2", "Riz", 99, 1)])
    )
    fake.routes["GET", "/api/15/deliveries/d 1/position"] = answer(
        {
            "eta_window": {
                "start": "2026-12-10T20:10:00.000+01:00",
                "end": "2026-12-10T20:30:00.000+01:00",
            },
            "scenario_in_progress": True,
        }
    )

    assert await client.get_delivered_products("d 1") == {"s1": 2, "s2": 1}
    position = await client.get_delivery_position("d 1")

    assert position.on_the_way is True
    assert position.eta_end == datetime.fromisoformat("2026-12-10T20:30:00+01:00")
    assert fake.requests[0]["path"] == "/api/15/deliveries/d%201"


async def test_refused_token(picnic) -> None:
    fake, client, _ = picnic
    fake.routes["GET", "/api/15/cart"] = answer(
        {"error": {"code": "AUTH_ERROR"}}, status=200
    )

    with pytest.raises(PicnicAuthError):
        await client.get_cart()


async def test_rate_limited_is_never_retried(picnic) -> None:
    fake, client, _ = picnic

    def limited(_: web.Request) -> web.Response:
        return web.Response(status=429, headers={"Retry-After": "120"})

    fake.routes["GET", "/api/15/cart"] = limited

    with pytest.raises(PicnicRateLimitedError) as caught:
        await client.get_cart()

    assert caught.value.retry_after == "120"
    assert len(fake.requests) == 1


async def test_nothing_leaves_during_the_pause_picnic_asked_for(picnic) -> None:
    fake, client, _ = picnic
    fake.routes["GET", "/api/15/cart"] = lambda _: web.Response(
        status=429, headers={"Retry-After": "120"}
    )
    fake.routes["GET", "/api/15/user"] = answer({"user_id": "u"})

    # The second one was already waiting its turn.
    results = await asyncio.gather(
        client.get_cart(), client.get_user(), return_exceptions=True
    )
    with pytest.raises(PicnicRateLimitedError):
        await client.get_user()

    assert [type(result) for result in results] == [PicnicRateLimitedError] * 2
    assert len(fake.requests) == 1

    client._resume_at = 0.0
    assert await client.get_user() == {"user_id": "u"}


def test_the_pause_is_read_in_both_forms() -> None:
    later = format_datetime(datetime.now(UTC) + timedelta(minutes=5), usegmt=True)

    assert pause_of("120") == 120
    assert 290 < pause_of(later) <= 300
    assert pause_of(None) == pause_of("soon") == pause_of("-5") == DEFAULT_PAUSE


async def test_other_errors(picnic) -> None:
    fake, client, _ = picnic
    fake.routes["GET", "/api/15/cart"] = answer(
        {"error": {"code": "SERVER_ERROR", "message": "Oops"}}, status=500
    )

    with pytest.raises(PicnicResponseError) as caught:
        await client.get_cart()

    assert (caught.value.status, caught.value.code) == (500, "SERVER_ERROR")


async def test_the_last_requests_are_remembered_without_their_contents(picnic) -> None:
    fake, client, _ = picnic
    fake.routes["GET", "/api/15/cart"] = answer(cart_answer())
    fake.routes["POST", "/api/15/cart/add_product"] = answer(
        {"error": {"code": "UNAVAILABLE", "message": "Private words"}}, status=400
    )

    await client.get_cart()
    with pytest.raises(PicnicResponseError):
        await client.add_product("s1")

    read, refused = client.requests
    assert (read["request"], read["status"]) == ("GET /cart", 200)
    assert refused["request"] == "POST /cart/add_product"
    assert (refused["status"], refused["code"]) == (400, "UNAVAILABLE")
    assert list(client.failures) == [refused]
    assert "Private words" not in str(refused)


async def test_no_token_no_request(picnic) -> None:
    fake, client, _ = picnic
    client._token = None

    with pytest.raises(PicnicAuthError):
        await client.get_cart()

    assert fake.requests == []


async def test_unreachable() -> None:
    async with ClientSession() as session:
        client = PicnicClient(
            session, "fr", token="t", base_url="http://127.0.0.1:9", min_interval=0
        )

        with pytest.raises(PicnicConnectionError):
            await client.get_cart()
