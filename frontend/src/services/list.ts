/** The sums and the sorting behind the list. Pure, and tested as such. */

import type { Aisle, Item, Product, Slot, State } from "../types";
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
