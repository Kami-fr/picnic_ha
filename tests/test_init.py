"""Setting an account up."""

from __future__ import annotations

from collections.abc import AsyncIterator
import json
from pathlib import Path
from types import SimpleNamespace
from typing import Any
from unittest.mock import AsyncMock, Mock

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ConfigEntryAuthFailed, ConfigEntryNotReady
import pytest

from custom_components import picnic_ha
from custom_components.picnic_ha import panel
from custom_components.picnic_ha.api import (
    PicnicAuthError,
    PicnicClient,
    PicnicConnectionError,
    PicnicRateLimitedError,
)

from .conftest import make_account, make_entry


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
    manifest = json.loads(
        (Path(picnic_ha.__file__).parent / "manifest.json").read_text(encoding="utf-8")
    )
    assert entry.runtime_data.version == manifest["version"]


@pytest.mark.parametrize(
    ("disabled_by", "others", "removed"),
    [(None, [], 0), ("user", [], 1), ("user", [make_entry("two")], 0)],
)
async def test_the_panel_stays_while_an_account_is_loaded_again(
    hass: HomeAssistant,
    entry: Any,
    monkeypatch: pytest.MonkeyPatch,
    disabled_by: str | None,
    others: list[Any],
    removed: int,
) -> None:
    unregister = Mock()
    monkeypatch.setattr(picnic_ha, "async_unregister_panel", unregister)
    hass.config_entries.async_unload_platforms = AsyncMock(return_value=True)
    hass.config_entries.async_loaded_entries = lambda _: [entry, *others]
    entry.disabled_by = disabled_by
    make_account(hass, entry)

    assert await picnic_ha.async_unload_entry(hass, entry) is True

    assert unregister.call_count == removed


async def test_the_panel_is_registered_once(
    hass: HomeAssistant, monkeypatch: pytest.MonkeyPatch
) -> None:
    register, remove = AsyncMock(), Mock()
    monkeypatch.setattr(panel.panel_custom, "async_register_panel", register)
    monkeypatch.setattr(panel.frontend, "async_remove_panel", remove)
    hass.http = SimpleNamespace(async_register_static_paths=AsyncMock())

    await panel.async_register_panel(hass)
    remove.reset_mock()
    await panel.async_register_panel(hass)
    assert (register.call_count, remove.call_count) == (1, 0)

    panel.async_unregister_panel(hass)
    await panel.async_register_panel(hass)
    assert register.call_count == 2
