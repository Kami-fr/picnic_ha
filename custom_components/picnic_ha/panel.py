"""The sidebar panel.

The bundle served here is built by the Vite project in `frontend/`, at the root
of the repository: only its output ships with the integration.
"""

from __future__ import annotations

import logging
from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import HomeAssistant, callback

from .const import DOMAIN, PANEL_ICON, PANEL_TITLE, PANEL_URL

_LOGGER = logging.getLogger(__name__)

WEBCOMPONENT_NAME = "picnic-ha-panel"
STATIC_URL = f"/{DOMAIN}_frontend"
BUNDLE = Path(__file__).parent / "www" / "index.js"

# A static path lives for the whole run: registering it again on a reload would
# add a second route to the router.
_STATIC_REGISTERED = f"{DOMAIN}_static_registered"
# The address of the bundle the panel on the sidebar was registered with.
_PANEL_REGISTERED = f"{DOMAIN}_panel_registered"


async def async_register_panel(hass: HomeAssistant) -> None:
    """Serve the bundle and add the panel to the sidebar."""

    if not hass.data.get(_STATIC_REGISTERED):
        await hass.http.async_register_static_paths(
            [StaticPathConfig(STATIC_URL, str(BUNDLE.parent), cache_headers=True)]
        )
        hass.data[_STATIC_REGISTERED] = True

    module_url = await hass.async_add_executor_job(_module_url)
    if hass.data.get(_PANEL_REGISTERED) == module_url:
        # A second account, or the same one loaded again: taking the panel away,
        # even for a moment, sends whoever looks at it to the home page.
        return
    async_unregister_panel(hass)
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_URL,
        webcomponent_name=WEBCOMPONENT_NAME,
        module_url=module_url,
        sidebar_title=PANEL_TITLE,
        sidebar_icon=PANEL_ICON,
        require_admin=False,
        config={},
    )
    hass.data[_PANEL_REGISTERED] = module_url


@callback
def async_unregister_panel(hass: HomeAssistant) -> None:
    """Take the panel off the sidebar."""

    hass.data.pop(_PANEL_REGISTERED, None)
    frontend.async_remove_panel(hass, PANEL_URL, warn_if_unknown=False)


def _module_url() -> str:
    """Return the bundle's address, which changes whenever the bundle does.

    The browser and Home Assistant's service worker both keep what they were
    served: a stable address would show yesterday's panel after an update.
    """

    try:
        version = int(BUNDLE.stat().st_mtime)
    except OSError:
        _LOGGER.error("The panel's bundle is missing at %s; reinstall", BUNDLE)
        return f"{STATIC_URL}/{BUNDLE.name}"
    return f"{STATIC_URL}/{BUNDLE.name}?v={version}"
