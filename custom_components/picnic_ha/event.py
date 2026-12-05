"""The steps of a delivery, as events automations can start from."""

from __future__ import annotations

from homeassistant.components.event import EventEntity
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import PicnicHaConfigEntry
from .deliveries import STEPS, Step
from .entity import delivery_attributes, device_info

PARALLEL_UPDATES = 0


async def async_setup_entry(
    hass: HomeAssistant,
    entry: PicnicHaConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Add the delivery steps of an account."""

    async_add_entities([DeliveryStepEvent(entry)])


class DeliveryStepEvent(EventEntity):
    """Ordered, arrival window, on the way, delivered or cancelled."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_translation_key = "delivery_step"
    _attr_event_types = STEPS

    def __init__(self, entry: PicnicHaConfigEntry) -> None:
        """Prepare the entity."""

        self._deliveries = entry.runtime_data.deliveries
        self._attr_unique_id = f"{entry.entry_id}_delivery_step"
        self._attr_device_info = device_info(entry.entry_id)

    async def async_added_to_hass(self) -> None:
        """Listen to the steps."""

        await super().async_added_to_hass()
        self.async_on_remove(self._deliveries.async_listen_steps(self._step))

    @callback
    def _step(self, step: Step) -> None:
        self._trigger_event(step.kind, delivery_attributes(step.delivery))
        self.async_write_ha_state()
