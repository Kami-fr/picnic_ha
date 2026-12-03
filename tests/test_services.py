"""The actions, called through Home Assistant's own registry."""

from __future__ import annotations

from collections.abc import AsyncIterator
import inspect
import json
from pathlib import Path
import re
from types import SimpleNamespace
from typing import Any

from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
import pytest
import voluptuous as vol

from custom_components import picnic_ha
from custom_components.picnic_ha.api import (
    PicnicAuthError,
    PicnicConnectionError,
    PicnicRateLimitedError,
    PicnicResponseError,
    error_key,
)
from custom_components.picnic_ha.const import DOMAIN
from custom_components.picnic_ha.models import Product, products_from_page
from custom_components.picnic_ha.usual import UsualProduct

from .conftest import FakeCartClient, make_account, make_entry, search_answer

COMPONENT = Path(picnic_ha.__file__).parent


def new_entry(hass: HomeAssistant, entry_id: str) -> Any:
    entry = make_entry(entry_id)
    account = make_account(hass, entry)
    account.client.products = products_from_page(search_answer())
    return entry


@pytest.fixture
async def home(tmp_path: Path) -> AsyncIterator[tuple[HomeAssistant, list[Any]]]:
    """Return Home Assistant with the actions registered, and its entries."""

    hass = HomeAssistant(str(tmp_path))
    entries = [new_entry(hass, "one")]
    hass.config_entries = SimpleNamespace(  # type: ignore[assignment]
        async_entries=lambda *_, **__: entries,
        async_get_entry=lambda entry_id: next(
            (entry for entry in entries if entry.entry_id == entry_id), None
        ),
    )
    assert await picnic_ha.async_setup(hass, {})
    yield hass, entries
    await hass.async_stop(force=True)


async def search(hass: HomeAssistant, **data: Any) -> Any:
    return await hass.services.async_call(
        DOMAIN, "search", data, blocking=True, return_response=True
    )


async def test_search_returns_products_ready_for_a_script(home) -> None:
    hass, entries = home

    found = await search(hass, term="  lait ")

    assert entries[0].runtime_data.client.terms == ["lait"]
    assert [product["id"] for product in found["products"]] == ["s1000001", "s1000003"]
    assert found["products"][0] == {
        "id": "s1000001",
        "name": "Lait",
        "price": 1.09,
        "unit_quantity": "6 x 1 L",
        "max_count": 2,
        "available": None,
        "image_url": "https://storefront-prod.fr.picnicinternational.com"
        "/static/images/image-s1000001/medium.png",
    }
    # A response is sent to the interface as JSON.
    json.dumps(found)


async def test_search_limit(home) -> None:
    hass, entries = home
    entries[0].runtime_data.client.products = [
        Product(f"s{n}", None, None, None, None, None) for n in range(30)
    ]

    assert len((await search(hass, term="lait"))["products"]) == 10
    assert len((await search(hass, term="lait", limit=25))["products"]) == 25


async def test_search_keeps_what_picnic_leaves_out_empty(home) -> None:
    hass, entries = home
    entries[0].runtime_data.client.products = [
        Product("s1", None, None, None, None, None)
    ]

    assert (await search(hass, term="lait"))["products"] == [
        {
            "id": "s1",
            "name": None,
            "price": None,
            "unit_quantity": None,
            "max_count": None,
            "available": None,
            "image_url": None,
        }
    ]


async def test_search_finding_nothing(home) -> None:
    hass, entries = home
    entries[0].runtime_data.client.products = []

    assert await search(hass, term="xyzzy") == {"products": []}


@pytest.mark.parametrize(
    "data", [{}, {"term": "  "}, {"term": "lait", "limit": 0}, {"term": "a", "x": 1}]
)
async def test_search_refuses_bad_input(home, data: dict[str, Any]) -> None:
    hass, entries = home

    with pytest.raises(vol.Invalid):
        await search(hass, **data)

    assert entries[0].runtime_data.client.terms == []


async def test_search_with_several_accounts(home) -> None:
    hass, entries = home
    entries.append(new_entry(hass, "two"))

    with pytest.raises(ServiceValidationError):
        await search(hass, term="lait")
    await search(hass, term="lait", config_entry_id="two")

    assert entries[0].runtime_data.client.terms == []
    assert entries[1].runtime_data.client.terms == ["lait"]


async def test_search_without_a_loaded_account(home) -> None:
    hass, entries = home
    entries[0].state = ConfigEntryState.SETUP_RETRY

    with pytest.raises(ServiceValidationError):
        await search(hass, term="lait")


@pytest.mark.parametrize(
    ("error", "key", "reauths"),
    [
        (PicnicAuthError("Expired"), "auth_failed", 1),
        (PicnicRateLimitedError("60"), "rate_limited", 0),
        (PicnicConnectionError("Timeout"), "cannot_connect", 0),
        (PicnicResponseError(500, None, "Oops"), "unexpected_answer", 0),
    ],
)
async def test_search_errors(home, error: Exception, key: str, reauths: int) -> None:
    hass, entries = home
    entries[0].runtime_data.client.error = error

    with pytest.raises(HomeAssistantError) as caught:
        await search(hass, term="lait")

    assert (caught.value.translation_domain, caught.value.translation_key) == (
        DOMAIN,
        key,
    )
    assert entries[0].reauths == reauths
    # Never retried, whatever went wrong.
    assert entries[0].runtime_data.client.terms == ["lait"]


async def fill(hass: HomeAssistant, *, response: bool = True, **data: Any) -> Any:
    return await hass.services.async_call(
        DOMAIN, "fill_cart", data, blocking=True, return_response=response
    )


def with_usual(entry: Any) -> FakeCartClient:
    """Give an account two usual products, and return its client."""

    entry.runtime_data.items = [
        UsualProduct("s1", "Lait", 2),
        UsualProduct("s2", "Œufs", 1),
    ]
    return entry.runtime_data.client


async def test_fill_cart_with_every_usual_product(home) -> None:
    hass, entries = home
    client = with_usual(entries[0])
    client.cart = {"s2": 1}

    assert await fill(hass) == {
        "added": [{"id": "s1", "name": "Lait", "quantity": 2}],
        "already_in_cart": [{"id": "s2", "name": "Œufs", "quantity": 1}],
        "not_added": [],
        "out_of_stock": [],
        "total_count": 3,
        "total_price": 3.0,
    }


async def test_fill_cart_with_names_ids_and_a_quantity(home) -> None:
    hass, entries = home
    client = with_usual(entries[0])

    await fill(hass, response=False, items=["LAIT ", "s99"], quantity=3)

    assert client.sent == [("s1", 3), ("s99", 3)]


async def test_fill_cart_leaves_unticked_products_unless_named(home) -> None:
    hass, entries = home
    client = with_usual(entries[0])
    entries[0].runtime_data.items[0].selected = False

    await fill(hass)
    assert client.sent == [("s2", 1)]

    await fill(hass, items="Lait")
    assert client.sent == [("s2", 1), ("s1", 2)]


async def test_fill_cart_refuses_unknown_names_before_any_request(home) -> None:
    hass, entries = home
    client = with_usual(entries[0])

    with pytest.raises(ServiceValidationError) as caught:
        await fill(hass, items=["Lait", "Beurre"])

    assert caught.value.translation_key == "unknown_items"
    assert caught.value.translation_placeholders == {"items": "Beurre"}
    assert client.sent == []


async def test_fill_cart_without_usual_products_or_with_an_empty_list(home) -> None:
    hass, entries = home

    with pytest.raises(ServiceValidationError) as caught:
        await fill(hass)
    assert caught.value.translation_key == "no_usual_products"

    client = with_usual(entries[0])
    with pytest.raises(vol.Invalid):
        await fill(hass, items=[])
    assert client.sent == []


async def test_fill_cart_says_what_is_missing(home) -> None:
    hass, entries = home
    client = with_usual(entries[0])
    client.errors["s1"] = PicnicResponseError(400, "UNAVAILABLE", "No")

    # Whoever reads the answer finds it there; otherwise the action fails.
    found = await fill(hass)
    assert found["not_added"] == [{"id": "s1", "name": "Lait", "quantity": 2}]

    with pytest.raises(HomeAssistantError) as caught:
        await fill(hass, response=False)
    assert caught.value.translation_key == "not_added"
    assert caught.value.translation_placeholders == {"products": "Lait"}


async def test_fill_cart_with_an_expired_session(home) -> None:
    hass, entries = home
    with_usual(entries[0]).error = PicnicAuthError("Expired")

    with pytest.raises(HomeAssistantError) as caught:
        await fill(hass)

    assert caught.value.translation_key == "auth_failed"
    assert entries[0].reauths == 1


def test_every_language_has_the_same_texts() -> None:
    def keys(node: Any, path: str = "") -> set[str]:
        if not isinstance(node, dict):
            return {path}
        return {k for name in node for k in keys(node[name], f"{path}.{name}")}

    def read(name: str) -> Any:
        return json.loads((COMPONENT / name).read_text(encoding="utf-8"))

    strings = read("strings.json")

    assert read("translations/en.json") == strings
    assert keys(read("translations/fr.json")) == keys(strings)
    source = (COMPONENT / "services.py").read_text(encoding="utf-8")
    used = set(re.findall(r'_(?:error|refusal)\("(\w+)"', source))
    # Those Picnic causes are named by the client.
    used |= set(re.findall(r'return "(\w+)"', inspect.getsource(error_key)))

    assert used == set(strings["exceptions"])
