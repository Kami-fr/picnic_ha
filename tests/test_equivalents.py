"""Finding a cheaper product that does the same job."""

from __future__ import annotations

from custom_components.picnic_ha.equivalents import best_equivalent, closest
from custom_components.picnic_ha.models import Product

from .conftest import product

COFFEE = product("s1", "Café moulu", 429, 17.16)


def best(
    usual: Product, *others: Product, quantity: int = 1, refused: tuple[str, ...] = ()
):
    return best_equivalent(usual, quantity, "f1", [usual, *others], refused)


def test_the_cheapest_per_kilo_and_what_it_saves() -> None:
    found = best(
        COFFEE,
        product("s2", "Arabica", 342, 13.68),
        product("s3", "Robusta", 400, 16.0),
    )

    assert found is not None
    assert (found.product.id, found.quantity) == ("s2", 1)
    assert (found.saving, found.percent) == (87, 20)


def test_a_big_lot_is_not_a_cheaper_pack() -> None:
    assert best(COFFEE, product("s2", "Lot of four", 1015, 10.15)) is None
    assert best(COFFEE, product("s2", "Sample", 50, 10.0)) is None


def test_one_kilo_replaces_two_half_kilos() -> None:
    pasta = product("s1", "Coquillettes", 75, 1.5)

    found = best(pasta, product("s2", "Coquillettes 1 kg", 135, 1.35), quantity=2)

    assert found is not None
    assert (found.quantity, found.saving, found.percent) == (1, 15, 10)


def test_no_money_is_promised_when_the_amounts_differ() -> None:
    cheese = product("s1", "Emmental", 179, 11.19)

    found = best(cheese, product("s2", "Emmental 200 g", 149, 7.45))

    assert found is not None
    assert (found.quantity, found.saving, found.percent) == (1, None, 33)


def test_never_less_than_usual() -> None:
    cheese = product("s1", "Emmental 200 g", 200, 10.0)

    found = best(cheese, product("s2", "Emmental 150 g", 120, 8.0), quantity=2)

    assert found is not None
    assert found.quantity == 3


def test_prices_that_drop_with_the_number_count() -> None:
    usual = product("s1", "Gnocchi", 165, 4.23, price_ranges=((2, 159),))

    found = best(usual, product("s2", "Other gnocchi", 150, 3.85), quantity=2)

    assert found is not None
    assert found.saving == 2 * 159 - 2 * 150


def test_who_is_left_out() -> None:
    assert best(COFFEE, product("s2", "Tea", 300, 12.0, family="f2")) is None
    assert best(COFFEE, product("s2", "Capsules", 300, 0.3, unit="unité")) is None
    assert best(COFFEE, product("s2", "Barely cheaper", 420, 16.8)) is None
    assert best(COFFEE, product("s2", "No price per kilo", 300, None)) is None
    assert best(COFFEE, product("s2", "Arabica", 342, 13.68), refused=("s2",)) is None


def test_a_refusal_lets_the_next_one_through() -> None:
    found = best(
        COFFEE,
        product("s2", "Arabica", 342, 13.68),
        product("s3", "Robusta", 400, 16.0),
        refused=("s2",),
    )

    assert found is not None
    assert found.product.id == "s3"


def test_organic_is_only_replaced_by_organic() -> None:
    milk = product("s1", "Pâturages bio lait", 705, 1.18, unit="l")
    plain = product("s2", "Lait", 615, 1.03, unit="l")
    organic = product("s3", "Lait Bio", 650, 1.08, unit="l")

    assert best(milk, plain) is None
    assert best(milk, plain, organic).product.id == "s3"
    assert best(organic, plain) is None
    assert best(product("s4", "Lait", 705, 1.18, unit="l"), organic).product.id == "s3"


def test_a_product_nothing_is_known_about() -> None:
    blank = Product("s1", None, None, None, None, None)

    assert best(blank, COFFEE) is None
    assert best_equivalent(COFFEE, 1, None, [COFFEE]) is None


def test_out_of_stock_is_not_proposed() -> None:
    assert best(COFFEE, product("s2", "Arabica", 342, 13.68, available=False)) is None


def test_the_most_alike_first() -> None:
    same_size = product("s2", "Robusta", 500, 20.0)
    cheaper = product("s3", "Arabica", 342, 13.68)
    big = product("s4", "Grand café", 1000, 10.0)
    unknown = product("s5", "Dosettes", 300, None)
    elsewhere = product("s6", "Thé", 300, 12.0, family="f2")

    found = closest(COFFEE, "f1", [unknown, big, same_size, COFFEE, elsewhere, cheaper])

    assert [one.id for one in found] == ["s3", "s2", "s4", "s5"]
    assert closest(COFFEE, None, [cheaper]) == []


def test_organic_comes_first_for_whoever_buys_organic() -> None:
    usual = product("s1", "Café bio", 429, 17.16)
    plain = product("s2", "Arabica", 429, 17.16)
    organic = product("s3", "Grand café bio", 900, 9.0)

    assert [one.id for one in closest(usual, "f1", [plain, organic])] == ["s3", "s2"]
