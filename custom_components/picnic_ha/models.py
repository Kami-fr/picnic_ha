"""What Picnic answers, read without trusting its shape.

The answers are the app's: fields come and go, pages are trees of widgets that
vary by country and A/B test. Every reader here takes what it knows, ignores
the rest, and falls back to `None` rather than raising, so that a field Picnic
drops costs a blank, not the integration.
"""

from __future__ import annotations

from collections.abc import Iterator
from dataclasses import dataclass, field, replace
from datetime import datetime
import re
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


def _dicts(value: Any) -> list[dict[str, Any]]:
    """Return the objects of a list; none if it is not one."""

    if not isinstance(value, list):
        return []
    return [item for item in value if isinstance(item, dict)]


def _decorator(node: dict[str, Any], kind: str) -> dict[str, Any]:
    """Return what Picnic pins on a line or an article; empty without it."""

    return next(
        (
            found
            for found in _dicts(node.get("decorators"))
            if found.get("type") == kind
        ),
        {},
    )


def _quantity(decorators: Any) -> int | None:
    for decorator in decorators if isinstance(decorators, list) else []:
        if isinstance(decorator, dict) and decorator.get("type") == "QUANTITY":
            return _int(decorator.get("quantity"))
    return None


def _price_ranges(ranges: Any) -> tuple[tuple[int, int], ...]:
    """Read the prices that drop with the number; the first is the plain price."""

    found = []
    for item in ranges if isinstance(ranges, list) else []:
        if not isinstance(item, dict):
            continue
        start, price = _int(item.get("from_quantity")), _int(item.get("price"))
        if start is not None and start > 1 and price is not None:
            found.append((start, price))
    return tuple(sorted(found))


#: "250 g", "6 x 50 cl", "1,25 L". Anything else ("10 œufs", "1 pièce 400-700 g")
#: is left to what the app writes.
_CONTENTS = re.compile(
    r"(?:(\d+)\s*x\s*)?(\d+(?:[.,]\d+)?)\s*(kg|g|l|cl|ml)", re.IGNORECASE
)
_IN_BASE_UNIT = {
    "kg": (1.0, "kg"),
    "g": (0.001, "kg"),
    "l": (1.0, "l"),
    "cl": (0.01, "l"),
    "ml": (0.001, "l"),
}


def _unit_price(price: int | None, contents: str | None) -> dict[str, Any]:
    """Work a price per kilo or litre out, for a tile that does not write it.

    The app leaves it out, or rather computes it on the phone, for the products
    whose price drops with the number.
    """

    if price is None or not (found := _CONTENTS.fullmatch((contents or "").strip())):
        return {}
    factor, unit = _IN_BASE_UNIT[found[3].lower()]
    held = int(found[1] or 1) * float(found[2].replace(",", ".")) * factor
    return {"unit_price": round(price / 100 / held, 2), "unit": unit} if held else {}


@dataclass(frozen=True)
class Product:
    """A product as a page shows it. Prices are in cents.

    `unit_price` is in euros per `unit` ("kg", "l", "unité"...), as the app writes
    it under the product. `price_ranges` are the prices from a number of units on,
    and `families` the smallest categories that hold the product.

    Only a search tells whether a product is `available`: `None` means nobody
    asked, never that it is out of stock. `shelves` are the families a search files
    the product in; `families` stays what the page of a section says.
    """

    id: str
    name: str | None
    price: int | None
    unit_quantity: str | None
    image_id: str | None
    max_count: int | None
    unit_price: float | None = None
    unit: str | None = None
    promotion: str | None = None
    old_price: int | None = None
    price_ranges: tuple[tuple[int, int], ...] = ()
    families: tuple[str, ...] = ()
    available: bool | None = None
    is_new: bool = False
    shelves: tuple[str, ...] = ()

    def price_of(self, quantity: int) -> int | None:
        """Return what so many of it cost."""

        price = self.price
        for from_quantity, lower in self.price_ranges:
            if quantity >= from_quantity:
                price = lower
        return None if price is None else price * quantity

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
            price_ranges=_price_ranges(tile.get("price_ranges")),
        )

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Product:
        """Read back what `dataclasses.asdict` gave, as the storage keeps it."""

        ranges = data.get("price_ranges", ())
        return cls(
            **{
                **data,
                "price_ranges": tuple((start, price) for start, price in ranges),
                "families": tuple(data.get("families", ())),
                "shelves": tuple(data.get("shelves", ())),
            }
        )


#: The wrapper of a tile in a category page names both the product and its family.
_TILE_ID = re.compile(r"selling-unit-(s\d+)-tile-from-category-(\d+)")
#: What the app writes is sometimes wrapped in a colour: "#(#787570)text#(#787570)".
_COLOUR = re.compile(r"#\(#?\w*\)")
#: The label of a new product, in the languages Picnic speaks.
_NEW = {"nouveau", "nieuw", "neu"}
#: The filter of a results page that holds the products of a family.
_SHELF = "category_level_3."
#: "€1.18/l".
_UNIT_PRICE = re.compile(r"€\s?(\d+(?:[.,]\d+)?)\s?/\s?([^\W\d_]+)")


class _PageReader:
    """Collect the products of a page, with what is written around their tiles.

    The price per kilo and the promotion are not in the tile itself but somewhere
    in the widgets that surround it. The smallest branch that holds a single
    product is the one whose words are about that product.
    """

    def __init__(self) -> None:
        self.products: dict[str, Product] = {}
        self._facts: dict[str, dict[str, Any]] = {}
        self._families: dict[str, list[str]] = {}
        self._available: dict[str, bool] = {}
        self._shelves: dict[str, list[str]] = {}

    def read(self, page: Any) -> list[Product]:
        """Return the products in order, each one once."""

        self._scan(page)
        return [
            replace(
                product,
                families=tuple(self._families.get(product.id, ())),
                available=self._available.get(product.id),
                shelves=tuple(self._shelves.get(product.id, ())),
                **{
                    **_unit_price(product.price, product.unit_quantity),
                    **self._facts.get(product.id, {}),
                },
            )
            for product in self.products.values()
        ]

    def _scan(self, node: Any) -> tuple[set[str], dict[str, Any]]:
        ids: set[str] = set()
        facts: dict[str, Any] = {}
        if isinstance(node, dict):
            self._read_node(node, ids, facts)
            children = list(node.values())
        elif isinstance(node, list):
            children = node
        else:
            return ids, facts
        for child in children:
            child_ids, child_facts = self._scan(child)
            ids |= child_ids
            for key, value in child_facts.items():
                facts.setdefault(key, value)
        if len(ids) == 1 and facts:
            known = self._facts.setdefault(next(iter(ids)), {})
            for key, value in facts.items():
                known.setdefault(key, value)
        # Words about one product, or lost between several, stay below.
        return ids, {} if ids else facts

    def _read_node(
        self, node: dict[str, Any], ids: set[str], facts: dict[str, Any]
    ) -> None:
        tile = node.get("sellingUnit")
        if node.get("type") == "SELLING_UNIT_TILE" and isinstance(tile, dict):
            product = Product.from_tile(tile)
            if product is not None:
                self.products.setdefault(product.id, product)
                ids.add(product.id)
        if found := _TILE_ID.match(str(node.get("id"))):
            families = self._families.setdefault(found[1], [])
            if found[2] not in families:
                families.append(found[2])
        if isinstance(text := node.get("markdown"), str):
            if found := _UNIT_PRICE.search(text):
                facts["unit_price"] = float(found[1].replace(",", "."))
                facts["unit"] = found[2]
            elif _COLOUR.sub("", text).strip().casefold() in _NEW:
                facts["is_new"] = True
        if label := _str(node.get("promotion_label")):
            facts["promotion"] = label
            facts["old_price"] = _int(node.get("strikethrough_price"))
        if isinstance(facets := node.get("sellingUnitIdsByFacetIds"), dict):
            self._read_facets(facets)

    def _read_facets(self, facets: dict[str, Any]) -> None:
        """Read the filters of the results page: the tiles say nothing of it."""

        for name, product_ids in facets.items():
            if not isinstance(product_ids, list):
                continue
            keys = [key for key in product_ids if isinstance(key, str)]
            if name.startswith("availability."):
                self._available.update(dict.fromkeys(keys, "UNAVAILABLE" not in name))
            elif name.startswith(_SHELF):
                for key in keys:
                    self._shelves.setdefault(key, []).append(name.removeprefix(_SHELF))


def products_from_page(page: Any) -> list[Product]:
    """Return the product tiles of a page, in order, each product once."""

    return _PageReader().read(page)


@dataclass(frozen=True)
class Aisle:
    """An aisle of the shop, as the app lists them."""

    id: str
    name: str


_AISLE_ID = re.compile(r"core-list-item-category-(\d+)")


def aisles_from_page(page: Any) -> list[Aisle]:
    """Return the aisles in the order of the app."""

    aisles: dict[str, Aisle] = {}
    for node in walk(page):
        if not (found := _AISLE_ID.fullmatch(str(node.get("id")))):
            continue
        name = next(
            (
                label
                for child in walk(node)
                if child.get("type") == "category_tree_item"
                and (label := _str(child.get("name")))
            ),
            None,
        )
        if name is not None:
            aisles.setdefault(found[1], Aisle(found[1], name))
    return list(aisles.values())


@dataclass(frozen=True)
class Place:
    """Where a product stands: aisle, section of the aisle, family."""

    aisle_id: str
    section_id: str
    family_id: str | None


#: The title above the ingredients, in the languages Picnic speaks.
_INGREDIENTS = {"ingrédients", "ingrediënten", "zutaten"}
_PLACE = re.compile(r"categories/(\d+)/l2/(\d+)(?:/l3/(\d+))?")


def place_from_page(page: Any) -> Place | None:
    """Return where a product page says its product stands."""

    for node in walk(page):
        if node.get("id") != "category-button":
            continue
        for child in walk(node):
            for value in child.values():
                if isinstance(value, str) and (found := _PLACE.search(value)):
                    return Place(found[1], found[2], found[3])
    return None


def ingredients_from_page(page: Any) -> str:
    """Return the ingredients a product page gives; empty without any."""

    title_seen = False
    for node in walk(page):
        if not isinstance(text := node.get("markdown"), str):
            continue
        text = _COLOUR.sub("", text).strip()
        if title_seen and text:
            return text
        if text.strip("*").strip().casefold() in _INGREDIENTS:
            title_seen = True
    return ""


@dataclass(frozen=True)
class SheetRow:
    """A line of a table: "Glucides", "25g"; `part` for "dont sucre"."""

    name: str
    value: str
    part: bool = False


@dataclass(frozen=True)
class SheetSection:
    """A folded section of a product's page: its title, its text, its table."""

    title: str
    paragraphs: tuple[str, ...] = ()
    rows: tuple[SheetRow, ...] = ()


@dataclass(frozen=True)
class ProductSheet:
    """What a product's page tells about it, to be shown as it is written.

    Texts keep Picnic's `**bold**` and line breaks.
    """

    highlights: tuple[str, ...] = ()
    description: str = ""
    contains: tuple[str, ...] = ()
    may_contain: tuple[str, ...] = ()
    sections: tuple[SheetSection, ...] = ()
    alternatives: tuple[Product, ...] = ()
    #: Where the product stands, from the same page.
    place: Place | None = None
    #: The ids of its pictures, in the order of the page's gallery.
    images: tuple[str, ...] = ()


#: The titles over the allergens, in the languages Picnic speaks.
_CONTAINS = {"contient", "bevat", "enthält"}
_MAY_CONTAIN = {"peut contenir", "kan bevatten", "kann enthalten"}
#: A title alone: "**Ingrédients**", not "**Pays d'origine**\nFrance".
_TITLE = re.compile(r"\*\*([^*\n]+)\*\*")
#: "Pour per 100 g": the French words, then the Dutch one.
_PER = re.compile(r"^(pour|voor|pro) per\b", re.IGNORECASE)


def _node(page: Any, node_id: str) -> dict[str, Any] | None:
    return next((node for node in walk(page) if node.get("id") == node_id), None)


def _texts(node: Any) -> list[str]:
    """Return the words a branch writes, in order, without their colours."""

    return [
        text
        for child in walk(node)
        if isinstance(markdown := child.get("markdown"), str)
        and (text := _COLOUR.sub("", markdown).strip())
    ]


def _row(node: dict[str, Any]) -> SheetRow | None:
    """Read a line of a table: two texts side by side."""

    cells = _dicts(node.get("children"))
    if (
        node.get("type") != "STACK"
        or node.get("distribution") != "SPACE_BETWEEN"
        or len(cells) != 2
        or any(cell.get("type") != "RICH_TEXT" for cell in cells)
    ):
        return None
    name, value = (
        _COLOUR.sub("", str(cell.get("markdown") or "")).strip() for cell in cells
    )
    # The headings of the table are bold, its details are not.
    return SheetRow(name, value, cells[0].get("textType") == "BODY2")


def _sections(accordion: Any) -> list[SheetSection]:
    sections: list[SheetSection] = []
    in_rows: set[int] = set()
    for node in walk(accordion):
        if (row := _row(node)) is not None:
            in_rows.update(id(cell) for cell in _dicts(node.get("children")))
            if not sections:
                continue
            rows = sections[-1].rows
            if rows and rows[-1].value.endswith("/"):
                # "910 kJ /" then a line "kcal", "217 kcal": one energy.
                last = replace(rows[-1], value=f"{rows[-1].value} {row.value}")
                rows = (*rows[:-1], last)
            else:
                rows = (*rows, row)
            sections[-1] = replace(sections[-1], rows=rows)
            continue
        if id(node) in in_rows or not isinstance(node.get("markdown"), str):
            continue
        if not (text := _COLOUR.sub("", node["markdown"]).strip()):
            continue
        if title := _TITLE.fullmatch(text):
            sections.append(SheetSection(title[1].strip()))
        elif sections:
            text = _PER.sub(lambda found: found[1], text)
            last = sections[-1]
            sections[-1] = replace(last, paragraphs=(*last.paragraphs, text))
    return sections


def _allergens(node: Any) -> tuple[tuple[str, ...], tuple[str, ...]]:
    contains: list[str] = []
    may_contain: list[str] = []
    into: list[str] | None = None
    for text in _texts(node):
        title = text.strip("*: ").casefold()
        if title in _CONTAINS:
            into = contains
        elif title in _MAY_CONTAIN:
            into = may_contain
        elif into is not None:
            into.extend(word.strip() for word in text.split(",") if word.strip())
    return tuple(contains), tuple(may_contain)


def _images(page: Any) -> tuple[str, ...]:
    """Return the pictures of the gallery, said by its widgets' analytics."""

    found: dict[str, int] = {}
    for node in walk(page):
        data = node.get("data")
        if (
            isinstance(data, dict)
            and data.get("type") == "image_gallery"
            and (image_id := _str(data.get("image_id")))
        ):
            found.setdefault(image_id, _int(data.get("index")) or 0)
    return tuple(sorted(found, key=found.__getitem__))


def sheet_from_page(page: Any) -> ProductSheet:
    """Read what a product's page tells about it; blanks for what it leaves out."""

    contains, may_contain = _allergens(_node(page, "product-page-allergies"))
    alternatives = _node(page, "alternatives-container")
    return ProductSheet(
        highlights=tuple(_texts(_node(page, "product-page-highlights"))),
        description="\n".join(_texts(_node(page, "product-page-description"))),
        contains=contains,
        may_contain=may_contain,
        sections=tuple(_sections(_node(page, "accordion-list"))),
        alternatives=tuple(products_from_page(alternatives) if alternatives else ()),
        images=_images(page),
    )


@dataclass(frozen=True)
class ProductPage:
    """What the page of a product adds to its tile."""

    place: Place | None
    ingredients: str
    sheet: ProductSheet = field(default_factory=ProductSheet)


def product_page(page: Any) -> ProductPage:
    """Read the page of a product."""

    return ProductPage(
        place_from_page(page), ingredients_from_page(page), sheet_from_page(page)
    )


@dataclass(frozen=True)
class CartArticle:
    """A product in the cart. `price` is in cents, for one unit."""

    id: str
    name: str | None
    price: int | None
    quantity: int | None
    unit_quantity: str | None
    image_id: str | None
    #: What Picnic writes next to the line: "Gratuit", "2+1 offert".
    promotion: str | None = None
    #: Put there by Picnic, as a gift is: it cannot be changed.
    fixed: bool = False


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


def _articles(order: dict[str, Any]) -> list[CartArticle]:
    """Read the products of a cart or of a placed order: their lines are alike."""

    overrides = order.get("decorator_overrides")
    overrides = overrides if isinstance(overrides, dict) else {}
    articles = []
    in_lines = [
        (line, node) for line in _dicts(order.get("items")) for node in walk(line)
    ]
    for line, node in in_lines:
        if node.get("type") != "ORDER_ARTICLE" or not _str(node.get("id")):
            continue
        promotion = _decorator(line, "PROMO").get("text")
        free = _decorator(line, "PRICE").get("display_price") == 0
        image_ids = node.get("image_ids")
        # The overrides are what the app's basket shows, so they win.
        quantity = _quantity(overrides.get(node["id"]))
        articles.append(
            CartArticle(
                id=node["id"],
                name=_str(node.get("name")),
                price=0 if free else _int(node.get("price")),
                quantity=quantity or _quantity(node.get("decorators")),
                unit_quantity=_str(node.get("unit_quantity")),
                image_id=_str(image_ids[0])
                if isinstance(image_ids, list) and image_ids
                else None,
                promotion=_str(promotion),
                fixed=bool(_decorator(node, "IMMUTABLE")),
            )
        )
    return articles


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
    #: Picnic puts a slot forward until somebody chooses one.
    slot_chosen: bool = False

    @property
    def chosen_slot(self) -> DeliverySlot | None:
        """Return the slot somebody chose, not the one Picnic puts forward."""

        if not self.slot_chosen:
            return None
        return next(
            (slot for slot in self.slots if slot.slot_id == self.selected_slot_id), None
        )

    def quantity_of(self, product_id: str) -> int:
        """Return how many of a product the cart holds."""

        # An article is there even if Picnic stops saying how many times.
        return sum(
            article.quantity or 1
            for article in self.articles
            if article.id == product_id
        )

    @classmethod
    def from_api(cls, data: Any) -> Cart:
        """Read a cart; an empty one if the answer is not one."""

        if not isinstance(data, dict):
            return cls()
        articles = _articles(data)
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
            slot_chosen=isinstance(selected, dict)
            and selected.get("state") == "EXPLICIT",
        )


def _window(value: Any) -> tuple[datetime | None, datetime | None]:
    """Read a window `{start, end}`; both or neither."""

    value = value if isinstance(value, dict) else {}
    start, end = _datetime(value.get("start")), _datetime(value.get("end"))
    return (start, end) if start and end else (None, None)


@dataclass(frozen=True)
class DeliverySummary:
    """A delivery in the list of deliveries; prices in cents.

    Read from the two maintained libraries: the French account had no delivery
    yet when this was written. `status` is `CURRENT` until it is delivered
    (`COMPLETED`) or `CANCELLED`. `eta_*` is the window Picnic announces on the
    day, `delivered_*` when it came.
    """

    delivery_id: str
    status: str | None
    slot_id: str | None = None
    window_start: datetime | None = None
    window_end: datetime | None = None
    cut_off_time: datetime | None = None
    eta_start: datetime | None = None
    eta_end: datetime | None = None
    delivered_start: datetime | None = None
    delivered_end: datetime | None = None
    total_price: int | None = None

    @property
    def delivered_at(self) -> datetime | None:
        """Return when it came, or the start of its slot."""

        return self.delivered_start or self.window_start

    @classmethod
    def from_api(cls, data: Any) -> DeliverySummary | None:
        """Read a delivery summary; `None` without an id."""

        data = data if isinstance(data, dict) else {}
        if not (delivery_id := _str(data.get("delivery_id")) or _str(data.get("id"))):
            return None
        slot = data.get("slot") if isinstance(data.get("slot"), dict) else {}
        prices = [
            _int(order.get("total_price")) for order in _dicts(data.get("orders"))
        ]
        eta_start, eta_end = _window(data.get("eta2"))
        delivered_start, delivered_end = _window(data.get("delivery_time"))
        return cls(
            delivery_id=delivery_id,
            status=_str(data.get("status")),
            slot_id=_str(slot.get("slot_id")),
            window_start=_datetime(slot.get("window_start")),
            window_end=_datetime(slot.get("window_end")),
            cut_off_time=_datetime(slot.get("cut_off_time")),
            eta_start=eta_start,
            eta_end=eta_end,
            delivered_start=delivered_start,
            delivered_end=delivered_end,
            total_price=sum(price for price in prices if price is not None)
            if any(price is not None for price in prices)
            else None,
        )


def delivered_products(data: Any) -> dict[str, int]:
    """Return how many of each product a delivery brought, from its detail.

    Every order of the delivery counts: a second order can be added to the same
    slot before its cut-off.
    """

    data = data if isinstance(data, dict) else {}
    counts: dict[str, int] = {}
    for order in _dicts(data.get("orders")):
        if order.get("status") == "CANCELLED":
            continue
        for article in _articles(order):
            counts[article.id] = counts.get(article.id, 0) + (article.quantity or 1)
    return counts


@dataclass(frozen=True)
class DeliveryPosition:
    """Where a delivery stands on its day, once Picnic tracks it."""

    eta_start: datetime | None
    eta_end: datetime | None
    #: The driver is on the way.
    on_the_way: bool

    @classmethod
    def from_api(cls, data: Any) -> DeliveryPosition:
        """Read a position; nothing known if the answer is not one."""

        data = data if isinstance(data, dict) else {}
        eta_start, eta_end = _window(data.get("eta_window"))
        return cls(eta_start, eta_end, data.get("scenario_in_progress") is True)
