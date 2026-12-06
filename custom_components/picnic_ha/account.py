"""One Picnic account: its usual products, today's prices, its cart.

The list is the household's and is saved at every change. The catalogue is what
Picnic said of it last: the promotions, and every product of the sections the
usual ones stand in, read once a day. The panel, the actions and the entities
all look at this object, and hear about every change.
"""

from __future__ import annotations

from collections import Counter
from collections.abc import Coroutine, Iterable, Iterator
from contextlib import contextmanager
from dataclasses import asdict, dataclass, replace
from datetime import datetime, timedelta
import logging
from typing import TYPE_CHECKING, Any

from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .api import PicnicAuthError, PicnicClient, PicnicError, PicnicResponseError
from .const import DOMAIN
from .deliveries import CLOSE_EVERY, Deliveries
from .diet import COUNTRIES, is_doubtful, kind_of, kind_of_name
from .equivalents import Equivalent, best_equivalent, closest, compare
from .hiding import Hiding
from .models import Aisle, Cart, Place, Product, ProductSheet
from .usual import (
    CartLine,
    FillResult,
    Substitute,
    Swap,
    UsualProduct,
    Variant,
    fill_cart,
)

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

#: Without a substitute, how many of the closest products to ask the stock of: one
#: request each, and a whole family can be out of stock.
CLOSEST_TRIED = 3

#: Products waiting to have their page read (ingredients, place), at most: a
#: minute or two of requests for the results of a search, never a whole aisle.
MAX_TO_READ = 100
#: Where products stand, the last read: a page tells it once and for all.
MAX_PLACES = 5000
#: The last places told to the panel, for the products already on a screen.
MAX_PLACED = 500
#: Ingredients kept, the last read: a few hundred characters each.
MAX_INGREDIENTS = 3000
#: Ingredients come one product at a time.
INGREDIENTS_SAVE_DELAY = 30
#: The last verdicts told to the panel, for the products already on a screen.
MAX_FOUND = 200
#: A sheet opened again soon is not asked for again; the last ones only.
SHEET_KEPT = timedelta(minutes=10)
MAX_SHEETS = 20
#: The alternatives a sheet shows, Picnic's first ones.
MAX_ALTERNATIVES = 3

ONCE = "once"
ALWAYS = "always"
NEVER = "never"


class UnknownProductError(Exception):
    """A product that is not in the list, or that no page has shown yet."""


@dataclass(frozen=True)
class Proposal:
    """What could replace a product that is out of stock.

    `chosen` when it is one of its variants or substitutes, not just the closest
    product.
    """

    product: Product
    quantity: int
    chosen: bool


class Account:
    """What the integration knows of one Picnic account."""

    def __init__(
        self, hass: HomeAssistant, entry: PicnicHaConfigEntry, client: PicnicClient
    ) -> None:
        """Prepare the account; nothing is read before `async_load`."""

        #: The integration's version Home Assistant loaded, from its manifest.
        self.version = ""
        self.client = client
        self.items: list[UsualProduct] = []
        self.aisles: list[Aisle] = []
        self.cart: Cart | None = None
        self.refreshed_at: datetime | None = None
        self.refreshing = False
        #: Unloaded: another object speaks for the account from now on.
        self.closed = False
        #: The household wants neither meat nor fish; only where `diet` speaks the
        #: language of the shop.
        self.vegetarian = False
        #: Aisles, sections and words nobody here wants to see.
        self.hiding = Hiding()
        self._hass = hass
        self._entry = entry
        self._attempted_at: datetime | None = None
        self._products: dict[str, Product] = {}
        self._promotions: list[str] = []
        # Picnic's new products, in the order of its page.
        self._new: list[str] = []
        # What searches have shown since the start, for "add to my list".
        self._seen: dict[str, Product] = {}
        self._sheets: dict[str, tuple[datetime, ProductSheet]] = {}
        # What the pages of products say is in them; empty when they do not, which
        # is forgotten at the next start.
        self._ingredients: dict[str, str] = {}
        self._to_read: list[str] = []
        self._reading = False
        # Where products and families stand: (aisle, section), from their pages.
        # An empty pair for a page that does not say.
        self._places: dict[str, tuple[str, str]] = {}
        self._family_places: dict[str, tuple[str, str]] = {}
        # Places read since the start, the last ones, for the panel.
        self._placed: dict[str, tuple[str, str]] = {}
        # The sections of the aisles opened in the panel.
        self._sections: dict[str, list[Aisle]] = {}
        # What the ingredients gave away since the start, the last ones.
        self._found: dict[str, str] = {}
        self._listeners: set[CALLBACK_TYPE] = set()
        self._list_store: Store[dict[str, Any]] = Store(
            hass, STORAGE_VERSION, f"{DOMAIN}.{entry.entry_id}.list"
        )
        self._catalogue_store: Store[dict[str, Any]] = Store(
            hass, STORAGE_VERSION, f"{DOMAIN}.{entry.entry_id}.catalogue"
        )
        self._ingredients_store: Store[dict[str, str]] = Store(
            hass, STORAGE_VERSION, f"{DOMAIN}.{entry.entry_id}.ingredients"
        )
        self._places_store: Store[dict[str, Any]] = Store(
            hass, STORAGE_VERSION, f"{DOMAIN}.{entry.entry_id}.places"
        )
        self.deliveries = Deliveries(hass, entry.entry_id, client, self._changed)

    # Life

    async def async_load(self) -> None:
        """Read what the last run left."""

        if data := await self._list_store.async_load():
            self.items = [UsualProduct.from_dict(item) for item in data["items"]]
            self.vegetarian = data.get("vegetarian", False)
            self.hiding = Hiding.from_dict(data.get("hiding", {}))
        self._ingredients = await self._ingredients_store.async_load() or {}
        if data := await self._places_store.async_load():
            self._places = {key: (a, s) for key, (a, s) in data["products"].items()}
            self._family_places = {
                key: (a, s) for key, (a, s) in data["families"].items()
            }
        await self.deliveries.async_load()
        if data := await self._catalogue_store.async_load():
            self.aisles = [Aisle(**aisle) for aisle in data["aisles"]]
            self._products = {
                product["id"]: Product.from_dict(product)
                for product in data["products"]
            }
            self._promotions = data["promotions"]
            self._new = data.get("new", [])
            self._sections = {
                key: [Aisle(**section) for section in sections]
                for key, sections in data.get("sections", {}).items()
            }
            self.refreshed_at = _parse(data["refreshed_at"])
            self._attempted_at = _parse(data["attempted_at"])

    @callback
    def async_start(self) -> CALLBACK_TYPE:
        """Read the cart now and every hour, and the prices once a day.

        Around a delivery, the deliveries are read every ten minutes.
        """

        @callback
        def poll(now: datetime | None = None) -> None:
            self._in_background(self._async_poll(), "poll")

        @callback
        def follow(now: datetime) -> None:
            if self.deliveries.is_close(now):
                self._in_background(self._async_follow(), "delivery")

        poll()
        stop_poll = async_track_time_interval(
            self._hass, poll, CART_EVERY, cancel_on_shutdown=True
        )
        stop_follow = async_track_time_interval(
            self._hass, follow, CLOSE_EVERY, cancel_on_shutdown=True
        )

        @callback
        def stop() -> None:
            stop_poll()
            stop_follow()

        return stop

    async def async_unload(self) -> None:
        """Write what still waits to be, and say that this is over."""

        await self._list_store.async_save(self._list_data())
        await self._ingredients_store.async_save(self._ingredients_data())
        await self._places_store.async_save(self._places_data())
        await self.deliveries.async_save()
        self.closed = True
        self._changed()

    async def async_remove(self) -> None:
        """Forget everything, when the account is removed."""

        await self._list_store.async_remove()
        await self._catalogue_store.async_remove()
        await self._ingredients_store.async_remove()
        await self._places_store.async_remove()
        await self.deliveries.async_remove()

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
        return {
            "items": [item.as_dict() for item in self.items],
            "vegetarian": self.vegetarian,
            "hiding": self.hiding.as_dict(),
        }

    def _ingredients_data(self) -> dict[str, str]:
        return {key: text for key, text in self._ingredients.items() if text}

    def _places_data(self) -> dict[str, Any]:
        return {"products": self._places, "families": self._family_places}

    async def _async_save_catalogue(self) -> None:
        await self._catalogue_store.async_save(
            {
                "aisles": [asdict(aisle) for aisle in self.aisles],
                "products": [asdict(product) for product in self._products.values()],
                "promotions": self._promotions,
                "new": self._new,
                "sections": {
                    key: [asdict(section) for section in sections]
                    for key, sections in self._sections.items()
                },
                "refreshed_at": self.refreshed_at and self.refreshed_at.isoformat(),
                "attempted_at": self._attempted_at and self._attempted_at.isoformat(),
            }
        )

    def _in_background(self, work: Coroutine[Any, Any, None], what: str) -> None:
        self._entry.async_create_background_task(
            self._hass, work, f"{DOMAIN} {what} {self._entry.entry_id}"
        )

    def diagnostics(self) -> dict[str, Any]:
        """Return what helps to understand a problem, nothing of the person."""

        stock = [product.available for product in self._products.values()]
        return {
            "refreshed_at": self.refreshed_at and self.refreshed_at.isoformat(),
            "attempted_at": self._attempted_at and self._attempted_at.isoformat(),
            "refreshing": self.refreshing,
            "aisles": len(self.aisles),
            "products": len(self._products),
            "promotions": len(self._promotions),
            "new_products": sum(p.is_new for p in self._products.values()),
            "vegetarian": self.vegetarian,
            "ingredients_read": len(self._ingredients),
            "ingredients_to_read": len(self._to_read),
            "hiding": {
                "aisles": len(self.hiding.aisles),
                "sections": len(self.hiding.sections),
                "words": len(self.hiding.words),
            },
            "places": len(self._places),
            "stock": {
                "available": stock.count(True),
                "out_of_stock": stock.count(False),
                "unknown": stock.count(None),
            },
            "items": [
                {
                    **item.as_dict(),
                    "out_of_stock": self.is_out_of_stock(item),
                    "known": asdict(product)
                    if (product := self.product(item.product_id))
                    else None,
                }
                for item in self.items
            ],
        }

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
        if (
            usual is None
            or item.swap is not None
            or usual.available is False
            or not item.quantity
        ):
            return None
        return best_equivalent(
            usual,
            item.quantity,
            item.family_id,
            filter(self._may_be_proposed, self._products.values()),
            item.refused,
        )

    @property
    def new_products(self) -> tuple[list[Product], list[Product]]:
        """Return the new products: those of the list's sections, then the others.

        The others in the order of Picnic's page, then those only the promotions
        label as new.
        """

        new = [product for product in self._products.values() if product.is_new]
        others = [
            product
            for product_id in self._new
            if (product := self._products.get(product_id)) and not product.families
        ]
        on_page = set(self._new)
        return (
            [product for product in new if product.families],
            others
            + [
                product
                for product in new
                if not product.families
                and product.id in self._promotions
                and product.id not in on_page
            ],
        )

    async def async_refresh(self) -> None:
        """Read the promotions, the sections and the stock of the list again.

        One page per section, then one small search per usual product, one request
        at a time. Everything is read before
        anything is replaced: a failure halfway leaves yesterday's prices. A page
        Picnic refuses, of a product it no longer sells say, is only skipped.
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
            new: list[Product] = []
            with _skipped_if_refused("the new products"):
                new = await self.client.get_new_products()
            for product in new:
                products[product.id] = _merged(product, products.get(product.id))
            # A copy: the list can change while Picnic answers.
            for item in list(self.items):
                if item.section_id is None:
                    with _skipped_if_refused(f"the place of {item.name}"):
                        await self._async_place(item)
            sections = {item.section_id: item.family_id for item in self.items}
            aisle_of = {item.section_id: item.aisle_id for item in self.items}
            for section_id, family_id in sections.items():
                if section_id is None:
                    continue
                found = None
                with _skipped_if_refused(f"section {section_id}"):
                    found = await self.client.get_section(section_id, family_id)
                if found is None:
                    self._forget_section(section_id)
                for product in found or ():
                    products[product.id] = _merged(product, products.get(product.id))
                    if (aisle_id := aisle_of[section_id]) is not None:
                        for family_id in product.families:
                            self._family_places[family_id] = (aisle_id, section_id)
            read = {None, *sections}
            self._keep_what_was_not_read(products, read)
            listed = {item.product_id for item in self.items}
            stopped = None
            try:
                await self._async_read_stock(products)
            except PicnicError as err:
                # The prices are there: not worth losing for the stock.
                stopped = err
                self._keep_the_stock(products)
            self._keep_what_came_meanwhile(products, listed, read)
            self.aisles = aisles or self.aisles
            self._products = products
            self._promotions = [product.id for product in promotions]
            self._new = [product.id for product in new]
            self.refreshed_at = dt_util.utcnow()
            self._drop_swaps_no_longer_worth_it()
            if stopped is not None:
                raise stopped
            self._check_the_list()
        finally:
            self.refreshing = False
            self._list_changed()
            await self._async_save_catalogue()

    async def _async_poll(self) -> None:
        try:
            await self.async_read_cart()
            try:
                await self.deliveries.async_read()
            except PicnicResponseError as err:
                # The prices are worth reading all the same.
                _LOGGER.warning("Could not read the deliveries: %s", err)
            if (
                self._attempted_at is None
                or dt_util.utcnow() - self._attempted_at >= REFRESH_EVERY
            ):
                await self.async_refresh()
        except PicnicAuthError:
            self._entry.async_start_reauth(self._hass)
        except PicnicError as err:
            _LOGGER.warning("Could not read the cart or the prices: %s", err)

    async def _async_follow(self) -> None:
        try:
            await self.deliveries.async_read()
        except PicnicAuthError:
            self._entry.async_start_reauth(self._hass)
        except PicnicError as err:
            _LOGGER.warning("Could not read the deliveries: %s", err)

    def _keep_what_was_not_read(
        self, products: dict[str, Product], sections: set[str | None]
    ) -> None:
        """Keep the last known facts of what this reading did not cover.

        That is a listed product its section left out, and the neighbours of one
        that was added while the pages were being read.
        """

        for item in self.items:
            for known in self._known_of(item):
                # What changes from one day to the next is to be read again.
                products.setdefault(
                    known.id,
                    replace(
                        known,
                        promotion=None,
                        old_price=None,
                        available=None,
                        is_new=False,
                    ),
                )
            if item.section_id not in sections:
                self._keep_neighbours(products, item)

    def _keep_what_came_meanwhile(
        self, products: dict[str, Product], listed: set[str], sections: set[str | None]
    ) -> None:
        """Keep what was read for the products added while the stock was.

        It went to the prices about to be replaced.
        """

        for item in self.items:
            for known in self._known_of(item):
                products.setdefault(known.id, known)
            if item.product_id in listed:
                continue
            if (known := self.product(item.product_id)) is not None:
                products[known.id] = _merged(products[known.id], known)
            if item.section_id not in sections:
                self._keep_neighbours(products, item)

    def _known_of(self, item: UsualProduct) -> list[Product]:
        """Return what is known of a product, its swap, variants and substitutes."""

        known = (
            self.product(item.product_id),
            self.product(item.swap.product_id) if item.swap else None,
            *map(self.substitute_product, item.variants),
            *map(self.substitute_product, item.substitutes),
        )
        return [product for product in known if product is not None]

    def _keep_neighbours(
        self, products: dict[str, Product], item: UsualProduct
    ) -> None:
        if item.family_id is None:
            return
        for product in self._products.values():
            if item.family_id in product.families:
                products.setdefault(product.id, product)

    def _forget_section(self, section_id: str) -> None:
        """Have the next reading look for the products of a section again."""

        for item in self.items:
            if item.section_id == section_id:
                item.section_id = None

    # The stock

    def _keep_the_stock(self, products: dict[str, Product]) -> None:
        """Complete a reading that was cut short with what was known before."""

        for product in list(products.values()):
            known = self._products.get(product.id)
            if product.available is None and known is not None:
                products[product.id] = replace(product, available=known.available)

    async def _async_read_stock(self, products: dict[str, Product]) -> None:
        """Ask whether the usual products are available, and what could do instead."""

        for item in list(self.items):
            with _skipped_if_refused(f"the stock of {item.name}"):
                if item.swap is not None:
                    await self._async_is_available(products, item.swap.product_id)
                for variant in item.variants:
                    if variant.quantity:
                        await self._async_is_available(products, variant.product_id)
                if await self._async_is_available(products, item.product_id) is False:
                    await self._async_look_for_another(products, item)

    async def _async_look_for_another(
        self, products: dict[str, Product], item: UsualProduct
    ) -> None:
        """Stop at the first substitute available, or the first close product."""

        near = [
            product.id
            for product in closest(
                products[item.product_id], item.family_id, products.values()
            )
            if product.id not in item.refused and self._may_be_proposed(product)
        ]
        for product_id in (
            *(substitute.product_id for substitute in item.substitutes),
            *near[:CLOSEST_TRIED],
        ):
            if await self._async_is_available(products, product_id):
                return

    async def _async_is_available(
        self, products: dict[str, Product], product_id: str, *, again: bool = False
    ) -> bool | None:
        """Return whether a product is in stock; ask only if it is not known.

        Only the results of a search tell. On the product's own name they are few,
        and they tell it for its neighbours at the same time.
        """

        known = products.get(product_id)
        if known is None or not known.name:
            return None
        if known.available is None or again:
            for found in await self.client.search(known.name):
                if found.id == product_id:
                    products[product_id] = _merged(found, known)
                elif found.id in products:
                    products[found.id] = replace(
                        products[found.id], available=found.available
                    )
        return products[product_id].available

    async def _async_check(self, product_id: str) -> None:
        """Ask the stock of a product that was just chosen."""

        try:
            await self._async_is_available(self._products, product_id)
        except PicnicAuthError:
            self._entry.async_start_reauth(self._hass)
        except PicnicError as err:
            _LOGGER.warning("Could not read the stock of %s: %s", product_id, err)
        self._drop_swaps_no_longer_worth_it()
        self._list_changed()
        await self._async_save_catalogue()

    def is_out_of_stock(self, item: UsualProduct) -> bool:
        """Return whether its own product, or its stand-in, is taken and out of stock.

        Its variants are told apart one by one, by what is known of each.
        """

        if not item.own_quantity:
            return False
        product = self.product(item.swap.product_id if item.swap else item.product_id)
        return product is not None and product.available is False

    def proposal(self, item: UsualProduct) -> Proposal | None:
        """Return what could replace a usual product that is out of stock."""

        if item.swap is not None or not self.is_out_of_stock(item):
            return None
        usual = self._products.get(item.product_id)
        # Another size or flavour of the same before another product.
        for substitute in (*item.variants, *item.substitutes):
            product = self.substitute_product(substitute)
            if product.available is not False:
                return Proposal(product, self._quantity_of(item, product), chosen=True)
        for product in self.close_products(item):
            if (
                usual
                and product.available
                and product.id not in item.refused
                and self._may_be_proposed(product)
            ):
                return Proposal(product, self._quantity_of(item, product), chosen=False)
        return None

    def close_products(self, item: UsualProduct) -> list[Product]:
        """Return the family of a usual product, the most alike first."""

        if (usual := self._products.get(item.product_id)) is None:
            return []
        return closest(usual, item.family_id, self._products.values())

    def substitute_product(self, substitute: Substitute) -> Product:
        """Return what is known of a substitute, its name at least."""

        return self.product(substitute.product_id) or Product(
            id=substitute.product_id,
            name=substitute.name,
            price=None,
            unit_quantity=substitute.unit_quantity,
            image_id=substitute.image_id,
            max_count=None,
        )

    def _quantity_of(self, item: UsualProduct, other: Product) -> int:
        """Return how many of another product hold as much as the usual ones."""

        usual = self._products.get(item.product_id)
        replacing = compare(usual, item.quantity, other) if usual else None
        comparable = usual is not None and usual.unit == other.unit
        return replacing.quantity if replacing and comparable else item.quantity

    @callback
    def async_add_substitute(self, product_id: str, other_id: str) -> None:
        """Put a product after the substitutes an item has."""

        item = self.item(product_id)
        if (other := self.product(other_id)) is None:
            raise UnknownProductError(other_id)
        if other_id == product_id or any(
            substitute.product_id == other_id for substitute in item.substitutes
        ):
            return
        self._products.setdefault(other_id, other)
        item.substitutes.append(
            Substitute(
                other_id, other.name or other_id, other.unit_quantity, other.image_id
            )
        )
        self._list_changed()
        if other.available is None and self.is_out_of_stock(item):
            self._in_background(self._async_check(other_id), "stock")

    @callback
    def async_remove_substitute(self, product_id: str, other_id: str) -> None:
        """Take a product off the substitutes of an item."""

        item = self.item(product_id)
        item.substitutes = [
            substitute
            for substitute in item.substitutes
            if substitute.product_id != other_id
        ]
        self._list_changed()

    @callback
    def async_take_substitute(self, product_id: str, other_id: str) -> None:
        """Buy another product until the usual one is back in stock."""

        item = self.item(product_id)
        if (other := self.product(other_id)) is None:
            raise UnknownProductError(other_id)
        item.selected = True
        item.swap = _swap(other, self._quantity_of(item, other), for_stock=True)
        self._list_changed()
        if other.available is None:
            self._products.setdefault(other_id, other)
            self._in_background(self._async_check(other_id), "stock")

    # Variants

    def formats(self, item: UsualProduct) -> list[Product]:
        """Return the other sizes Picnic sells of an item's product, the cheapest first.

        Picnic names every size of a product alike. Only what was read already: the
        item's section every day, searches since the start.
        """

        usual = self.product(item.product_id)
        name = usual.name if usual else item.product_name
        if not name:
            return []
        taken = {item.product_id, *(variant.product_id for variant in item.variants)}
        found = {
            product.id: product
            for product in (*self._products.values(), *self._seen.values())
            if product.name == name and product.id not in taken
        }
        return sorted(found.values(), key=lambda product: product.price or 0)

    @callback
    def async_add_variant(self, product_id: str, other_id: str) -> None:
        """Count another product as a variant of an item."""

        item = self.item(product_id)
        if (other := self.product(other_id)) is None:
            raise UnknownProductError(other_id)
        if self._is_listed(other_id) or any(
            variant.product_id == other_id for variant in item.variants
        ):
            return
        self._products.setdefault(other_id, other)
        item.variants.append(
            Variant(
                other_id, other.name or other_id, other.unit_quantity, other.image_id
            )
        )
        self._list_changed()

    @callback
    def async_remove_variant(self, product_id: str, other_id: str) -> None:
        """Take a product off the variants of an item.

        Were it the only one taken, its number goes back to the item's own product.
        """

        item = self.item(product_id)
        removed = [
            variant for variant in item.variants if variant.product_id == other_id
        ]
        item.variants = [
            variant for variant in item.variants if variant.product_id != other_id
        ]
        if removed and not item.total:
            item.quantity = removed[0].quantity or 1
        self._list_changed()

    # What is in the products

    @property
    def can_be_vegetarian(self) -> bool:
        """Return whether meat can be told in the shop of this account."""

        return self.client.country in COUNTRIES

    @property
    def found(self) -> dict[str, str]:
        """Return what the last ingredients read gave away, by product."""

        return dict(self._found)

    def kind_of(self, product: Product) -> str | None:
        """Return what is not vegetarian in a product, as far as is known."""

        if not self.can_be_vegetarian or not product.name:
            return None
        return kind_of(product.name, self._ingredients.get(product.id))

    def _may_be_proposed(self, product: Product) -> bool:
        return (
            not self.vegetarian or self.kind_of(product) is None
        ) and self.hidden_by(product) is None

    @callback
    def async_set_vegetarian(self, vegetarian: bool) -> None:
        """Hide what holds meat or fish, or show it again."""

        self.vegetarian = vegetarian and self.can_be_vegetarian
        self._to_read.clear()
        self._check_the_list()
        self._list_changed()

    def _check_the_list(self) -> None:
        """Have what is listed or proposed checked."""

        if not self.vegetarian and not self.hiding.hides_places:
            return
        shown: list[Product] = []
        for item in self.items:
            shown += self._known_of(item)
            if (equivalent := self.equivalent(item)) is not None:
                shown.append(equivalent.product)
            if (proposal := self.proposal(item)) is not None:
                shown.append(proposal.product)
        self.async_check_products(shown)

    @callback
    def async_check_products(self, products: Iterable[Product]) -> None:
        """Read the page of those that need it, in the background, before others.

        The ingredients of the doubtful ones while the vegetarian mode is on, where
        they stand while an aisle or a section is hidden. Both are read once and
        for all.
        """

        if not self.vegetarian and not self.hiding.hides_places:
            return
        products = list(products)
        meaty = _meaty(products) if self.vegetarian else set()
        wanted = [
            product.id
            for product in products
            if (
                self.vegetarian
                and product.id not in self._ingredients
                and is_doubtful(
                    product.name or "",
                    among_meat=not meaty.isdisjoint(_shelves(product)),
                )
            )
            or self._wants_place(product)
        ]
        # What was just asked for is what somebody is looking at.
        self._to_read = list(dict.fromkeys(wanted + self._to_read))[:MAX_TO_READ]
        if self._to_read and not self._reading:
            self._reading = True
            self._in_background(self._async_read_pages(), "product pages")

    def _wants_place(self, product: Product) -> bool:
        return (
            self.hiding.hides_places
            and not self._is_listed(product.id)
            and self.place_of(product) is None
        )

    def _wants_page(self, product_id: str) -> bool:
        """Return whether a page queued still tells something not known."""

        if self.vegetarian and product_id not in self._ingredients:
            return True
        product = self.product(product_id)
        if product is None:
            return self.hiding.hides_places and product_id not in self._places
        # One page of its family may have told it meanwhile.
        return self._wants_place(product)

    async def _async_read_pages(self) -> None:
        try:
            while self._to_read:
                product_id = self._to_read.pop(0)
                if not self._wants_page(product_id):
                    continue
                ingredients = ""
                place = None
                with _skipped_if_refused(f"the page of {product_id}"):
                    page = await self.client.get_product_page(product_id)
                    ingredients = page.ingredients
                    place = page.place
                self._placed_at(product_id, place)
                self._ingredients_are(product_id, ingredients)
        except PicnicAuthError:
            self._entry.async_start_reauth(self._hass)
        except PicnicError as err:
            # Asked again the next time these products are shown.
            _LOGGER.warning("Could not read the pages of products: %s", err)
        finally:
            self._to_read.clear()
            self._reading = False

    def _ingredients_are(self, product_id: str, ingredients: str) -> None:
        self._ingredients[product_id] = ingredients
        while len(self._ingredients) > MAX_INGREDIENTS:
            self._ingredients.pop(next(iter(self._ingredients)))
        self._ingredients_store.async_delay_save(
            self._ingredients_data, INGREDIENTS_SAVE_DELAY
        )
        product = self.product(product_id)
        if product is None or (kind := self.kind_of(product)) is None:
            return
        self._found[product_id] = kind
        while len(self._found) > MAX_FOUND:
            self._found.pop(next(iter(self._found)))
        if self.vegetarian:
            self._changed()

    # Hidden aisles, sections and words

    def _is_listed(self, product_id: str) -> bool:
        return any(item.product_id == product_id for item in self.items)

    def place_of(self, product: Product) -> tuple[str, str] | None:
        """Return the aisle and the section of a product, if a page told them."""

        if (place := self._places.get(product.id)) is not None:
            return place
        for family_id in (*product.families, *product.shelves):
            if (place := self._family_places.get(family_id)) is not None:
                return place
        for item in self.items:
            if (
                item.family_id is not None
                and item.family_id in (*product.families, *product.shelves)
                and item.aisle_id is not None
                and item.section_id is not None
            ):
                return (item.aisle_id, item.section_id)
        return None

    @property
    def placed(self) -> dict[str, tuple[str, str]]:
        """Return the places read since the start, by product."""

        return dict(self._placed)

    def hidden_by(self, product: Product) -> str | None:
        """Return why a product is hidden; never one of the list."""

        if self._is_listed(product.id):
            return None
        return self.hiding.reason(
            product.name or "", self.place_of(product), self.aisles
        )

    @callback
    def async_set_hiding(self, hiding: Hiding) -> None:
        """Hide these aisles, sections and words, for the whole house."""

        self.hiding = hiding
        self._check_the_list()
        self._list_changed()

    async def async_sections(self, aisle_id: str) -> list[Aisle]:
        """Return the sections of an aisle; read once, then kept."""

        if (known := self._sections.get(aisle_id)) is not None:
            return known
        self._sections[aisle_id] = await self.client.get_sections(aisle_id)
        await self._async_save_catalogue()
        return self._sections[aisle_id]

    def _placed_at(self, product_id: str, place: Place | None) -> None:
        pair = ("", "") if place is None else (place.aisle_id, place.section_id)
        self._places.pop(product_id, None)
        self._places[product_id] = pair
        while len(self._places) > MAX_PLACES:
            self._places.pop(next(iter(self._places)))
        if place is not None and place.family_id is not None:
            self._family_places[place.family_id] = pair
        self._places_store.async_delay_save(self._places_data, INGREDIENTS_SAVE_DELAY)
        self._placed.pop(product_id, None)
        self._placed[product_id] = pair
        while len(self._placed) > MAX_PLACED:
            self._placed.pop(next(iter(self._placed)))
        product = self.product(product_id)
        if product is not None and self.hidden_by(product) is not None:
            self._changed()

    # Places

    async def _async_place(self, item: UsualProduct) -> None:
        page = await self.client.get_product_page(item.product_id)
        self._placed_at(item.product_id, page.place)
        self._ingredients_are(item.product_id, page.ingredients)
        if (place := page.place) is not None:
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
                    self._products[product.id] = _merged(
                        product, self._products.get(product.id)
                    )
            await self._async_is_available(self._products, item.product_id)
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
        self.async_check_products(products)
        return products

    async def async_sheet(self, product_id: str) -> ProductSheet:
        """Read the page of a product for its sheet; kept a few minutes."""

        now = dt_util.utcnow()
        if (kept := self._sheets.get(product_id)) and now - kept[0] < SHEET_KEPT:
            return kept[1]
        page = await self.client.get_product_page(product_id)
        sheet = replace(
            page.sheet,
            alternatives=page.sheet.alternatives[:MAX_ALTERNATIVES],
            place=page.place,
        )
        self._sheets.pop(product_id, None)
        self._sheets[product_id] = (now, sheet)
        while len(self._sheets) > MAX_SHEETS:
            self._sheets.pop(next(iter(self._sheets)))
        # Their star and their plus work as in a search.
        self._seen.update({product.id: product for product in sheet.alternatives})
        self._placed_at(product_id, page.place)
        self._ingredients_are(product_id, page.ingredients)
        self.async_check_products(sheet.alternatives)
        return sheet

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
        variants: dict[str, int] | None = None,
    ) -> None:
        """Change a usual product; what is left out stays.

        `quantity` is the number of its own product (or of its stand-in), and
        `variants` the number of some of its variants, by product id. Taking off
        the last one taken unticks the item instead: its numbers stay for next time.
        """

        item = self.item(product_id)
        if name is not None:
            item.name = name
        own = item.own_quantity if quantity is None else quantity
        counts = {variant.product_id: variant.quantity for variant in item.variants}
        for other_id, count in (variants or {}).items():
            if other_id not in counts:
                raise UnknownProductError(other_id)
            counts[other_id] = count
        if not own + sum(counts.values()):
            item.selected = False
            self._list_changed()
            return
        if item.swap is not None and not own:
            # Not even the stand-in this time: the product is back, at 0.
            item.swap = None
            item.quantity = 0
        elif item.swap is not None:
            item.swap.quantity = own
        else:
            item.quantity = own
        for variant in item.variants:
            variant.quantity = counts[variant.product_id]
        if selected is not None:
            item.selected = selected
        self._list_changed()
        for other_id, count in (variants or {}).items():
            other = self.product(other_id)
            if count and (other is None or other.available is None):
                self._in_background(self._async_check(other_id), "stock")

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
        self._products.setdefault(other_id, other)
        item.selected = True
        if choice == ONCE:
            item.swap = _swap(other, quantity)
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
            item.substitutes = [
                substitute
                for substitute in item.substitutes
                if substitute.product_id != other.id
            ]
        self._list_changed()
        if other.available is None:
            self._in_background(self._async_check(other_id), "stock")

    @callback
    def async_undo(self, product_id: str) -> None:
        """Go back to the usual product."""

        self.item(product_id).swap = None
        self._list_changed()

    def _drop_swaps_no_longer_worth_it(self) -> None:
        """Bring the usual product back once its stand-in has no reason to stay."""

        for item in self.items:
            if item.swap is None or item.swap.in_cart:
                continue
            usual = self._products.get(item.product_id)
            other = self._products.get(item.swap.product_id)
            if other is not None and other.available is False:
                item.swap = None
            elif item.swap.for_stock:
                if usual is None or usual.available is not False:
                    item.swap = None
            elif (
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

        return [line for item in self.items if item.selected for line in item.lines()]

    async def async_fill(self, wanted: Iterable[CartLine]) -> FillResult:
        """Bring the cart up to what is wanted, except what is out of stock."""

        there, missing = [], []
        for line in wanted:
            known = self.product(line.product_id)
            out = known is not None and known.available is False
            if out:
                # It was out of stock this morning: it may be back.
                with _skipped_if_refused(f"the stock of {line.name}"):
                    out = (
                        await self._async_is_available(
                            self._products, line.product_id, again=True
                        )
                        is False
                    )
            (missing if out else there).append(line)
        carts: list[Cart] = []
        try:
            result = await fill_cart(self.client, there, carts.append)
        finally:
            # Cut short, what got in is in the cart all the same.
            if carts:
                for item in self.items:
                    if item.swap and carts[-1].quantity_of(item.swap.product_id):
                        item.swap.in_cart = True
                self._cart_is(carts[-1])
        result.out_of_stock = missing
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


@contextmanager
def _skipped_if_refused(what: str) -> Iterator[None]:
    """Go on without what Picnic refuses; stop if it is Picnic that is down."""

    try:
        yield
    except PicnicResponseError as err:
        if err.status >= 500:
            raise
        _LOGGER.warning("Picnic refused %s, skipped: %s", what, err)


def _merged(product: Product, known: Product | None) -> Product:
    """Complete what a page says of a product with what another one said."""

    if known is None:
        return product
    if not product.promotion and known.promotion:
        product = replace(product, promotion=known.promotion, old_price=known.old_price)
    return replace(
        product,
        families=product.families or known.families,
        available=known.available if product.available is None else product.available,
        is_new=product.is_new or known.is_new,
    )


def _shelves(product: Product) -> set[str]:
    return {*product.families, *product.shelves}


def _meaty(products: Iterable[Product]) -> set[str]:
    """Return the families in which most names are those of meat or fish."""

    held: Counter[str] = Counter()
    meat: Counter[str] = Counter()
    for product in products:
        shelves = _shelves(product)
        held.update(shelves)
        if product.name and kind_of_name(product.name):
            meat.update(shelves)
    return {shelf for shelf, count in meat.items() if 2 * count > held[shelf]}


def _swap(product: Product, quantity: int, *, for_stock: bool = False) -> Swap:
    return Swap(
        product_id=product.id,
        name=product.name or product.id,
        quantity=quantity,
        unit_quantity=product.unit_quantity,
        image_id=product.image_id,
        for_stock=for_stock,
    )


def _parse(value: str | None) -> datetime | None:
    return dt_util.parse_datetime(value) if value else None
