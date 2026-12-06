"""The panel's commands, through Home Assistant's own connection."""

from __future__ import annotations

import asyncio
from collections.abc import AsyncIterator
from dataclasses import replace
from datetime import datetime, timedelta
import json
import logging
from pathlib import Path
from types import SimpleNamespace
from typing import Any

from homeassistant.components.websocket_api import DOMAIN as WEBSOCKET_DOMAIN
from homeassistant.components.websocket_api.connection import ActiveConnection
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant
import pytest

from custom_components.picnic_ha.api import PicnicAuthError, PicnicRateLimitedError
from custom_components.picnic_ha.hiding import Hiding
from custom_components.picnic_ha.models import (
    Aisle,
    Cart,
    Place,
    ProductSheet,
    SheetRow,
    SheetSection,
)
from custom_components.picnic_ha.usual import CartLine, UsualProduct
from custom_components.picnic_ha.websocket import async_setup_websocket

from .conftest import (
    article,
    cart_answer,
    delivery_answer,
    delivery_detail,
    make_account,
    make_entry,
    product,
)


class Panel:
    """A panel talking to Home Assistant."""

    def __init__(self, hass: HomeAssistant, entries: list[Any]) -> None:
        """Open the connection."""

        self.hass = hass
        self.entries = entries
        self.messages: list[dict[str, Any]] = []
        self._id = 0
        self._connection = ActiveConnection(
            logging.getLogger(__name__),
            hass,
            self._receive,
            SimpleNamespace(id="user", name="Panel", is_admin=False),
            SimpleNamespace(id="token"),
            None,
        )

    def _receive(self, message: Any) -> None:
        if isinstance(message, bytes):
            message = json.loads(message)
        # What cannot be sent as JSON never reaches a browser.
        self.messages.append(json.loads(json.dumps(message)))

    @property
    def account(self) -> Any:
        return self.entries[0].runtime_data

    async def send(self, kind: str, **fields: Any) -> dict[str, Any]:
        """Send a command and return its answer."""

        self._id += 1
        self._connection.async_handle(
            {"id": self._id, "type": f"picnic_ha/{kind}", **fields}
        )
        # Home Assistant answers from a background task, which nothing waits for.
        async with asyncio.timeout(5):
            while True:
                for message in self.messages:
                    if message["id"] == self._id and message["type"] == "result":
                        return message
                await asyncio.sleep(0.005)

    def states(self) -> list[dict[str, Any]]:
        return [found["event"] for found in self.messages if found["type"] == "event"]


@pytest.fixture
async def panel(tmp_path: Path) -> AsyncIterator[Panel]:
    """Return a panel on an account with coffee on its list."""

    hass = HomeAssistant(str(tmp_path))
    entry = make_entry()
    entries = [entry]
    hass.config_entries = SimpleNamespace(  # type: ignore[assignment]
        async_entries=lambda *_: entries
    )
    account = make_account(
        hass,
        entry,
        UsualProduct("s1", "Café", 1, aisle_id="2", section_id="20", family_id="f1"),
    )
    account.client.sections = {
        "20": [
            product("s1", "Café moulu", 429, 17.16),
            product("s2", "Arabica", 342, 13.68, promotion="-30%", old_price=489),
        ]
    }
    async_setup_websocket(hass)
    assert WEBSOCKET_DOMAIN in hass.data
    yield Panel(hass, entries)
    await hass.async_stop(force=True)


async def test_the_list_arrives_then_follows_every_change(panel: Panel) -> None:
    assert (await panel.send("subscribe"))["success"]
    assert len(panel.states()) == 1
    assert panel.states()[0]["items"][0]["equivalent"] is None

    assert (await panel.send("refresh"))["success"]

    state = panel.states()[-1]
    assert state["refreshing"] is False
    assert state["refreshed_at"] is not None
    assert state["aisles"][1] == {"id": "2", "name": "Crèmerie"}
    item = state["items"][0]
    assert (item["name"], item["product"]["price"]) == ("Café", 429)
    assert item["equivalent"]["saving"] == 87
    assert item["equivalent"]["product"]["old_price"] == 489


async def test_changing_the_list(panel: Panel) -> None:
    await panel.send("subscribe")
    await panel.send("refresh")

    await panel.send("list/update", product_id="s1", quantity=2, selected=False)
    item = panel.states()[-1]["items"][0]
    assert (item["quantity"], item["selected"]) == (2, False)

    await panel.send(
        "equivalent/choose", product_id="s1", equivalent_id="s2", choice="once"
    )
    item = panel.states()[-1]["items"][0]
    assert item["swap"]["product"]["id"] == "s2"
    assert item["swap"]["quantity"] == 2
    assert item["selected"] is True

    await panel.send("equivalent/undo", product_id="s1")
    assert panel.states()[-1]["items"][0]["swap"] is None

    await panel.send("list/remove", product_id="s1")
    assert panel.states()[-1]["items"] == []


async def test_search_then_add(panel: Panel) -> None:
    panel.account.client.products = [product("s7", "Lait", 109, 1.09, unit="l")]
    await panel.send("subscribe")

    found = (await panel.send("search", term=" lait "))["result"]
    assert panel.account.client.terms == ["lait"]
    assert (found[0]["id"], found[0]["unit_price"]) == ("s7", 1.09)

    assert (await panel.send("list/add", product_id="s7"))["success"]
    assert [item["name"] for item in panel.states()[-1]["items"]] == ["Café", "Lait"]


async def test_fill_says_what_happened(panel: Panel) -> None:
    panel.account.items.append(UsualProduct("s3", "Thé", 2))
    panel.account.client.cart = {"s3": 2}

    result = (await panel.send("cart/fill"))["result"]

    assert result == {
        "added": [{"id": "s1", "name": "Café", "quantity": 1}],
        "already_in_cart": [{"id": "s3", "name": "Thé", "quantity": 2}],
        "not_added": [],
        "out_of_stock": [],
    }


async def test_the_cart_and_its_slots(panel: Panel) -> None:
    async def get_cart() -> Cart:
        return Cart.from_api(cart_answer())

    panel.account.client.get_cart = get_cart
    await panel.send("subscribe")
    assert panel.states()[-1]["cart"] is None

    await panel.send("cart")

    cart = panel.states()[-1]["cart"]
    assert (cart["total_count"], cart["total_price"]) == (3, 443)
    assert [article["quantity"] for article in cart["articles"]] == [2, 3]
    # The price per kilo of what has been read, nothing for the rest.
    assert [article["unit_price"] for article in cart["articles"]] == [None, None]
    assert (cart["selected_slot_id"], cart["slot_chosen"]) == ("slot-b", False)
    panel.account._products["s1000001"] = product("s1000001", "Lait", 109, 1.09)
    await panel.send("cart")
    assert panel.states()[-1]["cart"]["articles"][0]["unit_price"] == 1.09
    assert cart["slots"][0] == {
        "id": "slot-a",
        "start": "2026-12-04T19:50:00+01:00",
        "end": "2026-12-04T21:40:00+01:00",
        "cut_off": "2026-12-03T23:00:00+01:00",
        "available": True,
        "minimum": 5000,
    }


async def test_cart_changes_and_slot(panel: Panel) -> None:
    await panel.send("cart/change", product_id="s1", change=2)
    await panel.send("cart/change", product_id="s1", change=-1)
    await panel.send("slot", slot_id="slot-a")

    assert panel.account.client.sent == [("s1", 2), ("s1", -1)]
    assert panel.account.client.slot == "slot-a"


async def test_promotions(panel: Panel) -> None:
    panel.account.client.promotions = [
        product("s8", "Fusilli", 185, 3.7, promotion="2e moitié prix")
    ]
    await panel.send("refresh")

    found = (await panel.send("promotions"))["result"]

    assert [(one["id"], one["promotion"]) for one in found] == [
        ("s8", "2e moitié prix")
    ]


@pytest.mark.parametrize(
    ("error", "code", "reauths"),
    [
        (PicnicAuthError("Expired"), "auth_failed", 1),
        (PicnicRateLimitedError("60"), "rate_limited", 0),
    ],
)
async def test_errors_have_a_name(
    panel: Panel, error: Exception, code: str, reauths: int
) -> None:
    panel.account.client.error = error

    answer = await panel.send("cart")

    assert answer["error"]["code"] == code
    assert panel.entries[0].reauths == reauths


async def test_unknown_product_and_missing_account(panel: Panel) -> None:
    answer = await panel.send("list/remove", product_id="s404")
    assert answer["error"]["code"] == "unknown_product"

    panel.entries[0].state = ConfigEntryState.SETUP_RETRY
    for kind in ("cart", "subscribe"):
        assert (await panel.send(kind))["error"]["code"] == "not_loaded"


@pytest.mark.parametrize(
    ("kind", "fields"),
    [
        ("search", {"term": "  "}),
        ("list/update", {"product_id": "s1", "quantity": -1}),
        ("list/update", {"product_id": "s1", "variants": {"s5": -1}}),
        ("cart/change", {"product_id": "s1", "change": 0}),
        (
            "equivalent/choose",
            {"product_id": "s1", "equivalent_id": "s2", "choice": "maybe"},
        ),
    ],
)
async def test_bad_input_goes_nowhere(
    panel: Panel, kind: str, fields: dict[str, Any]
) -> None:
    assert (await panel.send(kind, **fields))["error"]["code"] == "invalid_format"
    assert panel.account.client.terms == []
    assert panel.account.client.sent == []


async def test_substitutes(panel: Panel) -> None:
    panel.account.client.stock = {"s1": False}
    await panel.send("subscribe")
    await panel.send("refresh")

    item = panel.states()[-1]["items"][0]
    assert item["out_of_stock"] is True
    assert (item["proposal"]["product"]["id"], item["proposal"]["chosen"]) == (
        "s2",
        False,
    )
    found = (await panel.send("substitute/candidates", product_id="s1"))["result"]
    assert [one["id"] for one in found] == ["s2"]

    pair = {"product_id": "s1", "other_id": "s2"}
    assert (await panel.send("substitute/add", **pair))["success"]
    item = panel.states()[-1]["items"][0]
    assert [one["id"] for one in item["substitutes"]] == ["s2"]
    assert item["proposal"]["chosen"] is True

    assert (await panel.send("substitute/take", **pair))["success"]
    item = panel.states()[-1]["items"][0]
    assert (item["swap"]["product"]["id"], item["swap"]["for_stock"]) == ("s2", True)
    assert (item["out_of_stock"], item["proposal"]) == (False, None)

    assert (await panel.send("substitute/remove", **pair))["success"]
    assert panel.states()[-1]["items"][0]["substitutes"] == []


async def test_new_products(panel: Panel) -> None:
    client = panel.account.client
    client.sections["20"].append(product("s4", "Nouveau café", 500, 20.0, is_new=True))
    client.promotions = [
        replace(product("s8", "Fusilli", 185, 3.7, is_new=True), families=()),
        product("s9", "Penne", 185, 3.7),
        replace(
            product("s11", "Kiwi jaune", 559, 5.59), promotion="-20 %", families=()
        ),
    ]
    # The page of new products: in its order, with what the promotions say.
    client.new = [
        replace(product("s12", "Clémentines", 565, 5.65, is_new=True), families=()),
        replace(product("s11", "Kiwi jaune", 559, 5.59, is_new=True), families=()),
        product("s4", "Nouveau café", 500, 20.0, is_new=True),
    ]
    await panel.send("refresh")

    found = (await panel.send("new"))["result"]

    assert [one["id"] for one in found["sections"]] == ["s4"]
    assert [one["id"] for one in found["others"]] == ["s12", "s11", "s8"]
    assert [one["promotion"] for one in found["others"]] == [None, "-20 %", None]
    assert all(one["new"] for one in found["others"])

    # Kept until the next reading.
    panel.account._products.clear()
    await panel.account.async_load()
    assert [one.id for one in panel.account.new_products[1]] == ["s12", "s11", "s8"]


async def test_an_unloaded_account_says_it_is_over(panel: Panel) -> None:
    await panel.send("subscribe")

    await panel.account.async_unload()

    assert panel.states()[-1] is None


async def test_vegetarian_mode(panel: Panel) -> None:
    panel.account.client.products = [
        product("s10", "Pizza royale", 300, 7.5),
        product("s11", "Jambon", 200, 10.0),
    ]
    panel.account.client.ingredients = {"s10": "Pâte, jambon de porc"}
    await panel.send("subscribe")
    assert (panel.states()[0]["vegetarian"], panel.states()[0]["found"]) == (False, {})

    assert (await panel.send("vegetarian", vegetarian=True))["success"]
    assert panel.states()[-1]["vegetarian"] is True
    found = (await panel.send("search", term="pizza"))["result"]
    assert [one["not_vegetarian"] for one in found] == [None, "meat"]
    for task in panel.entries[0].tasks:
        await task

    # The search is on the screen already: the state says what it missed.
    assert panel.states()[-1]["found"] == {"s10": "meat"}


async def test_hidden_aisles_sections_and_words(panel: Panel) -> None:
    account = panel.account
    client = account.client
    account.aisles = [Aisle("590", "Vins, bières & apéritif")]
    client.aisle_sections = {"590": [Aisle("6000", "Bières"), Aisle("6001", "Vins")]}
    client.products = [
        product("s10", "Tic tac menthe", 219, 40.0, family="900"),
        product("s11", "Bière blonde", 839, 1.86, family="700"),
        product("s12", "Bière ambrée", 899, 2.0, family="700"),
        product("s13", "Pommes", 299, 2.99, family="800"),
        product("s1", "Café moulu", 429, 17.16, family="700"),
    ]
    client.places = {
        "s11": Place("590", "6000", "700"),
        "s13": Place("580", "5800", "800"),
    }
    await panel.send("subscribe")
    assert panel.states()[0]["hiding"] == {"aisles": [], "sections": [], "words": []}

    # The sections of an aisle: read once.
    found = (await panel.send("sections", aisle_id="590"))["result"]
    assert found == [{"id": "6000", "name": "Bières"}, {"id": "6001", "name": "Vins"}]
    await panel.send("sections", aisle_id="590")
    assert client.pages.count("sections 590") == 1

    hiding = {"aisles": ["590"], "sections": [], "words": ["Tic Tac"]}
    assert (await panel.send("hiding", **hiding))["success"]
    assert panel.states()[-1]["hiding"] == hiding

    found = (await panel.send("search", term="b"))["result"]
    assert [one["place"] for one in found] == [None] * 5
    for task in panel.entries[0].tasks:
        await task

    # A page tells the place of its family; nothing is read for the list.
    assert [page for page in client.pages if page.startswith("place")] == [
        "place s10",
        "place s11",
        "place s13",
    ]
    assert panel.states()[-1]["places"] == {"s11": ["590", "6000"]}
    found = (await panel.send("search", term="b"))["result"]
    assert [one["place"] for one in found][1:4] == [
        ["590", "6000"],
        ["590", "6000"],
        ["580", "5800"],
    ]
    reasons = [account.hidden_by(product) for product in client.products]
    assert reasons == ["Tic Tac", *["Vins, bières & apéritif"] * 2, None, None]
    assert not account._may_be_proposed(client.products[2])

    # Kept for the next start.
    await account.async_unload()
    account.hiding = Hiding()
    account._places.clear()
    await account.async_load()
    assert account.hiding == Hiding.from_dict(hiding)
    assert account.place_of(client.products[3]) == ("580", "5800")


async def test_variants_of_a_usual_product(panel: Panel) -> None:
    account = panel.account
    account.client.sections["20"].append(
        replace(product("s5", "Café moulu", 799, 15.98), unit_quantity="500 g")
    )
    await panel.send("subscribe")
    await panel.send("refresh")

    # Another size Picnic sells under the same name.
    item = panel.states()[-1]["items"][0]
    assert ([one["id"] for one in item["formats"]], item["variants"]) == (["s5"], [])

    assert (await panel.send("variant/add", product_id="s1", other_id="s5"))["success"]
    item = panel.states()[-1]["items"][0]
    assert [one["id"] for one in item["variants"]] == ["s5"]
    assert item["formats"] == []

    assert item["variants"][0]["quantity"] == 0

    # Two of the variant along with the product, then the variant alone.
    assert (await panel.send("list/update", product_id="s1", variants={"s5": 2}))[
        "success"
    ]
    await panel.send("list/update", product_id="s1", quantity=0)
    item = panel.states()[-1]["items"][0]
    assert (item["product_id"], item["quantity"], item["selected"]) == ("s1", 0, True)
    assert item["variants"][0]["quantity"] == 2
    usual = account.items[0]
    assert UsualProduct.from_dict(usual.as_dict()) == usual
    assert account.ticked() == [CartLine("s5", "Café", 2)]

    # The last one taken off unticks the item, its numbers kept.
    await panel.send("list/update", product_id="s1", variants={"s5": 0})
    item = panel.states()[-1]["items"][0]
    assert (item["selected"], item["variants"][0]["quantity"]) == (False, 2)
    await panel.send("list/update", product_id="s1", selected=True, quantity=1)
    assert account.ticked() == [CartLine("s1", "Café", 1), CartLine("s5", "Café", 2)]

    # Out of stock: a variant before a substitute, for the item's own product.
    await panel.send("substitute/add", product_id="s1", other_id="s2")
    account._products["s1"] = replace(account._products["s1"], available=False)
    account._products["s5"] = replace(account._products["s5"], available=True)
    account._list_changed()
    item = panel.states()[-1]["items"][0]
    assert item["out_of_stock"]
    assert (item["proposal"]["product"]["id"], item["proposal"]["chosen"]) == (
        "s5",
        True,
    )
    # Only the variants are taken: nothing to replace.
    await panel.send("list/update", product_id="s1", quantity=0)
    item = panel.states()[-1]["items"][0]
    assert (item["out_of_stock"], item["proposal"]) == (False, None)

    # Taken off the variants, its number goes back to the product.
    await panel.send("variant/remove", product_id="s1", other_id="s5")
    item = panel.states()[-1]["items"][0]
    assert (item["variants"], item["quantity"]) == ([], 2)
    failed = await panel.send("list/update", product_id="s1", variants={"s5": 1})
    assert failed["error"]["code"] == "unknown_product"


async def test_no_switch_in_a_shop_that_is_not_french(
    panel: Panel, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(panel.account.client, "_country", "nl")

    await panel.send("subscribe")

    assert panel.states()[0]["vegetarian"] is None


async def test_orders_and_last_purchases(
    panel: Panel, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(
        "custom_components.picnic_ha.deliveries.dt_util.utcnow",
        lambda: datetime.fromisoformat("2026-12-05T12:00:00+01:00"),
    )
    client = panel.account.client
    client.deliveries = [
        delivery_answer("d2", "CURRENT", 10, arrival=("20:10", "20:30")),
        delivery_answer("d1", "COMPLETED", 3, delivered=("20:01", "20:05")),
    ]
    client.details = {"d1": delivery_detail([article("s1", "Café moulu", 429, 1)])}
    await panel.send("subscribe")
    assert panel.states()[-1]["orders"] == []
    assert panel.states()[-1]["items"][0]["last_purchase"] is None

    await panel.account.deliveries.async_read()

    state = panel.states()[-1]
    assert state["orders"] == [
        {
            "id": "d2",
            "start": "2026-12-10T19:50:00+01:00",
            "end": "2026-12-10T21:40:00+01:00",
            "arrival_start": "2026-12-10T20:10:00+01:00",
            "arrival_end": "2026-12-10T20:30:00+01:00",
            "on_the_way": False,
        }
    ]
    assert state["items"][0]["last_purchase"] == "2026-12-03T20:01:00+01:00"


async def test_a_product_sheet(panel: Panel, monkeypatch: pytest.MonkeyPatch) -> None:
    now = datetime.fromisoformat("2026-12-05T12:00:00+01:00")
    monkeypatch.setattr(
        "custom_components.picnic_ha.account.dt_util.utcnow", lambda: now
    )
    client = panel.account.client
    others = [product(f"s{n}", f"Pizza {n}", 300 + n, 7.5) for n in range(10, 15)]
    client.sheets["s9"] = ProductSheet(
        highlights=("Pâte **fine**",),
        contains=("Gluten",),
        sections=(
            SheetSection(
                "Valeurs nutritionnelles",
                ("Pour 100 g",),
                (
                    SheetRow("Glucides", "25g"),
                    SheetRow("dont sucre", "3,5g", part=True),
                ),
            ),
        ),
        alternatives=tuple(others),
        images=("front", "back"),
    )
    client.ingredients["s9"] = "Farine, jambon"
    client.places["s9"] = Place("578", "5780", "57800")
    await panel.send("subscribe")

    sheet = (await panel.send("product", product_id="s9"))["result"]

    assert sheet["place"] == {"aisle_id": "578", "section_id": "5780"}
    assert [url.rsplit("/", 2)[1:] for url in sheet["images"]] == [
        ["front", "large.png"],
        ["back", "large.png"],
    ]

    assert sheet["highlights"] == ["Pâte **fine**"]
    assert (sheet["contains"], sheet["may_contain"]) == (["Gluten"], [])
    assert sheet["sections"] == [
        {
            "title": "Valeurs nutritionnelles",
            "paragraphs": ["Pour 100 g"],
            "rows": [
                {"name": "Glucides", "value": "25g", "part": False},
                {"name": "dont sucre", "value": "3,5g", "part": True},
            ],
        }
    ]
    # Picnic's first three, ready for the star and the plus.
    assert [found["id"] for found in sheet["alternatives"]] == ["s10", "s11", "s12"]
    assert (await panel.send("list/add", product_id="s11"))["success"]

    # Opened again soon: not asked again; later: asked again.
    await panel.send("product", product_id="s9")
    assert client.pages.count("place s9") == 1
    now += timedelta(minutes=11)
    await panel.send("product", product_id="s9")
    assert client.pages.count("place s9") == 2
