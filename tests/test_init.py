"""Setting an account up."""

from __future__ import annotations

from collections.abc import AsyncIterator
from pathlib import Path
from types import SimpleNamespace
from typing import Any
from unittest.mock import AsyncMock

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ConfigEntryAuthFailed, ConfigEntryNotReady
import pytest

from custom_components import picnic_ha
from custom_components.picnic_ha.api import (
    PicnicAuthError,
    PicnicClient,
    PicnicConnectionError,
    PicnicRateLimitedError,
)

from .conftest import make_entry


@pytest.fixture
async def hass(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> AsyncIterator[HomeAssistant]:
    hass = HomeAssistant(str(tmp_path))
    hass.config_entries = SimpleNamespace(async_forward_entry_setups=AsyncMock())
    monkeypatch.setattr(picnic_ha, "async_get_clientsession", lambda _: None)
    monkeypatch.setattr(picnic_ha, "async_register_panel", AsyncMock())
    yield hass
    await hass.async_stop(force=True)


@pytest.fixture
def entry() -> Any:
    entry = make_entry()
    entry.data = {"country_code": "FR", "access_token": "token"}
    entry.stops = []
    entry.async_on_unload = entry.stops.append
    return entry


@pytest.mark.parametrize(
    ("error", "raised"),
    [
        (PicnicAuthError("No"), ConfigEntryAuthFailed),
        (PicnicConnectionError("Cut"), ConfigEntryNotReady),
    ],
)
async def test_what_stops_the_setup(
    hass: HomeAssistant,
    entry: Any,
    monkeypatch: pytest.MonkeyPatch,
    error: Exception,
    raised: type[Exception],
) -> None:
    monkeypatch.setattr(PicnicClient, "get_user", AsyncMock(side_effect=error))

    with pytest.raises(raised):
        await picnic_ha.async_setup_entry(hass, entry)


async def test_a_rate_limit_at_start_is_not_tried_again(
    hass: HomeAssistant, entry: Any, monkeypatch: pytest.MonkeyPatch
) -> None:
    """Home Assistant would retry a setup that is not ready within seconds."""

    limited = AsyncMock(side_effect=PicnicRateLimitedError("600"))
    monkeypatch.setattr(PicnicClient, "get_user", limited)
    monkeypatch.setattr(PicnicClient, "get_cart", limited)

    assert await picnic_ha.async_setup_entry(hass, entry) is True

    for task in entry.tasks:
        await task
    for stop in entry.stops:
        stop()
    assert entry.runtime_data.cart is None
