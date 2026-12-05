"""The deliveries in a calendar: ordered, or the slot chosen and when to order by."""

from __future__ import annotations

from datetime import datetime, timedelta

from homeassistant.components.calendar import CalendarEntity, CalendarEvent
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.helpers.translation import async_get_translations
from homeassistant.util import dt as dt_util

from . import PicnicHaConfigEntry
from .const import DOMAIN
from .entity import device_info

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
                ordered=texts.get(f"{prefix}.state.ordered", "Picnic"),
            )
        ]
    )


class DeliveryCalendar(CalendarEntity):
    """The deliveries ordered, the chosen slot and the last hour to order for it."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_translation_key = "delivery"

    def __init__(
        self,
        entry: PicnicHaConfigEntry,
        *,
        delivery: str,
        last_call: str,
        ordered: str,
    ) -> None:
        """Prepare the calendar."""

        self._account = entry.runtime_data
        self._delivery = delivery
        self._last_call = last_call
        self._ordered = ordered
        self._attr_unique_id = f"{entry.entry_id}_delivery"
        self._attr_device_info = device_info(entry.entry_id)

    async def async_added_to_hass(self) -> None:
        """Follow the cart and the deliveries."""

        self.async_on_remove(self._account.async_listen(self._account_changed))

    @callback
    def _account_changed(self) -> None:
        self.async_write_ha_state()

    @property
    def available(self) -> bool:
        """Return whether the cart or the deliveries have been read."""

        return (
            self._account.cart is not None or self._account.deliveries.all is not None
        )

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
        """Return the events in order: the deliveries ordered, then the cart's."""

        ordered = [
            CalendarEvent(
                delivery.eta_start or delivery.window_start,
                delivery.eta_end or delivery.window_end,
                self._ordered,
            )
            for delivery in self._account.deliveries.upcoming
            if delivery.window_start is not None and delivery.window_end is not None
        ]
        slots = {delivery.slot_id for delivery in self._account.deliveries.upcoming}
        events = ordered + self._cart_events(slots)
        return sorted(events, key=lambda event: event.start)

    def _cart_events(self, ordered_slots: set[str | None]) -> list[CalendarEvent]:
        """Return the cart's two events; none before a slot is chosen."""

        cart = self._account.cart
        slot = cart.chosen_slot if cart else None
        if slot is None or slot.window_start is None or slot.window_end is None:
            return []
        events = []
        if slot.cut_off_time is not None:
            events.append(
                CalendarEvent(
                    slot.cut_off_time - LAST_CALL, slot.cut_off_time, self._last_call
                )
            )
        if slot.slot_id not in ordered_slots:
            # Ordered already: the order speaks for that slot.
            events.append(
                CalendarEvent(slot.window_start, slot.window_end, self._delivery)
            )
        return events
