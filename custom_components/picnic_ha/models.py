"""What Picnic answers, read without trusting its shape.

The answers are the app's: fields come and go, pages are trees of widgets that
vary by country and A/B test. Every reader here takes what it knows, ignores
the rest, and falls back to `None` rather than raising, so that a field Picnic
drops costs a blank, not the integration.
"""

from __future__ import annotations

from collections.abc import Iterator
from dataclasses import dataclass, field
from datetime import datetime
from typing import Any


def walk(node: Any) -> Iterator[dict[str, Any]]:
    """Yield every dict inside a JSON tree, depth first."""

    if isinstance(node, dict):
        yield node
        for value in node.values():
            yield from walk(value)
    elif isinstance(node, list):
        for item in node:
            yield from walk(item)


def _str(value: Any) -> str | None:
    return value if isinstance(value, str) and value else None


def _int(value: Any) -> int | None:
    # A bool is an int in Python; a price never is one.
    return value if isinstance(value, int) and not isinstance(value, bool) else None


def _datetime(value: Any) -> datetime | None:
    if not isinstance(value, str):
        return None
    try:
        return datetime.fromisoformat(value)
    except ValueError:
        return None


def _quantity(decorators: Any) -> int | None:
    for decorator in decorators if isinstance(decorators, list) else []:
        if isinstance(decorator, dict) and decorator.get("type") == "QUANTITY":
            return _int(decorator.get("quantity"))
    return None


@dataclass(frozen=True)
class Product:
    """A product as a search shows it. Prices are in cents."""

    id: str
    name: str | None
    price: int | None
    unit_quantity: str | None
    image_id: str | None
    max_count: int | None

    @classmethod
    def from_tile(cls, tile: dict[str, Any]) -> Product | None:
        """Read a `sellingUnit`; `None` without an id."""

        if not (product_id := _str(tile.get("id"))):
            return None
        return cls(
            id=product_id,
            name=_str(tile.get("name")),
            price=_int(tile.get("display_price")),
            unit_quantity=_str(tile.get("unit_quantity")),
            image_id=_str(tile.get("image_id")),
            max_count=_int(tile.get("max_count")),
        )


def products_from_page(page: Any) -> list[Product]:
    """Return the product tiles of a page, in order, each product once."""

    products: list[Product] = []
    seen: set[str] = set()
    for node in walk(page):
        if node.get("type") != "SELLING_UNIT_TILE":
            continue
        tile = node.get("sellingUnit")
        if not isinstance(tile, dict):
            continue
        product = Product.from_tile(tile)
        if product is not None and product.id not in seen:
            seen.add(product.id)
            products.append(product)
    return products


@dataclass(frozen=True)
class CartArticle:
    """A product in the cart. `price` is in cents, for one unit."""

    id: str
    name: str | None
    price: int | None
    quantity: int | None
    unit_quantity: str | None
    image_id: str | None


@dataclass(frozen=True)
class DeliverySlot:
    """A delivery window. `minimum_order_value` is in cents."""

    slot_id: str
    window_start: datetime | None
    window_end: datetime | None
    cut_off_time: datetime | None
    is_available: bool
    minimum_order_value: int | None

    @classmethod
    def from_api(cls, slot: dict[str, Any]) -> DeliverySlot | None:
        """Read a slot; `None` without an id."""

        if not (slot_id := _str(slot.get("slot_id"))):
            return None
        return cls(
            slot_id=slot_id,
            window_start=_datetime(slot.get("window_start")),
            window_end=_datetime(slot.get("window_end")),
            cut_off_time=_datetime(slot.get("cut_off_time")),
            is_available=slot.get("is_available") is True,
            minimum_order_value=_int(slot.get("minimum_order_value")),
        )


@dataclass(frozen=True)
class Cart:
    """The cart, as `GET /cart` and every cart change return it.

    `total_price` is what will be paid, discounts taken off; all in cents.
    """

    total_count: int | None = None
    total_price: int | None = None
    total_savings: int | None = None
    articles: list[CartArticle] = field(default_factory=list)
    slots: list[DeliverySlot] = field(default_factory=list)
    selected_slot_id: str | None = None

    @classmethod
    def from_api(cls, data: Any) -> Cart:
        """Read a cart; an empty one if the answer is not one."""

        if not isinstance(data, dict):
            return cls()
        overrides = data.get("decorator_overrides")
        overrides = overrides if isinstance(overrides, dict) else {}
        articles = []
        for node in walk(data.get("items")):
            if node.get("type") != "ORDER_ARTICLE" or not _str(node.get("id")):
                continue
            image_ids = node.get("image_ids")
            # The overrides are what the app's basket shows, so they win.
            quantity = _quantity(overrides.get(node["id"]))
            articles.append(
                CartArticle(
                    id=node["id"],
                    name=_str(node.get("name")),
                    price=_int(node.get("price")),
                    quantity=quantity or _quantity(node.get("decorators")),
                    unit_quantity=_str(node.get("unit_quantity")),
                    image_id=_str(image_ids[0])
                    if isinstance(image_ids, list) and image_ids
                    else None,
                )
            )
        slots = [
            slot
            for raw in data.get("delivery_slots") or []
            if isinstance(raw, dict) and (slot := DeliverySlot.from_api(raw))
        ]
        selected = data.get("selected_slot")
        return cls(
            total_count=_int(data.get("total_count")),
            total_price=_int(data.get("total_price")),
            total_savings=_int(data.get("total_savings")),
            articles=articles,
            slots=slots,
            selected_slot_id=_str(selected.get("slot_id"))
            if isinstance(selected, dict)
            else None,
        )


@dataclass(frozen=True)
class DeliverySummary:
    """A delivery in the list of deliveries.

    Read from the two maintained libraries: the French account had no delivery
    yet when this was written, so only the fields they agree on are kept.
    """

    delivery_id: str | None
    status: str | None
    window_start: datetime | None
    window_end: datetime | None

    @classmethod
    def from_api(cls, data: Any) -> DeliverySummary:
        """Read a delivery summary."""

        data = data if isinstance(data, dict) else {}
        slot = data.get("slot") if isinstance(data.get("slot"), dict) else {}
        return cls(
            delivery_id=_str(data.get("delivery_id")),
            status=_str(data.get("status")),
            window_start=_datetime(slot.get("window_start")),
            window_end=_datetime(slot.get("window_end")),
        )
