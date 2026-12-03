"""The delivery in a calendar: the slot that was chosen, and when to order by."""

from __future__ import annotations

from datetime import datetime, timedelta

from homeassistant.components.calendar import CalendarEntity, CalendarEvent
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.helpers.translation import async_get_translations
from homeassistant.util import dt as dt_util

from . import PicnicHaConfigEntry
from .const import DEVICE_NAME, DOMAIN

PARALLEL_UPDATES = 0

#: How long before the cut-off the reminder starts.
LAST_CALL = timedelta(hours=1)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: PicnicHaConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Add the calendar of an account."""

    # Home Assistant translates what it displays, but not the events of a
    # calendar: their titles are read here, in the language of the house.
    texts = await async_get_translations(hass, hass.config.language, "entity", {DOMAIN})
    prefix = f"component.{DOMAIN}.entity.calendar.delivery.state_attributes.message"
    async_add_entities(
        [
            DeliveryCalendar(
                entry,
                delivery=texts.get(f"{prefix}.state.delivery", "Picnic"),
                last_call=texts.get(f"{prefix}.state.last_call", "Picnic"),
            )
        ]
    )


class DeliveryCalendar(CalendarEntity):
    """The chosen slot of the cart, and the last hour to order for it."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_translation_key = "delivery"

    def __init__(
        self, entry: PicnicHaConfigEntry, *, delivery: str, last_call: str
    ) -> None:
        """Prepare the calendar."""

        self._account = entry.runtime_data
        self._delivery = delivery
        self._last_call = last_call
        self._attr_unique_id = f"{entry.entry_id}_delivery"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry.entry_id)},
            name=DEVICE_NAME,
            manufacturer="Picnic",
            entry_type=DeviceEntryType.SERVICE,
        )

    async def async_added_to_hass(self) -> None:
        """Follow the cart."""

        self.async_on_remove(self._account.async_listen(self._account_changed))

    @callback
    def _account_changed(self) -> None:
        self.async_write_ha_state()

    @property
    def available(self) -> bool:
        """Return whether the cart has been read."""

        return self._account.cart is not None

    @property
    def event(self) -> CalendarEvent | None:
        """Return the event under way, or the next one."""

        now = dt_util.utcnow()
        return next((event for event in self._events() if event.end > now), None)

    async def async_get_events(
        self, hass: HomeAssistant, start_date: datetime, end_date: datetime
    ) -> list[CalendarEvent]:
        """Return the events between two dates."""

        return [
            event
            for event in self._events()
            if event.end > start_date and event.start < end_date
        ]

    def _events(self) -> list[CalendarEvent]:
        """Return the two events, in order; none before a slot is chosen."""

        cart = self._account.cart
        slot = cart.chosen_slot if cart else None
        if slot is None or slot.window_start is None or slot.window_end is None:
            return []
        events = [
            CalendarEvent(slot.window_start, slot.window_end, self._delivery),
        ]
        if slot.cut_off_time is not None:
            events.insert(
                0,
                CalendarEvent(
                    slot.cut_off_time - LAST_CALL, slot.cut_off_time, self._last_call
                ),
            )
        return events
