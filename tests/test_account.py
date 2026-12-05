"""The list, the daily prices and the swaps of one account."""

from __future__ import annotations

from collections.abc import AsyncIterator
from dataclasses import replace
from datetime import timedelta
from pathlib import Path
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util
import pytest

from custom_components.picnic_ha.account import (
    ALWAYS,
    NEVER,
    ONCE,
    Account,
    UnknownProductError,
)
from custom_components.picnic_ha.api import (
    PicnicAuthError,
    PicnicConnectionError,
    PicnicRateLimitedError,
    PicnicResponseError,
)
from custom_components.picnic_ha.models import Place
from custom_components.picnic_ha.usual import CartLine, Substitute, UsualProduct

from .conftest import make_account, make_entry, product

COFFEE = product("s1", "Café moulu", 429, 17.16)
ARABICA = product("s2", "Arabica", 342, 13.68)
ROBUSTA = product("s3", "Robusta", 400, 16.0)


@pytest.fixture
async def hass(tmp_path: Path) -> AsyncIterator[HomeAssistant]:
    hass = HomeAssistant(str(tmp_path))
    yield hass
    await hass.async_stop(force=True)


@pytest.fixture
def entry() -> Any:
    return make_entry()


@pytest.fixture
def account(hass: HomeAssistant, entry: Any) -> Account:
    """Return an account with coffee on its list, and two cheaper ones."""

    account = make_account(
        hass,
        entry,
        UsualProduct("s1", "Café", 1, aisle_id="2", section_id="20", family_id="f1"),
    )
    account.client.sections = {"20": [COFFEE, ARABICA, ROBUSTA]}
    return account


async def settle(entry: Any) -> None:
    for task in entry.tasks:
        await task


async def test_refresh_reads_each_section_once(account: Account) -> None:
    account.items.append(UsualProduct("s3", "Robusta", section_id="20", family_id="f1"))
    account.items.append(UsualProduct("s5", "Banane"))
    account.client.places = {"s5": Place("1", "10", "f5")}

    await account.async_refresh()

    assert account.client.pages == [
        "aisles",
        "promotions",
        "new",
        "place s5",
        "section 20",
        "section 10",
    ]
    assert account.items[2].aisle_id == "1"
    assert account.equivalent(account.items[0]).product.id == "s2"
    assert account.refreshed_at is not None


async def test_promotions_come_first_and_stay_on_the_listed_product(
    account: Account,
) -> None:
    on_sale = replace(ARABICA, promotion="30% réduction", old_price=489, families=())
    account.client.promotions = [on_sale]

    await account.async_refresh()

    assert [found.id for found in account.promotions] == ["s2"]
    # The section page gave the family, the promotions page the promotion.
    known = account.product("s2")
    assert (known.promotion, known.old_price) == ("30% réduction", 489)
    assert known.families == ("f1",)


async def test_a_failed_refresh_keeps_yesterday(account: Account) -> None:
    await account.async_refresh()
    before = account.refreshed_at
    account.client.error = PicnicRateLimitedError("60")

    with pytest.raises(PicnicRateLimitedError):
        await account.async_refresh()

    assert account.product("s1") == replace(COFFEE, available=True)
    assert account.refreshed_at == before
    assert account.refreshing is False


async def test_a_product_its_section_left_out_keeps_its_last_price(
    account: Account,
) -> None:
    await account.async_refresh()
    account.client.sections = {"20": [ARABICA]}

    await account.async_refresh()

    assert account.product("s1") == COFFEE


async def test_start_reads_the_prices_once_a_day(account: Account, entry: Any) -> None:
    stop = account.async_start()
    await settle(entry)
    assert account.client.pages.count("promotions") == 1
    stop()

    # Restarting an hour later asks Picnic nothing.
    stop = account.async_start()
    await settle(entry)
    assert account.client.pages.count("promotions") == 1
    stop()

    account._attempted_at = dt_util.utcnow() - timedelta(hours=25)
    stop = account.async_start()
    await settle(entry)
    assert account.client.pages.count("promotions") == 2
    stop()


async def test_a_failure_is_not_tried_again_the_same_day(
    account: Account, entry: Any, monkeypatch: pytest.MonkeyPatch
) -> None:
    async def busy() -> None:
        account.client.pages.append("promotions")
        raise PicnicRateLimitedError("60")

    monkeypatch.setattr(account.client, "get_promotions", busy)

    for _ in range(2):
        stop = account.async_start()
        await settle(entry)
        stop()

    assert account.client.pages == ["aisles", "promotions"]
    # The cart is another matter: it is read every time.
    assert account.cart is not None


async def test_an_expired_session_asks_to_sign_in_again(
    account: Account, entry: Any
) -> None:
    account.client.error = PicnicAuthError("Expired")

    stop = account.async_start()
    await settle(entry)
    stop()

    assert entry.reauths == 1


async def test_everything_survives_a_restart(
    hass: HomeAssistant, account: Account, entry: Any
) -> None:
    account.client.promotions = [replace(ROBUSTA, promotion="2+1 offert")]
    await account.async_refresh()
    account.async_choose("s1", "s2", ONCE)
    await account.async_unload()

    again = Account(hass, entry, account.client)
    await again.async_load()

    assert again.items == account.items
    assert again.aisles == account.aisles
    assert again.promotions == account.promotions
    assert again.refreshed_at == account.refreshed_at


async def test_add_finds_the_aisle_and_the_neighbours(
    account: Account, entry: Any
) -> None:
    account.client.products = [product("s5", "Lait", 109, 1.09, family="f5")]
    account.client.places = {"s5": Place("1", "10", "f5")}
    await account.async_search("lait")

    item = account.async_add("s5", 2)
    assert (item.name, item.quantity, item.selected) == ("Lait", 2, True)
    await settle(entry)

    assert (item.aisle_id, item.section_id, item.family_id) == ("1", "10", "f5")
    assert account.client.pages == ["aisles", "place s5", "section 10"]
    # A second time changes nothing.
    assert account.async_add("s5") is item
    assert len(account.items) == 2


async def test_add_refuses_what_no_page_has_shown(account: Account) -> None:
    with pytest.raises(UnknownProductError):
        account.async_add("s404")


async def test_update_and_remove(account: Account) -> None:
    heard = []
    stop = account.async_listen(lambda: heard.append(1))

    account.async_update("s1", name="Expresso", quantity=3)
    account.async_update("s1", selected=False)

    item = account.item("s1")
    assert (item.name, item.quantity, item.selected) == ("Expresso", 3, False)
    assert account.ticked() == []
    assert len(heard) == 2

    stop()
    account.async_remove_item("s1")
    assert account.items == []
    assert len(heard) == 2
    with pytest.raises(UnknownProductError):
        account.async_remove_item("s1")


async def test_this_time_then_the_usual_one_is_back(account: Account) -> None:
    await account.async_refresh()

    account.async_choose("s1", "s2", ONCE)
    assert account.ticked() == [CartLine("s2", "Café", 1)]
    # Nothing to propose on top of a swap.
    assert account.equivalent(account.items[0]) is None
    # Reading a cart that never held it does not end it.
    await account.async_read_cart()
    assert account.items[0].swap is not None

    await account.async_fill(account.ticked())
    assert account.client.cart == {"s2": 1}
    assert account.items[0].swap.in_cart

    # The order is placed: the cart is empty.
    account.client.cart.clear()
    await account.async_read_cart()
    assert account.ticked() == [CartLine("s1", "Café", 1)]


async def test_the_number_changed_during_a_swap_is_the_swaps(account: Account) -> None:
    await account.async_refresh()
    account.async_choose("s1", "s2", ONCE)

    account.async_update("s1", quantity=4)
    assert account.ticked() == [CartLine("s2", "Café", 4)]

    account.async_undo("s1")
    assert account.ticked() == [CartLine("s1", "Café", 1)]


async def test_a_swap_ends_with_its_promotion(account: Account) -> None:
    await account.async_refresh()
    account.async_choose("s1", "s2", ONCE)

    account.client.sections["20"] = [COFFEE, replace(ARABICA, unit_price=19.56)]
    await account.async_refresh()

    assert account.items[0].swap is None


async def test_for_good(account: Account) -> None:
    await account.async_refresh()

    account.async_choose("s1", "s2", ALWAYS)

    item = account.items[0]
    assert (item.product_id, item.name, item.product_name) == ("s2", "Café", "Arabica")
    assert item.family_id == "f1"


async def test_for_good_when_it_is_already_listed(account: Account) -> None:
    await account.async_refresh()
    account.items.append(UsualProduct("s2", "Arabica", section_id="20", family_id="f1"))

    account.async_choose("s1", "s2", ALWAYS)

    assert [item.product_id for item in account.items] == ["s2"]


async def test_never_again(account: Account) -> None:
    await account.async_refresh()

    account.async_choose("s1", "s2", NEVER)
    assert account.equivalent(account.items[0]).product.id == "s3"

    account.async_choose("s1", "s3", NEVER)
    assert account.equivalent(account.items[0]) is None


async def test_choosing_an_unknown_equivalent(account: Account) -> None:
    await account.async_refresh()

    with pytest.raises(UnknownProductError):
        account.async_choose("s1", "s404", ONCE)


async def test_cart_changes_and_slot(account: Account) -> None:
    await account.async_change_cart("s9", 2)
    await account.async_change_cart("s9", -1)
    await account.async_set_slot("slot-a")

    assert account.client.sent == [("s9", 2), ("s9", -1)]
    assert account.client.slot == "slot-a"
    assert account.cart.quantity_of("s9") == 1


# Out of stock


async def test_the_stock_is_asked_once_a_product(account: Account) -> None:
    await account.async_refresh()

    assert account.client.terms == ["Café moulu"]
    assert account.product("s1").available is True
    assert account.product("s2").available is None
    assert account.is_out_of_stock(account.items[0]) is False
    assert account.proposal(account.items[0]) is None


async def test_the_first_substitute_in_stock_is_proposed(account: Account) -> None:
    item = account.items[0]
    item.substitutes = [Substitute("s3", "Robusta"), Substitute("s2", "Arabica")]
    account.client.stock = {"s1": False, "s3": False}

    await account.async_refresh()

    assert account.client.terms == ["Café moulu", "Robusta", "Arabica"]
    proposal = account.proposal(item)
    assert (proposal.product.id, proposal.chosen) == ("s2", True)
    # Nothing is cheaper than a product that cannot be bought.
    assert account.equivalent(item) is None


async def test_without_a_substitute_the_closest_is_proposed(account: Account) -> None:
    item = account.items[0]
    item.refused = ["s2"]
    account.client.stock = {"s1": False}

    await account.async_refresh()

    proposal = account.proposal(item)
    assert (proposal.product.id, proposal.chosen) == ("s3", False)
    assert account.client.terms == ["Café moulu", "Robusta"]


async def test_nothing_in_stock_nothing_proposed(account: Account) -> None:
    account.client.stock = {"s1": False, "s2": False, "s3": False}

    await account.async_refresh()

    assert account.proposal(account.items[0]) is None


async def test_out_of_stock_stays_out_of_the_cart(account: Account) -> None:
    account.client.stock = {"s1": False}
    await account.async_refresh()

    result = await account.async_fill(account.ticked())
    assert result.out_of_stock == [CartLine("s1", "Café", 1)]
    assert account.client.sent == []

    # Back since this morning: it is asked again before giving up.
    account.client.stock = {}
    result = await account.async_fill(account.ticked())
    assert (result.out_of_stock, account.client.cart) == ([], {"s1": 1})


async def test_a_substitute_lasts_until_the_usual_one_is_back(
    account: Account, entry: Any
) -> None:
    account.client.stock = {"s1": False}
    await account.async_refresh()

    account.async_take_substitute("s1", "s3")
    await settle(entry)
    assert account.ticked() == [CartLine("s3", "Café", 1)]

    # Dearer than the usual one, and still there the next day.
    account.client.sections["20"] = [COFFEE, replace(ROBUSTA, unit_price=20.0)]
    await account.async_refresh()
    assert account.ticked() == [CartLine("s3", "Café", 1)]

    account.client.stock = {}
    await account.async_refresh()
    assert account.ticked() == [CartLine("s1", "Café", 1)]


async def test_a_substitute_that_runs_out_gives_way(
    account: Account, entry: Any
) -> None:
    account.client.stock = {"s1": False, "s3": False}
    await account.async_refresh()

    # Its stock was not known when it was taken.
    account._products["s3"] = replace(ROBUSTA, available=None)
    account.async_take_substitute("s1", "s3")
    await settle(entry)

    assert account.items[0].swap is None
    assert account.proposal(account.items[0]).product.id == "s2"


async def test_substitutes_are_added_once_and_removed(account: Account) -> None:
    await account.async_refresh()
    item = account.items[0]

    for other_id in ("s3", "s2", "s3", "s1"):
        account.async_add_substitute("s1", other_id)
    assert [one.product_id for one in item.substitutes] == ["s3", "s2"]

    account.async_remove_substitute("s1", "s3")
    assert [one.product_id for one in item.substitutes] == ["s2"]

    with pytest.raises(UnknownProductError):
        account.async_add_substitute("s1", "s404")
    with pytest.raises(UnknownProductError):
        account.async_take_substitute("s1", "s404")


async def test_a_substitute_found_by_search_is_still_known_after_a_restart(
    hass: HomeAssistant, account: Account, entry: Any
) -> None:
    tea = product("s7", "Thé", 300, 12.0, family="f9", available=True)
    account.client.products = [tea]
    await account.async_search("thé")
    account.async_add_substitute("s1", "s7")
    account.client.products = []
    await account.async_refresh()
    await account.async_unload()

    again = Account(hass, entry, account.client)
    await again.async_load()

    assert again.substitute_product(again.items[0].substitutes[0]).price == 300


async def test_prices_are_kept_when_the_stock_cannot_be_read(
    account: Account, monkeypatch: pytest.MonkeyPatch
) -> None:
    account.client.stock = {"s1": False}
    await account.async_refresh()

    async def busy(term: str) -> list[Any]:
        raise PicnicRateLimitedError("60")

    monkeypatch.setattr(account.client, "search", busy)
    account.client.sections["20"] = [replace(COFFEE, price=399), ARABICA]
    with pytest.raises(PicnicRateLimitedError):
        await account.async_refresh()

    assert account.product("s1").price == 399
    assert account.is_out_of_stock(account.items[0]) is True
    assert account.refreshing is False


async def test_a_page_picnic_refuses_does_not_stop_the_others(
    account: Account, monkeypatch: pytest.MonkeyPatch
) -> None:
    gone = product("s8", "Beurre", 250, 10.0, family="f8")
    account.client.sections["80"] = [gone]
    account.items.append(
        UsualProduct("s8", "Beurre", aisle_id="2", section_id="80", family_id="f8")
    )
    account.items.append(UsualProduct("s9", "Retiré"))
    await account.async_refresh()
    before = account.refreshed_at
    get_section, search = account.client.get_section, account.client.search
    refusal = PicnicResponseError(404, "NOT_FOUND", "Gone")

    async def section(section_id: str, family_id: str | None = None) -> list[Any]:
        if section_id == "80":
            raise refusal
        return await get_section(section_id, family_id)

    async def place(product_id: str) -> None:
        raise refusal

    async def stock(term: str) -> list[Any]:
        if term == "Beurre":
            raise refusal
        return await search(term)

    monkeypatch.setattr(account.client, "get_section", section)
    monkeypatch.setattr(account.client, "get_product_page", place)
    monkeypatch.setattr(account.client, "search", stock)
    account.client.sections["20"] = [replace(COFFEE, price=399), ARABICA]

    await account.async_refresh()

    assert account.refreshed_at > before
    assert account.product("s1").price == 399
    assert account.product("s1").available is True
    # Nothing new is known of the section that was refused: what was stays.
    assert account.product("s8").price == 250


async def test_picnic_being_down_still_stops_a_refresh(
    account: Account, monkeypatch: pytest.MonkeyPatch
) -> None:
    async def down(section_id: str, family_id: str | None = None) -> list[Any]:
        raise PicnicResponseError(503, None, "Down")

    monkeypatch.setattr(account.client, "get_section", down)

    with pytest.raises(PicnicResponseError):
        await account.async_refresh()

    assert account.refreshed_at is None


async def test_a_product_added_while_the_stock_is_read_keeps_its_neighbours(
    account: Account, entry: Any, monkeypatch: pytest.MonkeyPatch
) -> None:
    banana = product("s5", "Banane", 200, 2.0, family="f5")
    cheaper = product("s6", "Banane vrac", 150, 1.5, family="f5")
    account.client.sections["10"] = [banana, cheaper]
    account.client.places = {"s5": Place("1", "10", "f5")}
    search = account.client.search
    added = False

    async def meanwhile(term: str) -> list[Any]:
        nonlocal added
        if not added:
            added = True
            account._seen["s5"] = banana
            account.async_add("s5")
            await settle(entry)
        return await search(term)

    monkeypatch.setattr(account.client, "search", meanwhile)
    await account.async_refresh()

    assert account.product("s6") is not None
    assert account.equivalent(account.item("s5")).product.id == "s6"
    assert account.product("s5").available is True


async def test_what_got_in_before_an_interruption_is_shown(account: Account) -> None:
    account.client.errors["s2"] = PicnicConnectionError("Cut")

    with pytest.raises(PicnicConnectionError):
        await account.async_fill([CartLine("s1", "Café", 2), CartLine("s2", "X", 1)])

    assert account.cart.quantity_of("s1") == 2


async def test_a_swap_put_in_before_an_interruption_ends_with_the_cart(
    account: Account,
) -> None:
    await account.async_refresh()
    account.async_choose("s1", "s2", ONCE)
    account.client.errors["s3"] = PicnicConnectionError("Cut")

    with pytest.raises(PicnicConnectionError):
        await account.async_fill([*account.ticked(), CartLine("s3", "X", 1)])
    assert account.items[0].swap.in_cart is True

    account.client.cart.clear()
    await account.async_read_cart()
    assert account.items[0].swap is None


# The vegetarian mode

HAM = "Pâte, jambon de porc, mozzarella"
ROYAL = product("s10", "Pizza royale", 300, 7.5, family="f9")
CHEESE = product("s11", "Pizza 3 fromages", 280, 7.0, family="f9")


def read(account: Account) -> list[str]:
    """Return the products whose page was read."""

    return [
        page.removeprefix("place ")
        for page in account.client.pages
        if page.startswith("place ")
    ]


async def test_only_the_doubtful_are_read_and_only_once(
    account: Account, entry: Any
) -> None:
    account.client.ingredients = {"s10": HAM, "s11": "Pâte, mozzarella"}
    account.client.products = [ROYAL, CHEESE, product("s12", "Jambon", 200, 10.0)]
    await account.async_search("pizza")
    await settle(entry)
    assert read(account) == []

    account.async_set_vegetarian(True)
    await account.async_search("pizza")
    # Shown as it is until somebody knows better.
    assert account.kind_of(ROYAL) is None
    await settle(entry)
    await account.async_search("pizza")
    await settle(entry)

    assert read(account) == ["s10", "s11"]
    assert account.kind_of(ROYAL) == "meat"
    assert account.kind_of(CHEESE) is None
    assert account.found == {"s10": "meat"}


async def test_a_silent_name_is_read_among_hams(account: Account, entry: Any) -> None:
    account.client.ingredients = {"s10": "Jambon frais de porc, sel"}
    account.client.products = [
        replace(product(key, name, 300, 10.0), families=(), shelves=("f7",))
        for key, name in (
            ("s10", "Le bon paris"),
            ("s11", "Jambon cru"),
            ("s12", "Jambon blanc"),
        )
    ] + [replace(product("s13", "Gouda", 300, 10.0), families=(), shelves=("f8",))]
    account.async_set_vegetarian(True)

    found = await account.async_search("jambon")
    await settle(entry)

    assert read(account) == ["s10"]
    assert [account.kind_of(one) for one in found] == ["meat", "meat", "meat", None]


async def test_what_was_read_survives_a_restart(
    hass: HomeAssistant, entry: Any, account: Account
) -> None:
    account.client.ingredients = {"s10": HAM}
    account.client.products = [ROYAL, CHEESE]
    account.async_set_vegetarian(True)
    await account.async_search("pizza")
    await settle(entry)
    await account.async_unload()

    again = make_account(hass, entry)
    again.client.products = [ROYAL, CHEESE]
    await again.async_load()
    assert again.vegetarian
    assert again.kind_of(ROYAL) == "meat"
    await again.async_search("pizza")
    await settle(entry)

    # The page of the other said nothing: worth another look.
    assert read(again) == ["s11"]


async def test_reading_stops_when_picnic_asks_for_a_pause(
    account: Account, entry: Any, monkeypatch: pytest.MonkeyPatch
) -> None:
    asked: list[str] = []

    async def page(product_id: str) -> None:
        asked.append(product_id)
        raise PicnicRateLimitedError("60")

    monkeypatch.setattr(account.client, "get_product_page", page)
    account.client.products = [ROYAL, CHEESE]
    account.async_set_vegetarian(True)
    await account.async_search("pizza")
    await settle(entry)
    assert asked == ["s10"]

    # Not given up for good.
    await account.async_search("pizza")
    await settle(entry)
    assert asked == ["s10", "s10"]


async def test_a_refused_page_does_not_stop_the_next(
    account: Account, entry: Any, monkeypatch: pytest.MonkeyPatch
) -> None:
    get_page = account.client.get_product_page

    async def page(product_id: str) -> Any:
        if product_id == "s10":
            raise PicnicResponseError(404, "NOT_FOUND", "Gone")
        return await get_page(product_id)

    monkeypatch.setattr(account.client, "get_product_page", page)
    account.client.products = [ROYAL, CHEESE]
    account.async_set_vegetarian(True)
    await account.async_search("pizza")
    await settle(entry)

    assert read(account) == ["s11"]


async def test_switching_the_mode_off_stops_the_reading(
    account: Account, entry: Any
) -> None:
    account.client.products = [ROYAL, CHEESE]
    account.async_set_vegetarian(True)
    await account.async_search("pizza")
    account.async_set_vegetarian(False)
    await settle(entry)

    # The one that had left already.
    assert read(account) == ["s10"]


async def test_meat_is_neither_proposed_nor_taken_off_the_list(
    account: Account, entry: Any
) -> None:
    account.items = [
        UsualProduct("s11", "Pizza", 1, section_id="90", family_id="f9", aisle_id="2")
    ]
    cheaper = replace(ROYAL, price=200, unit_price=5.0)
    account.client.sections = {"90": [CHEESE, cheaper]}
    account.client.ingredients = {"s10": HAM, "s11": "Pâte, lardons"}
    await account.async_refresh()
    assert account.equivalent(account.items[0]).product.id == "s10"

    account.async_set_vegetarian(True)
    await settle(entry)

    assert account.equivalent(account.items[0]) is None
    assert account.kind_of(account.product("s11")) == "meat"
    assert account.ticked() == [CartLine("s11", "Pizza", 1)]


async def test_no_vegetarian_mode_where_the_words_are_not_known(
    account: Account, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(account.client, "_country", "nl")

    account.async_set_vegetarian(True)

    assert not account.vegetarian
    assert account.kind_of(product("s1", "Jambon", 1, 1.0)) is None
