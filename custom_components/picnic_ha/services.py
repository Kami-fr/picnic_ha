"""Actions, for scripts, automations and cards."""

from __future__ import annotations

from collections.abc import Iterator
from contextlib import contextmanager
from typing import TYPE_CHECKING, Any

from homeassistant.const import ATTR_CONFIG_ENTRY_ID
from homeassistant.core import (
    HomeAssistant,
    ServiceCall,
    ServiceResponse,
    SupportsResponse,
    callback,
)
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import service
import voluptuous as vol

from .api import (
    PicnicAuthError,
    PicnicClient,
    PicnicConnectionError,
    PicnicError,
    PicnicRateLimitedError,
)
from .const import DOMAIN
from .models import Product

if TYPE_CHECKING:
    from . import PicnicHaConfigEntry

SERVICE_SEARCH = "search"

ATTR_TERM = "term"
ATTR_LIMIT = "limit"

#: A search returns about a hundred products, best match first. Ten are enough
#: to choose from, and keep the answer readable in a script's trace.
DEFAULT_LIMIT = 10
MAX_LIMIT = 100

SEARCH_SCHEMA = vol.Schema(
    {
        vol.Optional(ATTR_CONFIG_ENTRY_ID): cv.string,
        vol.Required(ATTR_TERM): vol.All(cv.string, vol.Strip, vol.Length(min=1)),
        vol.Optional(ATTR_LIMIT, default=DEFAULT_LIMIT): vol.All(
            vol.Coerce(int), vol.Range(min=1, max=MAX_LIMIT)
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
        client = entry.runtime_data
        with _told_to_the_user(hass, entry):
            products = await client.search(call.data[ATTR_TERM])
        return {
            "products": [
                _product(client, product)
                for product in products[: call.data[ATTR_LIMIT]]
            ]
        }

    hass.services.async_register(
        DOMAIN,
        SERVICE_SEARCH,
        _search,
        schema=SEARCH_SCHEMA,
        supports_response=SupportsResponse.ONLY,
    )


def _product(client: PicnicClient, product: Product) -> dict[str, Any]:
    """Describe a product to a script: money rather than cents, a ready image."""

    return {
        "id": product.id,
        "name": product.name,
        "price": None if product.price is None else product.price / 100,
        "unit_quantity": product.unit_quantity,
        "max_count": product.max_count,
        "image_url": client.image_url(product.image_id) if product.image_id else None,
    }


@contextmanager
def _told_to_the_user(
    hass: HomeAssistant, entry: PicnicHaConfigEntry
) -> Iterator[None]:
    """Turn what Picnic refuses into a message the interface can show."""

    try:
        yield
    except PicnicAuthError as err:
        # The session died since the start: ask for the password now.
        entry.async_start_reauth(hass)
        raise _error("auth_failed") from err
    except PicnicRateLimitedError as err:
        raise _error("rate_limited") from err
    except PicnicConnectionError as err:
        raise _error("cannot_connect") from err
    except PicnicError as err:
        raise _error("unexpected_answer", error=str(err)) from err


def _error(key: str, **placeholders: str) -> HomeAssistantError:
    return HomeAssistantError(
        translation_domain=DOMAIN,
        translation_key=key,
        translation_placeholders=placeholders or None,
    )
