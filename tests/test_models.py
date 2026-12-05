"""Reading Picnic's answers, whatever their shape."""

from __future__ import annotations

from dataclasses import asdict
from datetime import datetime, timedelta, timezone
import json

import pytest

from custom_components.picnic_ha.models import (
    Aisle,
    Cart,
    DeliverySlot,
    DeliverySummary,
    Place,
    Product,
    ProductSheet,
    SheetRow,
    SheetSection,
    aisles_from_page,
    ingredients_from_page,
    place_from_page,
    products_from_page,
    sheet_from_page,
)

from .conftest import cart_answer, framed_tile, search_answer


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
    # Put forward by Picnic, not chosen.
    assert (cart.slot_chosen, cart.chosen_slot) == (False, None)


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
    assert DeliverySummary.from_api("?") is None


def test_what_is_written_around_a_tile_belongs_to_it() -> None:
    page = {
        "children": [
            {"type": "RICH_TEXT", "markdown": "€9.99/kg"},
            framed_tile(
                "s1",
                "Café",
                342,
                "250 g",
                unit_price="€13.68/kg",
                promotion={"promotion_label": "-30%", "strikethrough_price": 489},
                family="7207",
            ),
            framed_tile("s2", "Œufs", 375, "10 œufs", unit_price="€0,38/unité"),
            framed_tile("s3", "Yaourts", 175, "4 x 125 g"),
        ]
    }

    coffee, eggs, yoghurt = products_from_page(page)

    assert (coffee.unit_price, coffee.unit) == (13.68, "kg")
    assert (coffee.promotion, coffee.old_price) == ("-30%", 489)
    assert coffee.families == ("7207",)
    assert (eggs.unit_price, eggs.unit, eggs.promotion) == (0.38, "unité", None)
    # Not written: worked out from the contents.
    assert (yoghurt.unit_price, yoghurt.unit) == (3.5, "kg")


@pytest.mark.parametrize(
    ("contents", "price", "expected"),
    [
        ("6 x 50 cl", 619, (2.06, "l")),
        ("1,25 L", 189, (1.51, "l")),
        ("1 Kg", 135, (1.35, "kg")),
        ("1 pièce 400-700 g/pc.", 439, (None, None)),
        ("0 g", 100, (None, None)),
    ],
)
def test_price_per_unit_from_the_contents(contents, price, expected) -> None:
    found = products_from_page(framed_tile("s1", "X", price, contents))[0]

    assert (found.unit_price, found.unit) == expected


def test_prices_that_drop_with_the_number() -> None:
    ranges = [{"price": 165, "from_quantity": 1}, {"price": 159, "from_quantity": 2}]
    found = products_from_page(
        framed_tile("s1", "Gnocchi", 165, "390 g", price_ranges=ranges)
    )[0]

    assert [found.price_of(number) for number in (1, 2, 3)] == [165, 318, 477]
    assert Product.from_dict(json.loads(json.dumps(asdict(found)))) == found
    assert Product("s1", None, None, None, None, None).price_of(2) is None


def test_aisles_in_the_order_of_the_app() -> None:
    def row(aisle_id: str, name: str) -> dict:
        return {
            "type": "PML",
            "id": f"core-list-item-category-{aisle_id}",
            "analytics": {
                "contexts": [{"data": {"type": "category_tree_item", "name": name}}]
            },
        }

    page = {"body": [row("580", "Fruits"), {"id": "x"}, row("581", "Crèmerie")]}

    assert aisles_from_page(page) == [Aisle("580", "Fruits"), Aisle("581", "Crèmerie")]
    assert aisles_from_page(None) == []


def test_where_a_product_stands() -> None:
    def page(target: str) -> dict:
        return {"body": {"id": "category-button", "onPress": {"target": target}}}

    link = "app.picnic://categories/581/l2/626"
    assert place_from_page(page(link + "/l3/826")) == Place("581", "626", "826")
    assert place_from_page(page(link)) == Place("581", "626", None)
    assert place_from_page(page("app.picnic://store")) is None


def test_a_gift_is_free_and_cannot_be_changed() -> None:
    answer = cart_answer()
    line = answer["items"][1]
    line["decorators"] = [
        {"type": "PROMO", "text": "Gratuit"},
        {"type": "PRICE", "display_price": 0},
    ]
    line["items"][0]["decorators"].append({"type": "IMMUTABLE"})

    milk, gift = Cart.from_api(answer).articles

    assert (milk.price, milk.promotion, milk.fixed) == (109, None, False)
    assert (gift.price, gift.promotion, gift.fixed) == (0, "Gratuit", True)
    assert gift.quantity == 3


def test_only_the_results_of_a_search_tell_the_stock() -> None:
    page = search_answer()
    page["body"]["state"] = {
        "sellingUnitIdsByFacetIds": {
            "availability.AVAILABLE": ["s1000003"],
            "availability.SHORT_TERM_UNAVAILABLE": ["s1000001", 4],
            "brand.Candia": ["s1000003"],
            "availability.BROKEN": None,
            "category_level_2.10": ["s1000003"],
            "category_level_3.101": ["s1000003"],
            "category_level_3.102": ["s1000003", "s1000001"],
        }
    }

    products = products_from_page(page)

    assert [one.available for one in products] == [False, True]
    assert [one.shelves for one in products] == [("102",), ("101", "102")]
    # A search is no section: what it shows is not "in my aisles".
    assert [one.families for one in products] == [(), ()]
    assert Product.from_dict(json.loads(json.dumps(asdict(products[1])))) == products[1]
    assert [one.available for one in products_from_page(search_answer())] == [
        None,
        None,
    ]


def test_a_new_product_wears_its_label() -> None:
    new = framed_tile("s1", "Nouveau riche", 100, "1 kg")
    new["pml"]["component"]["children"].append(
        {"type": "RICH_TEXT", "markdown": "#(#FFFFFF)Nouveau#(#FFFFFF)"}
    )
    # A name that starts with the word is not the label.
    old = framed_tile("s2", "Nouveau monde", 100, "1 kg")

    assert [one.is_new for one in products_from_page([new, old])] == [True, False]


def test_the_ingredients_of_a_product_page() -> None:
    def text(markdown: str) -> dict:
        return {"type": "RICH_TEXT", "markdown": markdown}

    page = {
        "body": [
            text("Pizza"),
            {"v1": "Ingrédients"},
            text("**Ingrédients**"),
            {"children": [text(" "), text("#(#333333)Farine, eau#(#333333)")]},
            text("**Conservation**"),
        ]
    }

    assert ingredients_from_page(page) == "Farine, eau"
    assert ingredients_from_page({"body": [text("Pizza")]}) == ""
    assert ingredients_from_page(None) == ""


def test_a_product_sheet() -> None:
    def text(markdown: str, kind: str = "HEADLINE2") -> dict:
        return {"type": "RICH_TEXT", "markdown": markdown, "textType": kind}

    def row(name: str, value: str, *, part: bool = False) -> dict:
        return {
            "type": "STACK",
            "distribution": "SPACE_BETWEEN",
            "children": [text(name, "BODY2" if part else "HEADLINE2"), text(value)],
        }

    def block(block_id: str, *children: dict) -> dict:
        return {"id": block_id, "pml": {"type": "STACK", "children": list(children)}}

    page = {
        "body": [
            block("product-details-page-root-main-container", text("Pizza")),
            *(
                {
                    "id": f"main-image_{index - 1}",
                    "analytics": {
                        "contexts": [
                            {
                                "data": {
                                    "type": "image_gallery",
                                    "image_id": image,
                                    "index": index,
                                }
                            },
                            {"data": {"selling_unit_id": "s1"}},
                        ]
                    },
                }
                for image, index in (("back", 2), ("front", 1))
            ),
            block(
                "product-page-highlights",
                {"type": "ICON"},
                text("Pâte **fine**"),
                text("#(#333333)Prête en **12 min**#(#333333)"),
            ),
            block("product-page-description", text("Une pâte fine.")),
            block(
                "product-page-allergies",
                text("Contient"),
                text("Gluten"),
                text("Lait"),
                text("Peut contenir"),
                text("Œuf, Moutarde"),
            ),
            block(
                "accordion-list",
                text("**Préparation**"),
                text("Four à 220 °C."),
                text("**Valeurs nutritionnelles**"),
                {"type": "STACK", "children": [text("Pour per 100 g")]},
                row("Énergie", "910 kJ /"),
                row("kcal", "217 kcal"),
                row("Glucides", "25g"),
                row("dont sucre", "3,5g", part=True),
                text("**Informations supplémentaires**"),
                text("**Pays d'origine**\nFrance"),
            ),
            block(
                "alternatives-container",
                text("Alternatives"),
                framed_tile("s2", "Pizza chorizo", 285, "400 g", unit_price="€7.13/kg"),
                framed_tile("s3", "Pizza thon", 279, "355 g"),
            ),
        ]
    }

    sheet = sheet_from_page(page)

    assert sheet.highlights == ("Pâte **fine**", "Prête en **12 min**")
    assert sheet.images == ("front", "back")
    assert sheet.description == "Une pâte fine."
    assert (sheet.contains, sheet.may_contain) == (
        ("Gluten", "Lait"),
        ("Œuf", "Moutarde"),
    )
    assert sheet.sections == (
        SheetSection("Préparation", ("Four à 220 °C.",)),
        SheetSection(
            "Valeurs nutritionnelles",
            ("Pour 100 g",),
            (
                SheetRow("Énergie", "910 kJ / 217 kcal"),
                SheetRow("Glucides", "25g"),
                SheetRow("dont sucre", "3,5g", part=True),
            ),
        ),
        SheetSection("Informations supplémentaires", ("**Pays d'origine**\nFrance",)),
    )
    assert [(found.id, found.unit_price) for found in sheet.alternatives] == [
        ("s2", 7.13),
        ("s3", 7.86),
    ]
    assert sheet_from_page(None) == ProductSheet()
    assert sheet_from_page(
        {"body": [block("product-page-allergies", text("Lait"))]}
    ) == (ProductSheet())
