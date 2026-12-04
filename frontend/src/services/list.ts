/** The sums and the sorting behind the list. Pure, and tested as such. */

import type { Aisle, Item, Kind, Product, Slot, State } from "../types";
import type { Formatter } from "./format";

/** What so many of a product cost: some get cheaper by the pair. */
export function priceOf(product: Product, quantity: number): number | null {
  let price = product.price;

  for (const [from, lower] of product.price_ranges) {
    if (quantity >= from) {
      price = lower;
    }
  }

  return price === null ? null : price * quantity;
}

/** The product an item stands for this time, and how many of it. */
export function taken(item: Item): { product: Product; quantity: number } {
  return item.swap ?? { product: item.product, quantity: item.quantity };
}

/** What was just asked of an item. */
export interface Asked {
  selected: boolean;
  quantity: number;
}

/** The items as they were asked to be, before the answer comes back. */
export function withAsked(items: Item[], asked: ReadonlyMap<string, Asked>): Item[] {
  return items.map((item) => {
    const wanted = asked.get(item.product_id);

    if (!wanted) {
      return item;
    }

    const { selected, quantity } = wanted;

    return item.swap
      ? { ...item, selected, swap: { ...item.swap, quantity } }
      : { ...item, selected, quantity };
  });
}

/**
 * What a press on plus or minus asks for. Zero is an item that is not ticked:
 * it keeps its number, and the plus takes it again with it.
 */
export function stepped(item: Item, change: number): Partial<Asked> {
  const next = taken(item).quantity + change;

  if (!item.selected || next <= 0) {
    return { selected: change > 0 };
  }

  return { quantity: next };
}

export function selectedItems(items: Item[]): Item[] {
  return items.filter((item) => item.selected);
}

/** Ticked, and in stock as far as is known: what goes in the cart. */
export function buyableItems(items: Item[]): Item[] {
  return selectedItems(items).filter((item) => !item.out_of_stock);
}

export function listTotal(items: Item[]): number {
  return buyableItems(items).reduce((total, item) => {
    const { product, quantity } = taken(item);

    return total + (priceOf(product, quantity) ?? 0);
  }, 0);
}

export interface Group {
  aisle: Aisle | null;
  items: Item[];
}

/**
 * The list aisle by aisle, in the order of the shop.
 *
 * A product whose aisle is not known yet, or no longer exists, comes last under
 * no aisle at all rather than disappearing.
 */
export function byAisle(items: Item[], aisles: Aisle[]): Group[] {
  const known = new Set(aisles.map((aisle) => aisle.id));
  const groups: Group[] = aisles.map((aisle) => ({
    aisle,
    items: items.filter((item) => item.aisle_id === aisle.id),
  }));

  groups.push({
    aisle: null,
    items: items.filter((item) => item.aisle_id === null || !known.has(item.aisle_id)),
  });

  return groups.filter((group) => group.items.length > 0);
}

/** What the vegetarian mode holds against a product; nothing while it is off. */
export function kindOf(product: Product, state: State): Kind | null {
  return state.vegetarian ? (product.not_vegetarian ?? state.found[product.id] ?? null) : null;
}

/** The products to show, and how many the vegetarian mode is about. */
export function sorted(
  products: Product[],
  state: State,
  showAll: boolean,
): { shown: Product[]; count: number } {
  const kept = products.filter((product) => kindOf(product, state) === null);

  return { shown: showAll ? products : kept, count: products.length - kept.length };
}

/** Items whose own product is on promotion. */
export function onPromotion(items: Item[]): Item[] {
  return items.filter((item) => taken(item).product.promotion !== null);
}

/** Items a product on promotion could replace. */
export function cheaperOnPromotion(items: Item[]): Item[] {
  return items.filter((item) => item.equivalent?.product.promotion != null);
}

/** The slot the cart is on, chosen or only put forward by Picnic. */
export function selectedSlot(state: State): Slot | undefined {
  return state.cart?.slots.find((slot) => slot.id === state.cart?.selected_slot_id);
}

export function chosenSlot(state: State): Slot | undefined {
  return state.cart?.slot_chosen ? selectedSlot(state) : undefined;
}

export interface Day {
  key: string;
  slots: Slot[];
}

/** The slots day by day, in order. */
export function slotDays(slots: Slot[], format: Formatter): Day[] {
  const days = new Map<string, Slot[]>();

  for (const slot of [...slots].sort((a, b) => Date.parse(a.start) - Date.parse(b.start))) {
    const key = format.dayKey(slot.start);

    days.set(key, [...(days.get(key) ?? []), slot]);
  }

  return [...days].map(([key, found]) => ({ key, slots: found }));
}
