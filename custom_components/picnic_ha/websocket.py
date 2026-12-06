"""The commands the panel speaks.

One subscription carries the whole list, and a command that changes something
answers with little more than its success: the new state arrives through the
subscription, on every screen at once.
"""

from __future__ import annotations

from collections.abc import Awaitable, Callable
from datetime import datetime
from typing import TYPE_CHECKING, Any

from homeassistant.components import websocket_api
from homeassistant.components.websocket_api import ActiveConnection
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant, callback
import voluptuous as vol

from .account import ALWAYS, NEVER, ONCE, Account, UnknownProductError
from .api import PicnicAuthError, PicnicError, error_key
from .const import DOMAIN, MAX_QUANTITY
from .equivalents import Equivalent
from .hiding import Hiding
from .models import Cart, DeliverySlot, DeliverySummary, Product, ProductSheet
from .usual import CartLine, UsualProduct

if TYPE_CHECKING:
    from . import PicnicHaConfigEntry

type Message = dict[str, Any]
type Work = Callable[[Account, Message], Awaitable[Any]]

#: The closest products of a family to choose a substitute from.
MAX_CANDIDATES = 30
#: Aisles, sections or words hidden, at most, each.
MAX_HIDDEN = 200

_ID = vol.All(str, vol.Length(min=1))
_QUANTITY = vol.All(int, vol.Range(min=1, max=MAX_QUANTITY))
#: A number of one of an item's choices: at 0, it is not taken.
_COUNT = vol.All(int, vol.Range(min=0, max=MAX_QUANTITY))
_TEXT = vol.All(str, vol.Strip, vol.Length(min=1, max=100))
_CHANGE = vol.All(int, vol.Range(min=-MAX_QUANTITY, max=MAX_QUANTITY), vol.NotIn([0]))


@callback
def async_setup_websocket(hass: HomeAssistant) -> None:
    """Register the commands. Once per instance, not once per account."""

    websocket_api.async_register_command(hass, _subscribe)
    for name, (fields, work) in _COMMANDS.items():
        kind = f"{DOMAIN}/{name}"
        schema = websocket_api.BASE_COMMAND_MESSAGE_SCHEMA.extend(
            {vol.Required("type"): kind, vol.Optional("entry_id"): str, **fields}
        )
        websocket_api.async_register_command(hass, kind, _handler(work), schema)


def _entry(hass: HomeAssistant, message: Message) -> PicnicHaConfigEntry | None:
    """Return the account asked for, or the first one loaded."""

    wanted = message.get("entry_id")
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.state is ConfigEntryState.LOADED and wanted in (None, entry.entry_id):
            return entry
    return None


def _handler(work: Work) -> Any:
    """Wrap a command: find the account, name what goes wrong."""

    @websocket_api.async_response
    async def handle(
        hass: HomeAssistant, connection: ActiveConnection, message: Message
    ) -> None:
        if (entry := _entry(hass, message)) is None:
            connection.send_error(message["id"], "not_loaded", "No Picnic account")
            return
        try:
            result = await work(entry.runtime_data, message)
        except UnknownProductError as err:
            connection.send_error(message["id"], "unknown_product", str(err))
        except PicnicError as err:
            if isinstance(err, PicnicAuthError):
                # The session died since the start: ask for the password now.
                entry.async_start_reauth(hass)
            connection.send_error(message["id"], error_key(err), str(err))
        else:
            connection.send_result(message["id"], result)

    return handle


@callback
@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/subscribe", vol.Optional("entry_id"): str}
)
def _subscribe(
    hass: HomeAssistant, connection: ActiveConnection, message: Message
) -> None:
    """Send the list now, then after every change.

    Nothing at all once the account is unloaded: the panel subscribes again, to
    the one that takes over.
    """

    if (entry := _entry(hass, message)) is None:
        connection.send_error(message["id"], "not_loaded", "No Picnic account")
        return
    account = entry.runtime_data

    @callback
    def send() -> None:
        connection.send_message(
            websocket_api.event_message(
                message["id"], None if account.closed else state(account)
            )
        )

    connection.subscriptions[message["id"]] = account.async_listen(send)
    connection.send_result(message["id"])
    send()


async def _refresh(account: Account, message: Message) -> None:
    await account.async_refresh()


async def _search(account: Account, message: Message) -> list[Message]:
    products = await account.async_search(message["term"])
    return [describe(account, product) for product in products]


async def _promotions(account: Account, message: Message) -> list[Message]:
    account.async_check_products(account.promotions)
    return [describe(account, product) for product in account.promotions]


async def _new(account: Account, message: Message) -> Message:
    sections, others = account.new_products
    account.async_check_products([*sections, *others])
    return {
        "sections": [describe(account, product) for product in sections],
        "others": [describe(account, product) for product in others],
    }


async def _sheet(account: Account, message: Message) -> Message:
    return describe_sheet(account, await account.async_sheet(message["product_id"]))


async def _add(account: Account, message: Message) -> None:
    account.async_add(message["product_id"], message["quantity"])


async def _update(account: Account, message: Message) -> None:
    account.async_update(
        message["product_id"],
        name=message.get("name"),
        quantity=message.get("quantity"),
        selected=message.get("selected"),
        variants=message.get("variants"),
    )


async def _remove(account: Account, message: Message) -> None:
    account.async_remove_item(message["product_id"])


async def _choose(account: Account, message: Message) -> None:
    account.async_choose(
        message["product_id"], message["equivalent_id"], message["choice"]
    )


async def _undo(account: Account, message: Message) -> None:
    account.async_undo(message["product_id"])


async def _candidates(account: Account, message: Message) -> list[Message]:
    item = account.item(message["product_id"])
    close = account.close_products(item)[:MAX_CANDIDATES]
    account.async_check_products(close)
    return [describe(account, product) for product in close]


async def _add_substitute(account: Account, message: Message) -> None:
    account.async_add_substitute(message["product_id"], message["other_id"])


async def _remove_substitute(account: Account, message: Message) -> None:
    account.async_remove_substitute(message["product_id"], message["other_id"])


async def _take_substitute(account: Account, message: Message) -> None:
    account.async_take_substitute(message["product_id"], message["other_id"])


async def _add_variant(account: Account, message: Message) -> None:
    account.async_add_variant(message["product_id"], message["other_id"])


async def _remove_variant(account: Account, message: Message) -> None:
    account.async_remove_variant(message["product_id"], message["other_id"])


async def _vegetarian(account: Account, message: Message) -> None:
    account.async_set_vegetarian(message["vegetarian"])


async def _hiding(account: Account, message: Message) -> None:
    account.async_set_hiding(Hiding.from_dict(message))


async def _sections(account: Account, message: Message) -> list[Message]:
    sections = await account.async_sections(message["aisle_id"])
    return [{"id": section.id, "name": section.name} for section in sections]


async def _cart(account: Account, message: Message) -> None:
    await account.async_read_cart()


async def _fill(account: Account, message: Message) -> Message:
    result = await account.async_fill(account.ticked())
    return {
        "added": [_line(line) for line in result.added],
        "already_in_cart": [_line(line) for line in result.already_in_cart],
        "not_added": [_line(line) for line in result.not_added],
        "out_of_stock": [_line(line) for line in result.out_of_stock],
    }


async def _change_cart(account: Account, message: Message) -> None:
    await account.async_change_cart(message["product_id"], message["change"])


async def _slot(account: Account, message: Message) -> None:
    await account.async_set_slot(message["slot_id"])


_PRODUCT = {vol.Required("product_id"): _ID}
_PAIR = {**_PRODUCT, vol.Required("other_id"): _ID}
_COMMANDS: dict[str, tuple[dict[Any, Any], Work]] = {
    "refresh": ({}, _refresh),
    "search": ({vol.Required("term"): _TEXT}, _search),
    "promotions": ({}, _promotions),
    "new": ({}, _new),
    "product": (_PRODUCT, _sheet),
    "list/add": ({**_PRODUCT, vol.Optional("quantity", default=1): _QUANTITY}, _add),
    "list/update": (
        {
            **_PRODUCT,
            vol.Optional("name"): _TEXT,
            vol.Optional("quantity"): _COUNT,
            vol.Optional("selected"): bool,
            vol.Optional("variants"): vol.All({_ID: _COUNT}, vol.Length(max=50)),
        },
        _update,
    ),
    "list/remove": (_PRODUCT, _remove),
    "equivalent/choose": (
        {
            **_PRODUCT,
            vol.Required("equivalent_id"): _ID,
            vol.Required("choice"): vol.In([ONCE, ALWAYS, NEVER]),
        },
        _choose,
    ),
    "equivalent/undo": (_PRODUCT, _undo),
    "substitute/candidates": (_PRODUCT, _candidates),
    "substitute/add": (_PAIR, _add_substitute),
    "substitute/remove": (_PAIR, _remove_substitute),
    "substitute/take": (_PAIR, _take_substitute),
    "variant/add": (_PAIR, _add_variant),
    "variant/remove": (_PAIR, _remove_variant),
    "vegetarian": ({vol.Required("vegetarian"): bool}, _vegetarian),
    "hiding": (
        {
            vol.Required("aisles"): vol.All([_ID], vol.Length(max=MAX_HIDDEN)),
            vol.Required("sections"): vol.All(
                [
                    {
                        vol.Required("id"): _ID,
                        vol.Required("name"): _TEXT,
                        vol.Required("aisle_id"): _ID,
                    }
                ],
                vol.Length(max=MAX_HIDDEN),
            ),
            vol.Required("words"): vol.All([_TEXT], vol.Length(max=MAX_HIDDEN)),
        },
        _hiding,
    ),
    "sections": ({vol.Required("aisle_id"): _ID}, _sections),
    "cart": ({}, _cart),
    "cart/fill": ({}, _fill),
    "cart/change": ({**_PRODUCT, vol.Required("change"): _CHANGE}, _change_cart),
    "slot": ({vol.Required("slot_id"): _ID}, _slot),
}


# What the panel receives. Money stays in cents: the panel does the sums.


def state(account: Account) -> Message:
    """Describe the whole list."""

    return {
        "items": [_item(account, item) for item in account.items],
        "aisles": [{"id": aisle.id, "name": aisle.name} for aisle in account.aisles],
        "cart": _describe_cart(account, account.cart) if account.cart else None,
        "orders": [
            described
            for delivery in account.deliveries.upcoming
            if (described := _describe_order(account, delivery))
        ],
        "refreshed_at": account.refreshed_at and account.refreshed_at.isoformat(),
        "refreshing": account.refreshing,
        # Null where meat cannot be told: there is nothing to switch on.
        "vegetarian": account.vegetarian if account.can_be_vegetarian else None,
        # For the products sent before their ingredients were read.
        "found": account.found if account.vegetarian else {},
        "hiding": account.hiding.as_dict(),
        # For the products sent before their place was read.
        "places": {
            key: list(place) for key, place in account.placed.items() if place[0]
        }
        if account.hiding.hides_places
        else {},
        # The panel compares it with its own: a panel kept in cache asks for a reload.
        "version": account.version,
    }


def describe(account: Account, product: Product) -> Message:
    """Describe a product."""

    return {
        "id": product.id,
        "name": product.name or product.id,
        "price": product.price,
        "price_ranges": [list(prices) for prices in product.price_ranges],
        "old_price": product.old_price,
        "promotion": product.promotion,
        "unit_quantity": product.unit_quantity,
        "unit_price": product.unit_price,
        "unit": product.unit,
        "available": product.available,
        "new": product.is_new,
        "not_vegetarian": account.kind_of(product),
        "place": list(place)
        if (place := account.place_of(product)) and place[0]
        else None,
        "image_url": _image(account, product.image_id),
    }


def describe_sheet(account: Account, sheet: ProductSheet) -> Message:
    """Describe a product's sheet; texts keep Picnic's `**bold**`."""

    return {
        "highlights": list(sheet.highlights),
        "description": sheet.description,
        "contains": list(sheet.contains),
        "may_contain": list(sheet.may_contain),
        "sections": [
            {
                "title": section.title,
                "paragraphs": list(section.paragraphs),
                "rows": [
                    {"name": row.name, "value": row.value, "part": row.part}
                    for row in section.rows
                ],
            }
            for section in sheet.sections
        ],
        "alternatives": [describe(account, product) for product in sheet.alternatives],
        "images": [account.client.image_url(image, "large") for image in sheet.images],
        "place": None
        if sheet.place is None
        else {"aisle_id": sheet.place.aisle_id, "section_id": sheet.place.section_id},
    }


def _image(account: Account, image_id: str | None) -> str | None:
    return account.client.image_url(image_id) if image_id else None


def _item(account: Account, item: UsualProduct) -> Message:
    swap, equivalent = item.swap, account.equivalent(item)
    proposal = account.proposal(item)
    # What the list itself remembers, for a product no page shows any more.
    usual = account.product(item.product_id) or Product(
        item.product_id,
        item.product_name,
        None,
        item.unit_quantity,
        item.image_id,
        None,
    )
    return {
        "product_id": item.product_id,
        "name": item.name,
        "quantity": item.quantity,
        "selected": item.selected,
        "aisle_id": item.aisle_id,
        "product": describe(account, usual),
        "swap": {
            "quantity": swap.quantity,
            "for_stock": swap.for_stock,
            "product": describe(
                account,
                account.product(swap.product_id)
                or Product(
                    swap.product_id,
                    swap.name,
                    None,
                    swap.unit_quantity,
                    swap.image_id,
                    None,
                ),
            ),
        }
        if swap
        else None,
        "equivalent": _equivalent(account, equivalent) if equivalent else None,
        "out_of_stock": account.is_out_of_stock(item),
        "last_purchase": _moment(account.deliveries.last_purchase(item.product_id)),
        "substitutes": [
            describe(account, account.substitute_product(substitute))
            for substitute in item.substitutes
        ],
        "variants": [
            {
                **describe(account, account.substitute_product(variant)),
                "quantity": variant.quantity,
            }
            for variant in item.variants
        ],
        "formats": [describe(account, product) for product in account.formats(item)],
        "proposal": {
            "product": describe(account, proposal.product),
            "quantity": proposal.quantity,
            "chosen": proposal.chosen,
        }
        if proposal
        else None,
    }


def _unit_price(product: Product | None) -> Message:
    """Return the price per kilo of a product of the cart, when it was read."""

    if product is None:
        return {"unit_price": None, "unit": None}
    return {"unit_price": product.unit_price, "unit": product.unit}


def _equivalent(account: Account, equivalent: Equivalent) -> Message:
    return {
        "product": describe(account, equivalent.product),
        "quantity": equivalent.quantity,
        "saving": equivalent.saving,
        "percent": equivalent.percent,
    }


def _describe_cart(account: Account, cart: Cart) -> Message:
    return {
        "total_count": cart.total_count,
        "total_price": cart.total_price,
        "total_savings": cart.total_savings,
        "articles": [
            {
                "id": article.id,
                "name": article.name or article.id,
                "price": article.price,
                "promotion": article.promotion,
                "fixed": article.fixed,
                "quantity": article.quantity or 1,
                "unit_quantity": article.unit_quantity,
                "image_url": _image(account, article.image_id),
                **_unit_price(account.product(article.id)),
            }
            for article in cart.articles
        ],
        "slots": [
            described for slot in cart.slots if (described := _describe_slot(slot))
        ],
        "selected_slot_id": cart.selected_slot_id,
        "slot_chosen": cart.slot_chosen,
    }


def _describe_slot(slot: DeliverySlot) -> Message | None:
    if slot.window_start is None or slot.window_end is None:
        return None
    return {
        "id": slot.slot_id,
        "start": slot.window_start.isoformat(),
        "end": slot.window_end.isoformat(),
        "cut_off": slot.cut_off_time and slot.cut_off_time.isoformat(),
        "available": slot.is_available,
        "minimum": slot.minimum_order_value,
    }


def _describe_order(account: Account, delivery: DeliverySummary) -> Message | None:
    if delivery.window_start is None or delivery.window_end is None:
        return None
    return {
        "id": delivery.delivery_id,
        "start": delivery.window_start.isoformat(),
        "end": delivery.window_end.isoformat(),
        "arrival_start": _moment(delivery.eta_start),
        "arrival_end": _moment(delivery.eta_end),
        "on_the_way": account.deliveries.is_on_the_way(delivery.delivery_id),
    }


def _moment(value: datetime | None) -> str | None:
    return value.isoformat() if value is not None else None


def _line(line: CartLine) -> Message:
    return {"id": line.product_id, "name": line.name, "quantity": line.quantity}
