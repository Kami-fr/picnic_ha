"""What the entities of an account share: their device, and the deliveries."""

from __future__ import annotations

from typing import TYPE_CHECKING, Any

from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo

from .const import DEVICE_NAME, DOMAIN

if TYPE_CHECKING:
    from .models import DeliverySummary


def device_info(entry_id: str) -> DeviceInfo:
    """Return the device every entity of an account belongs to."""

    return DeviceInfo(
        identifiers={(DOMAIN, entry_id)},
        name=DEVICE_NAME,
        manufacturer="Picnic",
        entry_type=DeviceEntryType.SERVICE,
    )


def delivery_attributes(delivery: DeliverySummary) -> dict[str, Any]:
    """Return what automations may want of a delivery; prices in euros."""

    def moment(value: Any) -> str | None:
        return value.isoformat() if value is not None else None

    return {
        "slot_start": moment(delivery.window_start),
        "slot_end": moment(delivery.window_end),
        "arrival_start": moment(delivery.eta_start),
        "arrival_end": moment(delivery.eta_end),
        "total": delivery.total_price / 100
        if delivery.total_price is not None
        else None,
    }
