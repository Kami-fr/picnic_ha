"""The actions, called through Home Assistant's own registry."""

from __future__ import annotations

from collections.abc import AsyncIterator
import json
from pathlib import Path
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
    PicnicClient,
    PicnicConnectionError,
    PicnicRateLimitedError,
    PicnicResponseError,
)
from custom_components.picnic_ha.const import DOMAIN
from custom_components.picnic_ha.models import Product, products_from_page

from .conftest import search_answer

COMPONENT = Path(picnic_ha.__file__).parent


class FakeClient(PicnicClient):
    """A client whose searches are decided by the test."""

    def __init__(self) -> None:
        super().__init__(None, "fr", token="token")  # type: ignore[arg-type]
        self.terms: list[str] = []
        self.products = products_from_page(search_answer())
        self.error: Exception | None = None

    async def search(self, term: str) -> list[Product]:
        self.terms.append(term)
        if self.error is not None:
            raise self.error
        return self.products


def make_entry(entry_id: str) -> Any:
    """Return the part of a loaded config entry the actions touch."""

    entry = SimpleNamespace(
        entry_id=entry_id,
        domain=DOMAIN,
        title="me@example.com",
        state=ConfigEntryState.LOADED,
        runtime_data=FakeClient(),
        reauths=0,
    )

    def start_reauth(_: HomeAssistant) -> None:
        entry.reauths += 1

    entry.async_start_reauth = start_reauth
    return entry


@pytest.fixture
async def home(tmp_path: Path) -> AsyncIterator[tuple[HomeAssistant, list[Any]]]:
    """Return Home Assistant with the actions registered, and its entries."""

    hass = HomeAssistant(str(tmp_path))
    entries = [make_entry("one")]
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

    assert entries[0].runtime_data.terms == ["lait"]
    assert [product["id"] for product in found["products"]] == ["s1000001", "s1000003"]
    assert found["products"][0] == {
        "id": "s1000001",
        "name": "Lait",
        "price": 1.09,
        "unit_quantity": "6 x 1 L",
        "max_count": 2,
        "image_url": "https://storefront-prod.fr.picnicinternational.com"
        "/static/images/image-s1000001/medium.png",
    }
    # A response is sent to the interface as JSON.
    json.dumps(found)


async def test_search_limit(home) -> None:
    hass, entries = home
    entries[0].runtime_data.products = [
        Product(f"s{n}", None, None, None, None, None) for n in range(30)
    ]

    assert len((await search(hass, term="lait"))["products"]) == 10
    assert len((await search(hass, term="lait", limit=25))["products"]) == 25


async def test_search_keeps_what_picnic_leaves_out_empty(home) -> None:
    hass, entries = home
    entries[0].runtime_data.products = [Product("s1", None, None, None, None, None)]

    assert (await search(hass, term="lait"))["products"] == [
        {
            "id": "s1",
            "name": None,
            "price": None,
            "unit_quantity": None,
            "max_count": None,
            "image_url": None,
        }
    ]


async def test_search_finding_nothing(home) -> None:
    hass, entries = home
    entries[0].runtime_data.products = []

    assert await search(hass, term="xyzzy") == {"products": []}


@pytest.mark.parametrize(
    "data", [{}, {"term": "  "}, {"term": "lait", "limit": 0}, {"term": "a", "x": 1}]
)
async def test_search_refuses_bad_input(home, data: dict[str, Any]) -> None:
    hass, entries = home

    with pytest.raises(vol.Invalid):
        await search(hass, **data)

    assert entries[0].runtime_data.terms == []


async def test_search_with_several_accounts(home) -> None:
    hass, entries = home
    entries.append(make_entry("two"))

    with pytest.raises(ServiceValidationError):
        await search(hass, term="lait")
    await search(hass, term="lait", config_entry_id="two")

    assert entries[0].runtime_data.terms == []
    assert entries[1].runtime_data.terms == ["lait"]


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
    entries[0].runtime_data.error = error

    with pytest.raises(HomeAssistantError) as caught:
        await search(hass, term="lait")

    assert (caught.value.translation_domain, caught.value.translation_key) == (
        DOMAIN,
        key,
    )
    assert entries[0].reauths == reauths
    # Never retried, whatever went wrong.
    assert entries[0].runtime_data.terms == ["lait"]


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
    assert {"auth_failed", "rate_limited", "cannot_connect", "unexpected_answer"} == (
        set(strings["exceptions"])
    )
