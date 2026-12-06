"""Actions, for scripts, automations and cards."""

from __future__ import annotations

from collections.abc import Iterator
from contextlib import contextmanager
from dataclasses import replace
import re
from typing import TYPE_CHECKING, Any

from homeassistant.const import ATTR_CONFIG_ENTRY_ID
from homeassistant.core import (
    HomeAssistant,
    ServiceCall,
    ServiceResponse,
    SupportsResponse,
    callback,
)
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import service
import voluptuous as vol

from .api import PicnicAuthError, PicnicClient, PicnicError, error_key
from .const import DOMAIN, MAX_QUANTITY
from .models import Product
from .usual import CartLine

if TYPE_CHECKING:
    from . import PicnicHaConfigEntry

SERVICE_FILL_CART = "fill_cart"
SERVICE_SEARCH = "search"

ATTR_ITEMS = "items"
ATTR_QUANTITY = "quantity"
ATTR_TERM = "term"
ATTR_LIMIT = "limit"

#: A search returns about a hundred products, best match first. Ten are enough
#: to choose from, and keep the answer readable in a script's trace.
DEFAULT_LIMIT = 10
MAX_LIMIT = 100

#: What a product id looks like, as `search` returns it.
_PRODUCT_ID = re.compile(r"s\d+")

SEARCH_SCHEMA = vol.Schema(
    {
        vol.Optional(ATTR_CONFIG_ENTRY_ID): cv.string,
        vol.Required(ATTR_TERM): vol.All(cv.string, vol.Strip, vol.Length(min=1)),
        vol.Optional(ATTR_LIMIT, default=DEFAULT_LIMIT): vol.All(
            vol.Coerce(int), vol.Range(min=1, max=MAX_LIMIT)
        ),
    }
)

FILL_CART_SCHEMA = vol.Schema(
    {
        vol.Optional(ATTR_CONFIG_ENTRY_ID): cv.string,
        # An empty list is refused rather than read as "everything": it is what a
        # template that found nothing gives.
        vol.Optional(ATTR_ITEMS): vol.All(
            cv.ensure_list, [vol.All(cv.string, vol.Strip)], vol.Length(min=1)
        ),
        vol.Optional(ATTR_QUANTITY): vol.All(
            vol.Coerce(int), vol.Range(min=1, max=MAX_QUANTITY)
        ),
    }
)


@callback
def async_setup_services(hass: HomeAssistant) -> None:
    """Register the actions. Once per instance, not once per entry."""

    async def _search(call: ServiceCall) -> ServiceResponse:
        """Return the products matching a term, best match first."""

        entry: PicnicHaConfigEntry = service.async_get_config_entry(
            hass, DOMAIN, call.data.get(ATTR_CONFIG_ENTRY_ID)
        )
        client = entry.runtime_data.client
        with _told_to_the_user(hass, entry):
            products = await client.search(call.data[ATTR_TERM])
        return {
            "products": [
                _product(client, product)
                for product in products[: call.data[ATTR_LIMIT]]
            ]
        }

    async def _fill_cart(call: ServiceCall) -> ServiceResponse:
        """Bring usual products up to their number in the cart."""

        entry: PicnicHaConfigEntry = service.async_get_config_entry(
            hass, DOMAIN, call.data.get(ATTR_CONFIG_ENTRY_ID)
        )
        wanted = _wanted(entry, call.data.get(ATTR_ITEMS))
        if (quantity := call.data.get(ATTR_QUANTITY)) is not None:
            wanted = [replace(line, quantity=quantity) for line in wanted]
        with _told_to_the_user(hass, entry):
            result = await entry.runtime_data.async_fill(wanted)
        if call.return_response:
            return {
                "added": [_line(line) for line in result.added],
                "already_in_cart": [_line(line) for line in result.already_in_cart],
                "not_added": [_line(line) for line in result.not_added],
                "out_of_stock": [_line(line) for line in result.out_of_stock],
                "total_count": result.cart.total_count,
                "total_price": _money(result.cart.total_price),
            }
        if missing := [*result.not_added, *result.out_of_stock]:
            # Nobody reads the answer: a missing product must not go unnoticed.
            names = ", ".join(line.name for line in missing)
            raise _error("not_added", products=names)
        return None

    hass.services.async_register(
        DOMAIN,
        SERVICE_FILL_CART,
        _fill_cart,
        schema=FILL_CART_SCHEMA,
        supports_response=SupportsResponse.OPTIONAL,
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_SEARCH,
        _search,
        schema=SEARCH_SCHEMA,
        supports_response=SupportsResponse.ONLY,
    )


def _wanted(entry: PicnicHaConfigEntry, items: list[str] | None) -> list[CartLine]:
    """Find what to put in the cart; refuse an unknown name before any request."""

    account = entry.runtime_data
    if items is None:
        if not (ticked := account.ticked()):
            raise _refusal("no_usual_products")
        return ticked
    # Asked for by name, a product goes in whether or not it is ticked.
    by_name = {item.name.casefold(): item.lines() for item in account.items}
    wanted = []
    unknown = []
    for item in items:
        if (lines := by_name.get(item.casefold())) is not None:
            wanted.extend(lines)
        elif _PRODUCT_ID.fullmatch(item):
            wanted.append(CartLine(product_id=item, name=item, quantity=1))
        else:
            unknown.append(item)
    if unknown:
        raise _refusal("unknown_items", items=", ".join(unknown))
    return wanted


def _line(line: CartLine) -> dict[str, Any]:
    return {"id": line.product_id, "name": line.name, "quantity": line.quantity}


def _money(cents: int | None) -> float | None:
    return None if cents is None else cents / 100


def _product(client: PicnicClient, product: Product) -> dict[str, Any]:
    """Describe a product to a script: money rather than cents, a ready image."""

    return {
        "id": product.id,
        "name": product.name,
        "price": _money(product.price),
        "unit_quantity": product.unit_quantity,
        "max_count": product.max_count,
        "available": product.available,
        "image_url": client.image_url(product.image_id) if product.image_id else None,
    }


@contextmanager
def _told_to_the_user(
    hass: HomeAssistant, entry: PicnicHaConfigEntry
) -> Iterator[None]:
    """Turn what Picnic refuses into a message the interface can show."""

    try:
        yield
    except PicnicError as err:
        if isinstance(err, PicnicAuthError):
            # The session died since the start: ask for the password now.
            entry.async_start_reauth(hass)
        key = error_key(err)
        details = {"error": str(err)} if key == "unexpected_answer" else {}
        raise _error(key, **details) from err


def _refusal(key: str, **placeholders: str) -> ServiceValidationError:
    return ServiceValidationError(
        translation_domain=DOMAIN,
        translation_key=key,
        translation_placeholders=placeholders or None,
    )


def _error(key: str, **placeholders: str) -> HomeAssistantError:
    return HomeAssistantError(
        translation_domain=DOMAIN,
        translation_key=key,
        translation_placeholders=placeholders or None,
    )
