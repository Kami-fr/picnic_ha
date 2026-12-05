"""The usual products, and filling the cart with them."""

from __future__ import annotations

from collections.abc import Callable, Iterable
from dataclasses import asdict, dataclass, field, replace
from typing import Any

from .api import PicnicClient, PicnicResponseError
from .models import Cart


@dataclass(frozen=True)
class CartLine:
    """A product and a number of it."""

    product_id: str
    name: str
    quantity: int


@dataclass
class Swap:
    """Another product taken this time instead of the usual one.

    `in_cart` is set once it has been put there: when it then leaves the cart,
    the order was placed or the product taken out, and the usual one is back.
    `for_stock` when the usual one was out of stock: it is back as soon as it is
    available, whatever the prices.
    """

    product_id: str
    name: str
    quantity: int
    unit_quantity: str | None = None
    image_id: str | None = None
    in_cart: bool = False
    for_stock: bool = False


@dataclass
class Substitute:
    """A product that will do when the usual one is out of stock.

    Also what a variant is: another product the household takes as well.
    """

    product_id: str
    name: str
    unit_quantity: str | None = None
    image_id: str | None = None


@dataclass
class UsualProduct:
    """A product the household buys regularly.

    `name` is the household's, `product_name` is Picnic's. Unticking a product
    keeps its quantity for the next time. `substitutes` are in the order to try them.
    `variants` are as good as the product itself (another size, another flavour):
    one of them is chosen instead of it, for good, until another one is.
    """

    product_id: str
    name: str
    quantity: int = 1
    selected: bool = True
    product_name: str | None = None
    unit_quantity: str | None = None
    image_id: str | None = None
    aisle_id: str | None = None
    section_id: str | None = None
    family_id: str | None = None
    refused: list[str] = field(default_factory=list)
    swap: Swap | None = None
    substitutes: list[Substitute] = field(default_factory=list)
    variants: list[Substitute] = field(default_factory=list)

    def line(self) -> CartLine:
        """Return what to put in the cart for it this time."""

        if self.swap is not None:
            return CartLine(self.swap.product_id, self.name, self.swap.quantity)
        return CartLine(self.product_id, self.name, self.quantity)

    def as_dict(self) -> dict[str, Any]:
        """Return what the storage keeps."""

        return asdict(self)

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> UsualProduct:
        """Read back what `as_dict` gave."""

        swap = data.get("swap")
        return cls(
            **{
                **data,
                "swap": Swap(**swap) if swap else None,
                "substitutes": [
                    Substitute(**substitute)
                    for substitute in data.get("substitutes", ())
                ],
                "variants": [
                    Substitute(**variant) for variant in data.get("variants", ())
                ],
            }
        )


@dataclass
class FillResult:
    """What filling the cart did, product by product."""

    cart: Cart
    added: list[CartLine] = field(default_factory=list)
    already_in_cart: list[CartLine] = field(default_factory=list)
    not_added: list[CartLine] = field(default_factory=list)
    #: Known to be out of stock: not even tried.
    out_of_stock: list[CartLine] = field(default_factory=list)


async def fill_cart(
    client: PicnicClient,
    wanted: Iterable[CartLine],
    on_cart: Callable[[Cart], None] = lambda _: None,
) -> FillResult:
    """Bring each product up to the wanted number; never add what is there.

    Running it twice therefore changes nothing, and running it again after an
    interruption finishes the work. A product Picnic refuses is reported and the
    others still go in; anything wider (session, rate limit, network) stops here.
    `on_cart` hears every cart on the way, for what got in before that.
    """

    # One at a time: two taps on a button would both read the cart before either
    # had added anything.
    async with client.cart_lock:
        result = FillResult(await client.get_cart())
        on_cart(result.cart)
        for line in _once_each(wanted):
            before = result.cart.quantity_of(line.product_id)
            if before >= line.quantity:
                result.already_in_cart.append(replace(line, quantity=before))
                continue
            try:
                result.cart = await client.add_product(
                    line.product_id, line.quantity - before
                )
            except PicnicResponseError:
                result.not_added.append(replace(line, quantity=line.quantity - before))
                continue
            on_cart(result.cart)
            # The cart Picnic returns has the last word, not the request.
            after = result.cart.quantity_of(line.product_id)
            if after > before:
                result.added.append(replace(line, quantity=after - before))
            if after < line.quantity:
                result.not_added.append(replace(line, quantity=line.quantity - after))
        return result


def _once_each(wanted: Iterable[CartLine]) -> list[CartLine]:
    """Keep each product once, with the largest number asked for."""

    lines: dict[str, CartLine] = {}
    for line in wanted:
        known = lines.get(line.product_id)
        if known is None:
            lines[line.product_id] = line
        elif line.quantity > known.quantity:
            lines[line.product_id] = replace(known, quantity=line.quantity)
    return list(lines.values())
