"""The next delivery and the last one, as moments automations can wait for."""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from datetime import datetime
from typing import Any

from homeassistant.components.sensor import (
    SensorDeviceClass,
    SensorEntity,
    SensorEntityDescription,
)
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import PicnicHaConfigEntry
from .deliveries import Deliveries
from .entity import delivery_attributes, device_info
from .models import DeliverySummary

PARALLEL_UPDATES = 0


def _arrival(delivery: DeliverySummary) -> datetime | None:
    # The window Picnic announces on the day is closer than the slot.
    return delivery.eta_start or delivery.window_start


@dataclass(frozen=True, kw_only=True)
class DeliverySensorDescription(SensorEntityDescription):
    """Which delivery a sensor follows, and which of its moments."""

    delivery: Callable[[Deliveries], DeliverySummary | None]
    moment: Callable[[DeliverySummary], datetime | None]


SENSORS = [
    DeliverySensorDescription(
        key="next_delivery",
        translation_key="next_delivery",
        device_class=SensorDeviceClass.TIMESTAMP,
        delivery=lambda deliveries: deliveries.next,
        moment=_arrival,
    ),
    DeliverySensorDescription(
        key="last_delivery",
        translation_key="last_delivery",
        device_class=SensorDeviceClass.TIMESTAMP,
        delivery=lambda deliveries: deliveries.last,
        moment=lambda delivery: delivery.delivered_at,
    ),
]


async def async_setup_entry(
    hass: HomeAssistant,
    entry: PicnicHaConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Add the sensors of an account."""

    async_add_entities(DeliverySensor(entry, description) for description in SENSORS)


class DeliverySensor(SensorEntity):
    """A moment of a delivery: unknown when there is none."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    entity_description: DeliverySensorDescription

    def __init__(
        self, entry: PicnicHaConfigEntry, description: DeliverySensorDescription
    ) -> None:
        """Prepare the sensor."""

        self.entity_description = description
        self._deliveries = entry.runtime_data.deliveries
        self._account = entry.runtime_data
        self._attr_unique_id = f"{entry.entry_id}_{description.key}"
        self._attr_device_info = device_info(entry.entry_id)

    async def async_added_to_hass(self) -> None:
        """Follow the deliveries."""

        self.async_on_remove(self._account.async_listen(self._account_changed))

    @callback
    def _account_changed(self) -> None:
        self.async_write_ha_state()

    @property
    def available(self) -> bool:
        """Return whether the deliveries have been read."""

        return self._deliveries.all is not None

    @property
    def native_value(self) -> datetime | None:
        """Return the moment."""

        delivery = self.entity_description.delivery(self._deliveries)
        return self.entity_description.moment(delivery) if delivery else None

    @property
    def extra_state_attributes(self) -> dict[str, Any] | None:
        """Return the slot, the arrival window and the price."""

        delivery = self.entity_description.delivery(self._deliveries)
        return delivery_attributes(delivery) if delivery else None
