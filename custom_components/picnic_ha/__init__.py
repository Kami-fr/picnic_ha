"""The Picnic HA integration: an unofficial, fuller take on Picnic."""

from __future__ import annotations

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import CONF_ACCESS_TOKEN, CONF_COUNTRY_CODE
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import ConfigEntryAuthFailed, ConfigEntryNotReady
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .api import PicnicAuthError, PicnicClient, PicnicError
from .const import CONF_DEVICE_ID, PLATFORMS

type PicnicHaConfigEntry = ConfigEntry[PicnicClient]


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
    except PicnicError as err:
        raise ConfigEntryNotReady(str(err)) from err

    entry.runtime_data = client
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)

    return True


async def async_unload_entry(hass: HomeAssistant, entry: PicnicHaConfigEntry) -> bool:
    """Unload a config entry."""

    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
