"""One Picnic account: its usual products, today's prices, its cart.

The list is the household's and is saved at every change. The catalogue is what
Picnic said of it last: the promotions, and every product of the sections the
usual ones stand in, read once a day. The panel, the actions and the entities
all look at this object, and hear about every change.
"""

from __future__ import annotations

from collections.abc import Coroutine, Iterable
from dataclasses import asdict, replace
from datetime import datetime, timedelta
import logging
from typing import TYPE_CHECKING, Any

from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .api import PicnicAuthError, PicnicClient, PicnicError
from .const import DOMAIN
from .equivalents import Equivalent, best_equivalent, compare
from .models import Aisle, Cart, Product
from .usual import CartLine, FillResult, Swap, UsualProduct, fill_cart

if TYPE_CHECKING:
    from . import PicnicHaConfigEntry

_LOGGER = logging.getLogger(__name__)

STORAGE_VERSION = 1
#: Ticking ten products in a row writes the list once.
SAVE_DELAY = 2

#: Prices are read once a day. A reading that failed waits for the next day too,
#: or for somebody to ask: nothing here insists on its own.
REFRESH_EVERY = timedelta(hours=24)
#: The cart changes in the Picnic app too.
CART_EVERY = timedelta(hours=1)

ONCE = "once"
ALWAYS = "always"
NEVER = "never"


class UnknownProductError(Exception):
    """A product that is not in the list, or that no page has shown yet."""


class Account:
    """What the integration knows of one Picnic account."""

    def __init__(
        self, hass: HomeAssistant, entry: PicnicHaConfigEntry, client: PicnicClient
    ) -> None:
        """Prepare the account; nothing is read before `async_load`."""

        self.client = client
        self.items: list[UsualProduct] = []
        self.aisles: list[Aisle] = []
        self.cart: Cart | None = None
        self.refreshed_at: datetime | None = None
        self.refreshing = False
        self._hass = hass
        self._entry = entry
        self._attempted_at: datetime | None = None
        self._products: dict[str, Product] = {}
        self._promotions: list[str] = []
        # What searches have shown since the start, for "add to my list".
        self._seen: dict[str, Product] = {}
        self._listeners: set[CALLBACK_TYPE] = set()
        self._list_store: Store[dict[str, Any]] = Store(
            hass, STORAGE_VERSION, f"{DOMAIN}.{entry.entry_id}.list"
        )
        self._catalogue_store: Store[dict[str, Any]] = Store(
            hass, STORAGE_VERSION, f"{DOMAIN}.{entry.entry_id}.catalogue"
        )

    # Life

    async def async_load(self) -> None:
        """Read what the last run left."""

        if data := await self._list_store.async_load():
            self.items = [UsualProduct.from_dict(item) for item in data["items"]]
        if data := await self._catalogue_store.async_load():
            self.aisles = [Aisle(**aisle) for aisle in data["aisles"]]
            self._products = {
                product["id"]: Product.from_dict(product)
                for product in data["products"]
            }
            self._promotions = data["promotions"]
            self.refreshed_at = _parse(data["refreshed_at"])
            self._attempted_at = _parse(data["attempted_at"])

    @callback
    def async_start(self) -> CALLBACK_TYPE:
        """Read the cart now and every hour, and the prices once a day."""

        @callback
        def poll(now: datetime | None = None) -> None:
            self._in_background(self._async_poll(), "poll")

        poll()
        return async_track_time_interval(
            self._hass, poll, CART_EVERY, cancel_on_shutdown=True
        )

    async def async_unload(self) -> None:
        """Write what still waits to be."""

        await self._list_store.async_save(self._list_data())

    async def async_remove(self) -> None:
        """Forget everything, when the account is removed."""

        await self._list_store.async_remove()
        await self._catalogue_store.async_remove()

    @callback
    def async_listen(self, listener: CALLBACK_TYPE) -> CALLBACK_TYPE:
        """Call `listener` after every change."""

        self._listeners.add(listener)

        @callback
        def stop() -> None:
            self._listeners.discard(listener)

        return stop

    @callback
    def _changed(self) -> None:
        for listener in list(self._listeners):
            listener()

    @callback
    def _list_changed(self) -> None:
        self._list_store.async_delay_save(self._list_data, SAVE_DELAY)
        self._changed()

    def _list_data(self) -> dict[str, Any]:
        return {"items": [item.as_dict() for item in self.items]}

    async def _async_save_catalogue(self) -> None:
        await self._catalogue_store.async_save(
            {
                "aisles": [asdict(aisle) for aisle in self.aisles],
                "products": [asdict(product) for product in self._products.values()],
                "promotions": self._promotions,
                "refreshed_at": self.refreshed_at and self.refreshed_at.isoformat(),
                "attempted_at": self._attempted_at and self._attempted_at.isoformat(),
            }
        )

    def _in_background(self, work: Coroutine[Any, Any, None], what: str) -> None:
        self._entry.async_create_background_task(
            self._hass, work, f"{DOMAIN} {what} {self._entry.entry_id}"
        )

    # Prices, promotions, places

    def product(self, product_id: str) -> Product | None:
        """Return what Picnic last said of a product."""

        return self._products.get(product_id) or self._seen.get(product_id)

    @property
    def promotions(self) -> list[Product]:
        """Return the products on promotion, in the order of the app."""

        return [
            product
            for product_id in self._promotions
            if (product := self._products.get(product_id)) is not None
        ]

    def equivalent(self, item: UsualProduct) -> Equivalent | None:
        """Return the cheaper product worth proposing for a usual one."""

        usual = self._products.get(item.product_id)
        if usual is None or item.swap is not None:
            return None
        return best_equivalent(
            usual, item.quantity, item.family_id, self._products.values(), item.refused
        )

    async def async_refresh(self) -> None:
        """Read the promotions and the sections of the usual products again.

        One page per section, one request at a time. Everything is read before
        anything is replaced: a failure halfway leaves yesterday's prices.
        """

        if self.refreshing:
            return
        self.refreshing = True
        self._attempted_at = dt_util.utcnow()
        self._changed()
        try:
            aisles = await self.client.get_aisles()
            promotions = await self.client.get_promotions()
            products = {product.id: product for product in promotions}
            # A copy: the list can change while Picnic answers.
            for item in list(self.items):
                if item.section_id is None:
                    await self._async_place(item)
            sections = {item.section_id: item.family_id for item in self.items}
            for section_id, family_id in sections.items():
                if section_id is None:
                    continue
                for product in await self.client.get_section(section_id, family_id):
                    products[product.id] = _with_promotion(
                        product, products.get(product.id)
                    )
            self._keep_what_was_not_read(products, set(sections))
            self.aisles = aisles or self.aisles
            self._products = products
            self._promotions = [product.id for product in promotions]
            self.refreshed_at = dt_util.utcnow()
            self._drop_swaps_no_longer_worth_it()
        finally:
            self.refreshing = False
            self._list_changed()
            await self._async_save_catalogue()

    async def _async_poll(self) -> None:
        try:
            await self.async_read_cart()
            if (
                self._attempted_at is None
                or dt_util.utcnow() - self._attempted_at >= REFRESH_EVERY
            ):
                await self.async_refresh()
        except PicnicAuthError:
            self._entry.async_start_reauth(self._hass)
        except PicnicError as err:
            _LOGGER.warning("Could not read the cart or the prices: %s", err)

    def _keep_what_was_not_read(
        self, products: dict[str, Product], sections: set[str | None]
    ) -> None:
        """Keep the last known facts of what this reading did not cover.

        That is a listed product its section left out, and the neighbours of one
        that was added while the pages were being read.
        """

        for item in self.items:
            for product_id in (item.product_id, item.swap and item.swap.product_id):
                if product_id and (known := self.product(product_id)):
                    products.setdefault(product_id, known)
            if item.section_id in sections or item.family_id is None:
                continue
            for product in self._products.values():
                if item.family_id in product.families:
                    products.setdefault(product.id, product)

    async def _async_place(self, item: UsualProduct) -> None:
        place = await self.client.get_place(item.product_id)
        if place is not None:
            item.aisle_id = place.aisle_id
            item.section_id = place.section_id
            item.family_id = place.family_id

    async def _async_complete(self, item: UsualProduct) -> None:
        """Find where a product just added stands, and its neighbours' prices."""

        try:
            if not self.aisles:
                self.aisles = await self.client.get_aisles()
            await self._async_place(item)
            # Under its aisle already, while its section is being read.
            self._list_changed()
            if item.section_id is not None and not any(
                other is not item and other.section_id == item.section_id
                for other in self.items
            ):
                for product in await self.client.get_section(
                    item.section_id, item.family_id
                ):
                    self._products[product.id] = _with_promotion(
                        product, self._products.get(product.id)
                    )
        except PicnicAuthError:
            self._entry.async_start_reauth(self._hass)
        except PicnicError as err:
            # The next daily reading looks for it again.
            _LOGGER.warning("Could not place %s in the shop: %s", item.name, err)
        self._list_changed()
        await self._async_save_catalogue()

    async def async_search(self, term: str) -> list[Product]:
        """Search the catalogue, and remember what was shown."""

        products = await self.client.search(term)
        self._seen.update({product.id: product for product in products})
        return products

    # The list

    def item(self, product_id: str) -> UsualProduct:
        """Return a usual product by its id."""

        for item in self.items:
            if item.product_id == product_id:
                return item
        raise UnknownProductError(product_id)

    @callback
    def async_add(self, product_id: str, quantity: int = 1) -> UsualProduct:
        """Add a product seen in a search or among the promotions."""

        for item in self.items:
            if item.product_id == product_id:
                return item
        if (product := self.product(product_id)) is None:
            raise UnknownProductError(product_id)
        self._products.setdefault(product_id, product)
        item = UsualProduct(
            product_id=product_id,
            name=product.name or product_id,
            quantity=quantity,
            product_name=product.name,
            unit_quantity=product.unit_quantity,
            image_id=product.image_id,
        )
        self.items.append(item)
        self._list_changed()
        self._in_background(self._async_complete(item), "new product")
        return item

    @callback
    def async_update(
        self,
        product_id: str,
        *,
        name: str | None = None,
        quantity: int | None = None,
        selected: bool | None = None,
    ) -> None:
        """Change a usual product; what is left out stays."""

        item = self.item(product_id)
        if name is not None:
            item.name = name
        if quantity is not None:
            if item.swap is not None:
                item.swap.quantity = quantity
            else:
                item.quantity = quantity
        if selected is not None:
            item.selected = selected
        self._list_changed()

    @callback
    def async_remove_item(self, product_id: str) -> None:
        """Take a product off the list."""

        self.items.remove(self.item(product_id))
        self._list_changed()

    @callback
    def async_choose(self, product_id: str, other_id: str, choice: str) -> None:
        """Take an equivalent once or for good, or never hear of it again."""

        item = self.item(product_id)
        if choice == NEVER:
            if other_id not in item.refused:
                item.refused.append(other_id)
            self._list_changed()
            return
        other, usual = self.product(other_id), self.product(product_id)
        if other is None or usual is None:
            raise UnknownProductError(other_id)
        replacing = compare(usual, item.quantity, other)
        quantity = replacing.quantity if replacing else item.quantity
        item.selected = True
        if choice == ONCE:
            item.swap = Swap(
                product_id=other.id,
                name=other.name or other.id,
                quantity=quantity,
                unit_quantity=other.unit_quantity,
                image_id=other.image_id,
            )
        elif any(line.product_id == other_id for line in self.items):
            # It has a line of its own already: one is enough.
            self.items.remove(item)
        else:
            item.product_id = other.id
            item.product_name = other.name
            item.unit_quantity = other.unit_quantity
            item.image_id = other.image_id
            item.quantity = quantity
            item.swap = None
        self._list_changed()

    @callback
    def async_undo(self, product_id: str) -> None:
        """Go back to the usual product."""

        self.item(product_id).swap = None
        self._list_changed()

    def _drop_swaps_no_longer_worth_it(self) -> None:
        """Bring the usual product back once its stand-in costs as much."""

        for item in self.items:
            if item.swap is None or item.swap.in_cart:
                continue
            usual = self._products.get(item.product_id)
            other = self._products.get(item.swap.product_id)
            if (
                usual is not None
                and other is not None
                and usual.unit_price
                and other.unit_price
                and other.unit_price >= usual.unit_price
            ):
                item.swap = None

    # The cart

    async def async_read_cart(self) -> None:
        """Read the cart."""

        self._cart_is(await self.client.get_cart())

    async def async_change_cart(self, product_id: str, change: int) -> None:
        """Add some of a product, or take some out."""

        async with self.client.cart_lock:
            if change > 0:
                cart = await self.client.add_product(product_id, change)
            else:
                cart = await self.client.remove_product(product_id, -change)
        self._cart_is(cart)

    async def async_set_slot(self, slot_id: str) -> None:
        """Choose the delivery slot."""

        async with self.client.cart_lock:
            cart = await self.client.set_delivery_slot(slot_id)
        self._cart_is(cart)

    def ticked(self) -> list[CartLine]:
        """Return what the list puts in the cart this time."""

        return [item.line() for item in self.items if item.selected]

    async def async_fill(self, wanted: Iterable[CartLine]) -> FillResult:
        """Bring the cart up to what is wanted."""

        result = await fill_cart(self.client, wanted)
        for item in self.items:
            if item.swap and result.cart.quantity_of(item.swap.product_id):
                item.swap.in_cart = True
        self._cart_is(result.cart)
        return result

    @callback
    def _cart_is(self, cart: Cart) -> None:
        self.cart = cart
        for item in self.items:
            if (
                item.swap
                and item.swap.in_cart
                and not cart.quantity_of(item.swap.product_id)
            ):
                # Ordered, or taken out by hand: "this time" is over.
                item.swap = None
        self._list_changed()


def _with_promotion(product: Product, known: Product | None) -> Product:
    """Keep the promotion the promotions page gave, if this page is silent."""

    if known is None or product.promotion or not known.promotion:
        return product
    return replace(product, promotion=known.promotion, old_price=known.old_price)


def _parse(value: str | None) -> datetime | None:
    return dt_util.parse_datetime(value) if value else None
