"""Constants for the Picnic HA integration."""

from typing import Final

from homeassistant.const import Platform

DOMAIN: Final = "picnic_ha"
NAME: Final = "Picnic HA (unofficial)"

CONFIG_VERSION: Final = 1

#: The device id this installation sends Picnic with every request, kept with
#: the entry so that the account always sees the same device.
CONF_DEVICE_ID: Final = "device_id"

#: The countries Picnic delivers to, by the code its servers are named after.
#: Lowercase: Home Assistant translates selector options by these keys.
COUNTRY_CODES: Final = ["fr", "nl", "de"]

#: How many of one product the list and the actions accept.
MAX_QUANTITY: Final = 99

#: The sidebar entry, named as the device is.
PANEL_TITLE: Final = "Picnic HA"
PANEL_ICON: Final = "mdi:basket"
PANEL_URL: Final = "picnic-ha"

#: None yet: the entities come with the next steps of the roadmap.
PLATFORMS: Final[list[Platform]] = []
