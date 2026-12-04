"""The file somebody attaches to an issue."""

from __future__ import annotations

from collections.abc import AsyncIterator
import json
from pathlib import Path

from homeassistant.core import HomeAssistant
import pytest

from custom_components.picnic_ha.diagnostics import async_get_config_entry_diagnostics
from custom_components.picnic_ha.models import Cart
from custom_components.picnic_ha.usual import UsualProduct

from .conftest import cart_answer, make_account, make_entry, product


@pytest.fixture
async def hass(tmp_path: Path) -> AsyncIterator[HomeAssistant]:
    hass = HomeAssistant(str(tmp_path))
    yield hass
    await hass.async_stop(force=True)


async def test_it_tells_the_state_and_nothing_personal(hass: HomeAssistant) -> None:
    entry = make_entry()
    entry.data = {
        "username": "me@example.com",
        "country_code": "FR",
        "access_token": "secret-token",
        "device_id": "SECRETDEVICE",
    }
    item = UsualProduct("s1", "Café", section_id="20", family_id="f1")
    account = make_account(hass, entry, item)
    account.client.sections = {"20": [product("s1", "Café moulu", 429, 17.16)]}
    await account.async_refresh()
    account.cart = Cart.from_api(cart_answer())

    found = await async_get_config_entry_diagnostics(hass, entry)

    # Home Assistant writes it as JSON.
    text = json.dumps(found)
    for secret in ("me@example.com", "secret-token", "SECRETDEVICE", "slot-b", "19:50"):
        assert secret not in text
    assert found["country"] == "FR"
    assert found["account"]["items"][0]["known"]["price"] == 429
    assert found["account"]["stock"]["available"] == 1
    assert [line["quantity"] for line in found["cart"]["articles"]] == [2, 3]
    assert (found["cart"]["slots"], found["cart"]["slots_available"]) == (2, 1)


async def test_before_anything_was_read(hass: HomeAssistant) -> None:
    entry = make_entry()
    entry.data = {"country_code": "FR"}
    make_account(hass, entry)

    found = await async_get_config_entry_diagnostics(hass, entry)

    assert found["cart"] is None
    assert found["account"]["items"] == []
