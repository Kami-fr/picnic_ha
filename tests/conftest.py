"""Shared test fixtures.

`pytest-homeassistant-custom-component` is not used, as in Shared Expenses: it
imports the Unix-only `fcntl`. The client is tested against a real local HTTP
server, and the config flow against a stand-in for `hass`.

The sample answers below have the shape the French account returned on
2026-12-02 (see `docs/probe.md`), with made-up values: no real answer is ever
committed.
"""

from __future__ import annotations

import asyncio
from collections.abc import Coroutine
from dataclasses import replace
from pathlib import Path
import sys
from types import SimpleNamespace
from typing import Any

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant

from custom_components.picnic_ha.account import Account
from custom_components.picnic_ha.api import PicnicClient
from custom_components.picnic_ha.const import DOMAIN
from custom_components.picnic_ha.models import (
    Aisle,
    Cart,
    CartArticle,
    DeliveryPosition,
    DeliverySummary,
    Place,
    Product,
    ProductPage,
    ProductSheet,
    delivered_products,
)
from custom_components.picnic_ha.usual import UsualProduct


def slot(slot_id: str, day: int, *, available: bool = True) -> dict[str, Any]:
    """Return a delivery slot as the cart carries it."""

    return {
        "slot_id": slot_id,
        "hub_id": "hub",
        "fc_id": "fc",
        "window_start": f"2026-12-{day:02d}T19:50:00.000+01:00",
        "window_end": f"2026-12-{day:02d}T21:40:00.000+01:00",
        "cut_off_time": f"2026-12-{day - 1:02d}T23:00:00.000+01:00",
        "is_available": available,
        "selected": False,
        "reserved": False,
        "minimum_order_value": 5000,
        "slot_characteristics": [],
    }


def article(product_id: str, name: str, price: int, quantity: int) -> dict[str, Any]:
    """Return an order line holding one article, as the cart carries it."""

    return {
        "type": "ORDER_LINE",
        "id": f"line-{product_id}",
        "price": price * quantity,
        "display_price": price * quantity,
        "decorators": [],
        "items": [
            {
                "type": "ORDER_ARTICLE",
                "id": product_id,
                "name": name,
                "price": price,
                "unit_quantity": "1 L",
                "image_ids": ["image-" + product_id],
                "max_count": 30,
                "perishable": True,
                "decorators": [
                    {"type": "QUANTITY", "quantity": quantity},
                    {"type": "UNIT_QUANTITY", "unit_quantity_text": "1 L"},
                ],
            }
        ],
    }


def cart_answer() -> dict[str, Any]:
    """Return a cart with two products and two slots, the second one chosen."""

    return {
        "type": "ORDER",
        "id": "shopping_cart",
        "items": [
            article("s1000001", "Lait demi-écrémé", 109, 2),
            article("s1000002", "Farfalle", 225, 1),
        ],
        "decorator_overrides": {
            "s1000002": [{"type": "QUANTITY", "quantity": 3}],
        },
        "total_count": 3,
        "total_price": 443,
        "checkout_total_price": 443,
        "total_savings": 0,
        "delivery_slots": [slot("slot-a", 4), slot("slot-b", 5, available=False)],
        "selected_slot": {"slot_id": "slot-b", "state": "IMPLICIT"},
        "state_token": "not-a-real-token",
    }


def delivery_answer(
    delivery_id: str,
    status: str,
    day: int,
    *,
    month: int = 12,
    arrival: tuple[str, str] | None = None,
    delivered: tuple[str, str] | None = None,
) -> dict[str, Any]:
    """Return a delivery of the list, on a day of December 2026 by default.

    The shape is the one the maintained libraries read; the French account had
    no delivery yet to copy one from.
    """

    def at(hour: str) -> str:
        return f"2026-{month:02d}-{day:02d}T{hour}:00.000+01:00"

    answer: dict[str, Any] = {
        "delivery_id": delivery_id,
        "creation_time": f"2026-{month:02d}-01T10:00:00.000+01:00",
        "slot": {
            "slot_id": f"slot-{delivery_id}",
            "window_start": at("19:50"),
            "window_end": at("21:40"),
            "cut_off_time": f"2026-{month:02d}-{day - 1:02d}T23:00:00.000+01:00",
        },
        "status": status,
        "orders": [
            {
                "type": "ORDER",
                "id": f"order-{delivery_id}",
                "creation_time": f"2026-{month:02d}-01T10:00:00.000+01:00",
                "total_price": 4250,
                "status": status,
                "cancellation_time": None,
            }
        ],
    }
    if arrival:
        answer["eta2"] = {"start": at(arrival[0]), "end": at(arrival[1])}
    if delivered:
        answer["delivery_time"] = {"start": at(delivered[0]), "end": at(delivered[1])}
    return answer


def delivery_detail(
    *orders: list[dict[str, Any]], cancelled: int = -1
) -> dict[str, Any]:
    """Return the detail of a delivery: its orders, each with its lines."""

    return {
        "type": "DELIVERY",
        "orders": [
            {
                "type": "ORDER",
                "id": f"order-{number}",
                "items": lines,
                "status": "CANCELLED" if number == cancelled else "COMPLETED",
                "decorator_overrides": {},
            }
            for number, lines in enumerate(orders)
        ],
        "returned_containers": [],
        "parcels": [],
    }


def tile(product_id: str, name: str, price: int) -> dict[str, Any]:
    """Return a product tile of a page."""

    return {
        "type": "SELLING_UNIT_TILE",
        "id": f"tile-{product_id}",
        "sellingUnit": {
            "id": product_id,
            "name": name,
            "display_price": price,
            "unit_quantity": "6 x 1 L",
            "image_id": "image-" + product_id,
            "max_count": 2,
            "decorators": [],
            "price_ranges": [],
        },
    }


def search_answer() -> dict[str, Any]:
    """Return a search page: tiles deep in a tree, one of them twice."""

    return {
        "id": "search-page-results",
        "body": {
            "type": "PML",
            "child": {
                "type": "STACK",
                "children": [
                    {"type": "BLOCK", "children": [tile("s1000001", "Lait", 109)]},
                    {
                        "type": "FLOW",
                        "children": [
                            tile("s1000003", "Lait bio", 705),
                            tile("s1000001", "Lait", 109),
                        ],
                    },
                ],
            },
        },
    }


def framed_tile(
    product_id: str,
    name: str,
    price: int,
    contents: str,
    *,
    unit_price: str | None = None,
    promotion: dict[str, Any] | None = None,
    family: str | None = None,
    price_ranges: list[dict[str, int]] | None = None,
) -> dict[str, Any]:
    """Return a tile inside the widgets that say more about it."""

    inner = tile(product_id, name, price)
    inner["sellingUnit"]["unit_quantity"] = contents
    inner["sellingUnit"]["price_ranges"] = price_ranges or []
    words: list[dict[str, Any]] = [{"type": "RICH_TEXT", "markdown": f"**{name}**"}]
    if unit_price is not None:
        words.append(
            {"type": "RICH_TEXT", "markdown": f"#(#787570){unit_price}#(#787570)"}
        )
    contexts = [{"data": {"type": "pml"}}]
    if promotion is not None:
        contexts.append({"data": {"promotion_id": "p", **promotion}})
    suffix = f"-tile-from-category-{family}" if family else "-tile"
    return {
        "type": "PML",
        "id": f"selling-unit-{product_id}{suffix}",
        "analytics": {"contexts": contexts},
        "pml": {"component": {"type": "STACK", "children": [inner, *words]}},
    }


def product(
    product_id: str,
    name: str,
    price: int,
    unit_price: float | None,
    *,
    unit: str = "kg",
    family: str = "f1",
    **more: Any,
) -> Product:
    """Return a product as a section page gives it."""

    return Product(
        id=product_id,
        name=name,
        price=price,
        unit_quantity=None,
        image_id=None,
        max_count=None,
        unit_price=unit_price,
        unit=unit,
        families=(family,),
        **more,
    )


def make_entry(entry_id: str = "one") -> Any:
    """Return the part of a loaded config entry the integration touches."""

    entry = SimpleNamespace(
        entry_id=entry_id,
        domain=DOMAIN,
        title="me@example.com",
        state=ConfigEntryState.LOADED,
        runtime_data=None,
        reauths=0,
        tasks=[],
    )

    def start_reauth(_: HomeAssistant) -> None:
        entry.reauths += 1

    def background(
        hass: HomeAssistant, work: Coroutine[Any, Any, None], _: str
    ) -> None:
        entry.tasks.append(hass.async_create_task(work))

    entry.async_start_reauth = start_reauth
    entry.async_create_background_task = background
    return entry


def make_account(
    hass: HomeAssistant,
    entry: Any,
    *items: UsualProduct,
    cart: dict[str, int] | None = None,
) -> Account:
    """Give an entry an account with a list and a pretend Picnic."""

    entry.runtime_data = account = Account(hass, entry, FakeCartClient(cart))
    account.items.extend(items)
    return account


class FakeCartClient(PicnicClient):
    """A client whose cart and searches live in memory."""

    def __init__(self, cart: dict[str, int] | None = None) -> None:
        """Start with a cart holding these products."""

        super().__init__(None, "fr", token="token")  # type: ignore[arg-type]
        self.cart = dict(cart or {})
        self.sent: list[tuple[str, int]] = []
        self.errors: dict[str, Exception] = {}
        self.limits: dict[str, int] = {}
        self.terms: list[str] = []
        self.products: list[Product] = []
        self.promotions: list[Product] = []
        self.new: list[Product] = []
        self.sections: dict[str, list[Product]] = {}
        self.places: dict[str, Place] = {}
        self.ingredients: dict[str, str] = {}
        self.sheets: dict[str, ProductSheet] = {}
        self.aisle_sections: dict[str, list[Aisle]] = {}
        self.stock: dict[str, bool] = {}
        self.pages: list[str] = []
        self.slot: str | None = None
        self.error: Exception | None = None
        #: Raw answers, read as the real client reads them.
        self.deliveries: list[dict[str, Any]] = []
        self.details: dict[str, dict[str, Any] | Exception] = {}
        self.positions: dict[str, dict[str, Any] | Exception] = {}
        self.asked: list[str] = []

    async def search(self, term: str) -> list[Product]:
        """Return the products the test decided."""

        self.terms.append(term)
        if self.error is not None:
            raise self.error
        # A section page never tells the stock, a search always does.
        return self.products + [
            replace(found, available=self.stock.get(found.id, True))
            for section in self.sections.values()
            for found in section
            if found.name == term
        ]

    async def get_cart(self) -> Cart:
        """Return the cart as it stands."""

        if self.error is not None:
            raise self.error
        return Cart(
            total_count=sum(self.cart.values()),
            total_price=100 * sum(self.cart.values()),
            articles=[
                CartArticle(product_id, None, 100, quantity, None, None)
                for product_id, quantity in self.cart.items()
            ],
        )

    async def add_product(self, product_id: str, count: int = 1) -> Cart:
        """Add a product, up to the limit the test set."""

        self.sent.append((product_id, count))
        if product_id in self.errors:
            raise self.errors[product_id]
        total = self.cart.get(product_id, 0) + count
        self.cart[product_id] = min(total, self.limits.get(product_id, total))
        return await self.get_cart()

    async def remove_product(self, product_id: str, count: int = 1) -> Cart:
        """Take a product out."""

        self.sent.append((product_id, -count))
        left = self.cart.get(product_id, 0) - count
        self.cart.pop(product_id, None)
        if left > 0:
            self.cart[product_id] = left
        return await self.get_cart()

    async def set_delivery_slot(self, slot_id: str) -> Cart:
        """Choose a slot."""

        self.slot = slot_id
        return await self.get_cart()

    def _read(self, page: str) -> None:
        self.pages.append(page)
        if self.error is not None:
            raise self.error

    async def get_aisles(self) -> list[Aisle]:
        """Return two aisles."""

        self._read("aisles")
        return [Aisle("1", "Fruits"), Aisle("2", "Crèmerie")]

    async def get_sections(self, aisle_id: str) -> list[Aisle]:
        """Return the sections the test gave an aisle."""

        self._read(f"sections {aisle_id}")
        return self.aisle_sections.get(aisle_id, [])

    async def get_promotions(self) -> list[Product]:
        """Return the promotions the test decided."""

        self._read("promotions")
        return self.promotions

    async def get_new_products(self) -> list[Product]:
        """Return the new products the test decided."""

        self._read("new")
        return self.new

    async def get_section(
        self, section_id: str, family_id: str | None = None
    ) -> list[Product]:
        """Return a section the test filled."""

        self._read(f"section {section_id}")
        return self.sections.get(section_id, [])

    async def get_product_page(self, product_id: str) -> ProductPage:
        """Return where the test put a product, and what it put in it."""

        # Picnic never answers at once.
        await asyncio.sleep(0)
        self._read(f"place {product_id}")
        return ProductPage(
            self.places.get(product_id),
            self.ingredients.get(product_id, ""),
            self.sheets.get(product_id, ProductSheet()),
        )

    async def get_deliveries(
        self, statuses: list[str] | None = None
    ) -> list[DeliverySummary]:
        """Return the deliveries the test decided."""

        if self.error is not None:
            raise self.error
        return [
            found
            for raw in self.deliveries
            if (found := DeliverySummary.from_api(raw)) is not None
        ]

    async def get_delivered_products(self, delivery_id: str) -> dict[str, int]:
        """Return what a delivery brought."""

        self.asked.append(f"detail {delivery_id}")
        found = self.details.get(delivery_id)
        if isinstance(found, Exception):
            raise found
        return delivered_products(found)

    async def get_delivery_position(self, delivery_id: str) -> DeliveryPosition:
        """Return where a delivery stands."""

        self.asked.append(f"position {delivery_id}")
        found = self.positions.get(delivery_id, {})
        if isinstance(found, Exception):
            raise found
        return DeliveryPosition.from_api(found)
