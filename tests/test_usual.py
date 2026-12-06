"""Filling the cart with the usual products."""

from __future__ import annotations

import pytest

from custom_components.picnic_ha.api import PicnicRateLimitedError, PicnicResponseError
from custom_components.picnic_ha.usual import (
    CartLine,
    Substitute,
    Swap,
    UsualProduct,
    Variant,
    fill_cart,
)

from .conftest import FakeCartClient


async def test_fill_adds_only_what_is_missing() -> None:
    client = FakeCartClient({"s1": 1, "s2": 3})

    result = await fill_cart(
        client,
        [CartLine("s1", "Milk", 2), CartLine("s2", "Oat", 3), CartLine("s3", "Egg", 6)],
    )

    assert client.sent == [("s1", 1), ("s3", 6)]
    assert result.added == [CartLine("s1", "Milk", 1), CartLine("s3", "Egg", 6)]
    assert result.already_in_cart == [CartLine("s2", "Oat", 3)]
    assert result.not_added == []


async def test_filling_twice_changes_nothing() -> None:
    client = FakeCartClient({})
    wanted = [CartLine("s1", "Milk", 2)]

    await fill_cart(client, wanted)
    result = await fill_cart(client, wanted)

    assert client.cart == {"s1": 2}
    assert result.added == []


async def test_a_refused_product_does_not_stop_the_others() -> None:
    client = FakeCartClient({})
    client.errors["s1"] = PicnicResponseError(400, "UNAVAILABLE", "No")

    result = await fill_cart(
        client, [CartLine("s1", "Milk", 2), CartLine("s2", "Oat", 1)]
    )

    assert result.not_added == [CartLine("s1", "Milk", 2)]
    assert result.added == [CartLine("s2", "Oat", 1)]


async def test_the_cart_returned_has_the_last_word() -> None:
    client = FakeCartClient({})
    client.limits["s1"] = 2

    result = await fill_cart(client, [CartLine("s1", "Milk", 5)])

    assert result.added == [CartLine("s1", "Milk", 2)]
    assert result.not_added == [CartLine("s1", "Milk", 3)]


async def test_rate_limit_stops_everything() -> None:
    client = FakeCartClient({})
    client.errors["s1"] = PicnicRateLimitedError("60")

    with pytest.raises(PicnicRateLimitedError):
        await fill_cart(client, [CartLine("s1", "Milk", 1), CartLine("s2", "Oat", 1)])

    assert client.sent == [("s1", 1)]


async def test_a_product_named_twice_counts_once() -> None:
    client = FakeCartClient({})

    await fill_cart(client, [CartLine("s1", "Milk", 1), CartLine("s1", "s1", 3)])

    assert client.sent == [("s1", 3)]


def test_a_usual_product_survives_the_storage() -> None:
    item = UsualProduct("s1", "Milk", 2, False, refused=["s9"], swap=Swap("s2", "X", 1))
    item.substitutes.append(Substitute("s3", "Y"))
    item.variants.append(Variant("s4", "Z", "1 L", quantity=2))

    assert UsualProduct.from_dict(item.as_dict()) == item
    assert UsualProduct.from_dict({"product_id": "s1", "name": "Milk"}).swap is None
    # Kept before several could be taken: not taken.
    old = UsualProduct.from_dict(
        {
            "product_id": "s1",
            "name": "Milk",
            "variants": [{"product_id": "s4", "name": "Z"}],
        }
    )
    assert old.variants == [Variant("s4", "Z")]
    assert old.lines() == [CartLine("s1", "Milk", 1)]


def test_a_swap_goes_in_the_cart_under_the_name_at_home() -> None:
    item = UsualProduct("s1", "Milk", 2)
    assert item.lines() == [CartLine("s1", "Milk", 2)]

    item.swap = Swap("s2", "Cheap milk", 3)
    assert item.lines() == [CartLine("s2", "Milk", 3)]


def test_several_variants_go_in_the_cart_each_with_its_number() -> None:
    item = UsualProduct("s1", "Emmental", 0)
    item.variants = [Variant("s2", "Big", quantity=1), Variant("s3", "Small")]
    assert item.lines() == [CartLine("s2", "Emmental", 1)]
    assert item.total == 1

    item.quantity = 2
    item.variants[1].quantity = 3
    assert item.lines() == [
        CartLine("s1", "Emmental", 2),
        CartLine("s2", "Emmental", 1),
        CartLine("s3", "Emmental", 3),
    ]
    assert item.total == 6

    # A stand-in that is one of the variants: one line for both.
    item.swap = Swap("s2", "Big", 2)
    assert item.lines() == [
        CartLine("s2", "Emmental", 3),
        CartLine("s3", "Emmental", 3),
    ]
