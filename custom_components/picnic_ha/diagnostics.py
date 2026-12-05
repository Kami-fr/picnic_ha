"""What the "Download diagnostics" button gives.

It ends up in public issues: no token, no login, no address, no amount of an
order. The products of the list and of the cart are in it.
"""

from __future__ import annotations

from typing import Any

from homeassistant.const import CONF_COUNTRY_CODE
from homeassistant.core import HomeAssistant

from . import PicnicHaConfigEntry
from .models import Cart


async def async_get_config_entry_diagnostics(
    hass: HomeAssistant, entry: PicnicHaConfigEntry
) -> dict[str, Any]:
    """Return the state of an account and how its last requests went."""

    account = entry.runtime_data
    client = account.client
    return {
        "country": entry.data[CONF_COUNTRY_CODE],
        "account": account.diagnostics(),
        "cart": _cart(account.cart) if account.cart else None,
        "deliveries": account.deliveries.diagnostics(),
        "picnic": {
            "pause_seconds": round(client.pause),
            "failures": list(client.failures),
            "requests": list(client.requests),
        },
    }


def _cart(cart: Cart) -> dict[str, Any]:
    return {
        "total_count": cart.total_count,
        "articles": [
            {
                "id": article.id,
                "name": article.name,
                "quantity": article.quantity,
                "price": article.price,
                "promotion": article.promotion,
                "fixed": article.fixed,
            }
            for article in cart.articles
        ],
        # When somebody is at home is nobody's business: only how many.
        "slots": len(cart.slots),
        "slots_available": sum(slot.is_available for slot in cart.slots),
        "slot_chosen": cart.slot_chosen,
        "slot_known": cart.selected_slot_id in {slot.slot_id for slot in cart.slots},
    }
