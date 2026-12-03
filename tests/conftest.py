"""Shared test fixtures.

`pytest-homeassistant-custom-component` is not used, as in Shared Expenses: it
imports the Unix-only `fcntl`. The client is tested against a real local HTTP
server, and the config flow against a stand-in for `hass`.

The sample answers below have the shape the French account returned on
2026-12-02 (see `docs/probe.md`), with made-up values: no real answer is ever
committed.
"""

from __future__ import annotations

from pathlib import Path
import sys
from typing import Any

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))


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
