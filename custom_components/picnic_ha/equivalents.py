"""Finding a cheaper product that does the same job.

Picnic does not say what replaces what. It puts every product in a family
("Demi-écrémé", "Emmental râpé") and writes its price per kilo, litre or piece:
that is enough to propose, never to decide. The household accepts or refuses,
and a refusal is remembered.
"""

from __future__ import annotations

from collections.abc import Collection, Iterable
from dataclasses import dataclass
import math
import re

from .const import MAX_QUANTITY
from .models import Product

#: An equivalent holds between half and twice what the usual product does: four
#: packs of coffee are not a cheaper pack of coffee.
MIN_AMOUNT = 0.5
MAX_AMOUNT = 2.0
#: Prices per unit are rounded to the cent, and so is everything drawn from them.
TOLERANCE = 0.05
#: Under this, the difference is not worth a line on the screen.
MIN_SAVING = 0.05
#: "Bio" in French and German, "biologisch" in Dutch.
_ORGANIC = re.compile(r"\bbio", re.IGNORECASE)


@dataclass(frozen=True)
class Equivalent:
    """A cheaper product, and how many of it replace the usual ones.

    `saving` is in cents, and only given when both come to the same amount; the
    percentage, on the price per unit, always is.
    """

    product: Product
    quantity: int
    saving: int | None
    percent: int


def amount(product: Product) -> float | None:
    """Return how much a product holds, in its own unit."""

    if not product.price or not product.unit_price:
        return None
    return product.price / 100 / product.unit_price


def _is_organic(product: Product) -> bool:
    return _ORGANIC.search(product.name or "") is not None


def best_equivalent(
    usual: Product,
    quantity: int,
    family_id: str | None,
    candidates: Iterable[Product],
    refused: Collection[str] = (),
) -> Equivalent | None:
    """Return the cheapest product per unit that can stand in for the usual one."""

    held = amount(usual)
    if family_id is None or held is None or not usual.unit_price:
        return None
    # Whoever buys organic milk is not looking for cheaper ordinary milk.
    organic = _is_organic(usual)
    best: Product | None = None
    for product in candidates:
        if (
            product.id == usual.id
            or product.id in refused
            or product.available is False
            or family_id not in product.families
            or product.unit != usual.unit
            or (organic and not _is_organic(product))
            or not product.unit_price
            or product.unit_price > usual.unit_price * (1 - MIN_SAVING)
        ):
            continue
        ratio = (amount(product) or 0) / held
        if not MIN_AMOUNT * (1 - TOLERANCE) <= ratio <= MAX_AMOUNT * (1 + TOLERANCE):
            continue
        if best is None or product.unit_price < (best.unit_price or 0):
            best = product
    return None if best is None else compare(usual, quantity, best)


def compare(usual: Product, quantity: int, other: Product) -> Equivalent | None:
    """Say how many of another product replace the usual ones, and what it saves."""

    held, other_held = amount(usual), amount(other)
    if held is None or other_held is None or not usual.unit_price:
        return None
    wanted = held * quantity
    # Never less than usual, but a rounding is no reason to buy one more.
    count = max(1, math.ceil(wanted / other_held - TOLERANCE))
    count = min(count, MAX_QUANTITY)
    same_amount = abs(count * other_held / wanted - 1) <= TOLERANCE
    saving = (usual.price_of(quantity) or 0) - (other.price_of(count) or 0)
    return Equivalent(
        product=other,
        quantity=count,
        saving=saving if same_amount else None,
        percent=round((1 - (other.unit_price or 0) / usual.unit_price) * 100),
    )


def closest(
    usual: Product, family_id: str | None, candidates: Iterable[Product]
) -> list[Product]:
    """Return the products of the family, the most alike first.

    Alike is about what the product is (organic or not), then how much it holds,
    then its price per unit. Being cheaper is not asked of a substitute.
    """

    if family_id is None:
        return []
    held = amount(usual)
    organic = _is_organic(usual)

    def distance(product: Product) -> tuple[bool, float, float]:
        other = amount(product) if product.unit == usual.unit else None
        return (
            organic and not _is_organic(product),
            round(abs(math.log2(other / held)), 1) if other and held else math.inf,
            product.unit_price or math.inf,
        )

    return sorted(
        (
            product
            for product in candidates
            if product.id != usual.id and family_id in product.families
        ),
        key=distance,
    )
