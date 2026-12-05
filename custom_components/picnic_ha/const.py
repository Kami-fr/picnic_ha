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

#: Not "Picnic": the built-in integration's entity ids start with that.
DEVICE_NAME: Final = "Picnic HA"

PANEL_TITLE: Final = DEVICE_NAME
PANEL_ICON: Final = "mdi:basket"
PANEL_URL: Final = "picnic-ha"

PLATFORMS: Final = [Platform.CALENDAR, Platform.EVENT, Platform.SENSOR]
