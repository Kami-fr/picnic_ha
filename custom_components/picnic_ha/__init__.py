"""The Picnic HA integration: an unofficial, fuller take on Picnic."""

from __future__ import annotations

import json
from pathlib import Path

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import CONF_ACCESS_TOKEN, CONF_COUNTRY_CODE
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import ConfigEntryAuthFailed, ConfigEntryNotReady
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.typing import ConfigType

from .account import Account
from .api import (
    PicnicAuthError,
    PicnicClient,
    PicnicError,
    PicnicRateLimitedError,
)
from .const import CONF_DEVICE_ID, DOMAIN, PLATFORMS
from .panel import async_register_panel, async_unregister_panel
from .services import async_setup_services
from .websocket import async_setup_websocket

type PicnicHaConfigEntry = ConfigEntry[Account]

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Register what does not depend on an account being loaded."""

    async_setup_services(hass)
    async_setup_websocket(hass)

    return True


async def async_setup_entry(hass: HomeAssistant, entry: PicnicHaConfigEntry) -> bool:
    """Set Picnic HA up from a config entry."""

    @callback
    def keep_token(token: str) -> None:
        # Picnic hands out new tokens along the way; the next start needs the
        # latest one.
        hass.config_entries.async_update_entry(
            entry, data={**entry.data, CONF_ACCESS_TOKEN: token}
        )

    client = PicnicClient(
        async_get_clientsession(hass),
        entry.data[CONF_COUNTRY_CODE],
        token=entry.data[CONF_ACCESS_TOKEN],
        device_id=entry.data.get(CONF_DEVICE_ID),
        on_token=keep_token,
    )

    try:
        # One cheap call, so that a refused token asks for the password now
        # rather than at the first action somebody runs.
        await client.get_user()
    except PicnicAuthError as err:
        raise ConfigEntryAuthFailed(str(err)) from err
    except PicnicRateLimitedError:
        # Not ready would have Home Assistant try again within seconds. The list
        # and the last prices are here; the client stays quiet for the pause.
        pass
    except PicnicError as err:
        raise ConfigEntryNotReady(str(err)) from err

    account = Account(hass, entry, client)
    account.version = await hass.async_add_executor_job(_version)
    await account.async_load()
    entry.runtime_data = account
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    await async_register_panel(hass)
    entry.async_on_unload(account.async_start())

    return True


async def async_unload_entry(hass: HomeAssistant, entry: PicnicHaConfigEntry) -> bool:
    """Unload a config entry."""

    if not await hass.config_entries.async_unload_platforms(entry, PLATFORMS):
        return False
    await entry.runtime_data.async_unload()
    # Loaded again in a moment otherwise: the panel waits for it.
    if entry.disabled_by is not None:
        _leave_panel(hass, entry)

    return True


@callback
def _leave_panel(hass: HomeAssistant, entry: PicnicHaConfigEntry) -> None:
    """Take the panel away with the last account: they all share it."""

    if not any(
        other.entry_id != entry.entry_id
        for other in hass.config_entries.async_loaded_entries(DOMAIN)
    ):
        async_unregister_panel(hass)


async def async_remove_entry(hass: HomeAssistant, entry: PicnicHaConfigEntry) -> None:
    """Forget the list of an account that is removed."""

    _leave_panel(hass, entry)
    client = PicnicClient(async_get_clientsession(hass), entry.data[CONF_COUNTRY_CODE])
    await Account(hass, entry, client).async_remove()


def _version() -> str:
    """Return the version of the manifest beside this file."""

    manifest = Path(__file__).with_name("manifest.json").read_text(encoding="utf-8")
    return str(json.loads(manifest)["version"])
