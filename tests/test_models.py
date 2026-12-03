"""Reading Picnic's answers, whatever their shape."""

from __future__ import annotations

from datetime import datetime, timedelta, timezone

from custom_components.picnic_ha.models import (
    Cart,
    DeliverySlot,
    DeliverySummary,
    products_from_page,
)

from .conftest import cart_answer, search_answer


def test_cart_reads_totals_articles_and_slots() -> None:
    cart = Cart.from_api(cart_answer())

    assert (cart.total_count, cart.total_price, cart.total_savings) == (3, 443, 0)
    assert [(a.id, a.name, a.price) for a in cart.articles] == [
        ("s1000001", "Lait demi-écrémé", 109),
        ("s1000002", "Farfalle", 225),
    ]
    assert cart.articles[0].image_id == "image-s1000001"
    assert [s.slot_id for s in cart.slots] == ["slot-a", "slot-b"]
    assert cart.selected_slot_id == "slot-b"


def test_cart_quantity_prefers_the_basket_overrides() -> None:
    cart = Cart.from_api(cart_answer())

    assert [a.quantity for a in cart.articles] == [2, 3]


def test_slot_times_keep_their_offset() -> None:
    slot = Cart.from_api(cart_answer()).slots[0]

    paris = timezone(timedelta(hours=1))
    assert slot.window_start == datetime(2026, 12, 4, 19, 50, tzinfo=paris)
    assert slot.window_end == datetime(2026, 12, 4, 21, 40, tzinfo=paris)
    assert slot.cut_off_time == datetime(2026, 12, 3, 23, 0, tzinfo=paris)
    assert slot.is_available is True
    assert slot.minimum_order_value == 5000


def test_cart_survives_anything() -> None:
    assert Cart.from_api(None) == Cart()
    assert Cart.from_api({"items": "nonsense", "delivery_slots": [1, None]}) == Cart()
    assert Cart.from_api({"total_price": True}).total_price is None


def test_slot_without_id_or_with_bad_dates() -> None:
    assert DeliverySlot.from_api({"window_start": "2026-12-04"}) is None

    slot = DeliverySlot.from_api({"slot_id": "x", "window_start": "soon"})

    assert slot is not None
    assert slot.window_start is None
    assert slot.is_available is False


def test_search_reads_each_product_once_in_order() -> None:
    products = products_from_page(search_answer())

    assert [(p.id, p.name, p.price) for p in products] == [
        ("s1000001", "Lait", 109),
        ("s1000003", "Lait bio", 705),
    ]
    assert products[0].unit_quantity == "6 x 1 L"
    assert products[0].max_count == 2


def test_search_ignores_tiles_without_a_product() -> None:
    page = {"type": "SELLING_UNIT_TILE", "sellingUnit": {"name": "no id"}}

    assert products_from_page(page) == []
    assert products_from_page("text/x-component payload") == []


def test_delivery_summary() -> None:
    summary = DeliverySummary.from_api(
        {
            "delivery_id": "d1",
            "status": "COMPLETED",
            "slot": {"window_start": "2026-11-20T18:00:00.000+01:00"},
        }
    )

    assert summary.delivery_id == "d1"
    assert summary.status == "COMPLETED"
    assert summary.window_start is not None
    assert summary.window_end is None
    assert DeliverySummary.from_api("?") == DeliverySummary(None, None, None, None)
