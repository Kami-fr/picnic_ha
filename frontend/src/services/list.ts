/** The sums and the sorting behind the list. Pure, and tested as such. */

import type { Aisle, Hiding, Item, Kind, Product, Slot, State } from "../types";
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

/** One of an item's choices: its own product (or its stand-in), or a variant by its id. */
export interface Choice {
  product: Product;
  quantity: number;
  variant: string | null;
}

/** Every choice of an item, taken or not, the cheapest per unit first. */
export function choices(item: Item): Choice[] {
  return [
    { ...taken(item), variant: null },
    ...item.variants.map((product) => ({
      product,
      quantity: product.quantity,
      variant: product.id,
    })),
  ].sort((a, b) => (a.product.unit_price ?? Infinity) - (b.product.unit_price ?? Infinity));
}

/** What an item takes this time: its choices with a number. */
export function takenChoices(item: Item): Choice[] {
  return choices(item).filter((choice) => choice.quantity > 0);
}

/** How many products an item takes, all its choices together. */
export function itemCount(item: Item): number {
  return takenChoices(item).reduce((count, choice) => count + choice.quantity, 0);
}

/** What an item costs, without what is out of stock: that does not go in the cart. */
export function itemPrice(item: Item): number {
  return takenChoices(item)
    .filter((choice) => choice.product.available !== false)
    .reduce((total, choice) => total + (priceOf(choice.product, choice.quantity) ?? 0), 0);
}

/**
 * "2 × 160 g, 1 × 750 g": what an item takes, named by what tells apart the
 * choices taken; one alone, by what tells it apart from the others.
 */
export function mixLabel(item: Item): string {
  const mix = takenChoices(item);
  const apart = (mix.length > 1 ? mix : choices(item)).map((choice) => choice.product);

  return mix
    .map((choice) => `${choice.quantity} × ${choiceLabel(choice.product, apart)}`)
    .join(", ");
}

/** What was just asked of an item. */
export interface Asked {
  selected: boolean;
  quantity: number;
  /** The number of its variants, by id. */
  variants: Record<string, number>;
}

/** What is asked of an item now, from what it is and the change. */
export function asking(item: Item, changes: Partial<Asked>): Asked {
  const variants = Object.fromEntries(
    item.variants.map((variant) => [variant.id, variant.quantity]),
  );

  return {
    selected: item.selected,
    quantity: taken(item).quantity,
    ...changes,
    variants: { ...variants, ...changes.variants },
  };
}

/** The items as they were asked to be, before the answer comes back. */
export function withAsked(items: Item[], asked: ReadonlyMap<string, Asked>): Item[] {
  return items.map((item) => {
    const wanted = asked.get(item.product_id);

    if (!wanted) {
      return item;
    }

    const { selected, quantity } = wanted;
    const variants = item.variants.map((variant) => ({
      ...variant,
      quantity: wanted.variants[variant.id] ?? variant.quantity,
    }));

    return item.swap
      ? { ...item, selected, variants, swap: { ...item.swap, quantity } }
      : { ...item, selected, variants, quantity };
  });
}

/**
 * What a press on plus or minus asks for, on the item's own product or on one of
 * its variants. Taking off the last one taken unticks the item: it keeps its
 * numbers, and the plus takes it again with them.
 */
export function stepped(item: Item, change: number, variant: string | null = null): Partial<Asked> {
  const before =
    variant === null
      ? taken(item).quantity
      : (item.variants.find((one) => one.id === variant)?.quantity ?? 0);
  const next = Math.max(0, before + change);

  if (!item.selected || itemCount(item) - before + next <= 0) {
    return { selected: change > 0 };
  }

  return variant === null ? { quantity: next } : { variants: { [variant]: next } };
}

export function selectedItems(items: Item[]): Item[] {
  return items.filter((item) => item.selected);
}

/** Ticked, and something of it in stock as far as is known: what goes in the cart. */
export function buyableItems(items: Item[]): Item[] {
  return selectedItems(items).filter((item) =>
    takenChoices(item).some((choice) => choice.product.available !== false),
  );
}

export function listTotal(items: Item[]): number {
  return buyableItems(items).reduce((total, item) => total + itemPrice(item), 0);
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
/** A text's words, accents and case aside, between spaces: as `hiding.py` does. */
function words(text: string): string {
  const plain = text.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase();

  return ` ${(plain.match(/[\p{L}\p{N}]+/gu) ?? []).join(" ")} `;
}

/** Whether a name holds these words, in this order, whole. */
export function hasWords(name: string, wanted: string): boolean {
  const looked = words(wanted);

  return looked.trim() !== "" && words(name).includes(looked);
}

/** The brand a name most likely starts with: its first capitalised words, « La Laitière ». */
export function brandOf(name: string): string {
  const all = name.trim().split(/\s+/);
  const end = all.findIndex((word, index) => index > 0 && !/^\p{Lu}/u.test(word));

  return all.slice(0, end === -1 ? all.length : end).join(" ");
}

/** The words with one more, unless it is there already: « tic tac » is « Tic Tac ». */
export function withWord(hiding: Hiding, word: string): Hiding {
  const added = word.trim();
  const known = hiding.words.some((one) => hasWords(one, added) && hasWords(added, one));

  return !added || known ? hiding : { ...hiding, words: [...hiding.words, added] };
}

/** Why a product is hidden: the word, the aisle or the section; never one of the list. */
export function hiddenBy(product: Product, state: State): string | null {
  const { aisles, sections, words: hidden } = state.hiding;

  if (state.items.some((item) => item.product_id === product.id)) {
    return null;
  }

  const word = hidden.find((one) => hasWords(product.name, one));

  if (word !== undefined) {
    return word;
  }

  const place = product.place ?? state.places[product.id];

  if (!place) {
    return null;
  }

  if (aisles.includes(place[0])) {
    return state.aisles.find((aisle) => aisle.id === place[0])?.name ?? place[0];
  }

  return sections.find((section) => section.id === place[1])?.name ?? null;
}

export interface Sorted {
  shown: Product[];
  notVegetarian: Product[];
  /** By an aisle, a section or a word: the household's own choice comes first. */
  hidden: Product[];
}

/** What to show, and what is put aside, in its own sections. */
export function sorted(products: Product[], state: State): Sorted {
  const found: Sorted = { shown: [], notVegetarian: [], hidden: [] };

  for (const product of products) {
    if (hiddenBy(product, state) !== null) {
      found.hidden.push(product);
    } else if (kindOf(product, state) !== null) {
      found.notVegetarian.push(product);
    } else {
      found.shown.push(product);
    }
  }

  return found;
}

/**
 * The sizes of a product together: Picnic names them alike. In the order of the
 * first one met, each group the cheapest first.
 */
export function grouped(products: Product[]): Product[][] {
  const groups = new Map<string, Product[]>();

  for (const product of products) {
    const group = groups.get(product.name);

    if (group) {
      group.push(product);
    } else {
      groups.set(product.name, [product]);
    }
  }

  return [...groups.values()].map((group) =>
    [...group].sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity)),
  );
}

/**
 * What tells a choice apart from the others: the words of its name the others do
 * not all have, and its size when the sizes differ. "Président · 200 g", "Coco".
 */
export function choiceLabel(product: Product, all: Product[]): string {
  const key = (word: string) => words(word).trim();
  const common = new Set(
    product.name
      .split(/\s+/)
      .map(key)
      .filter((word) => all.every((other) => words(other.name).includes(` ${word} `))),
  );
  const own = product.name
    .split(/\s+/)
    .filter((word) => key(word) && !common.has(key(word)))
    .join(" ");
  const sizes = new Set(all.map((other) => other.unit_quantity));
  const label = [
    own.charAt(0).toUpperCase() + own.slice(1),
    !own || sizes.size > 1 ? product.unit_quantity : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return label || product.name;
}

/** Several lists put aside together. */
export function joined(...all: Sorted[]): Sorted {
  return {
    shown: all.flatMap((one) => one.shown),
    notVegetarian: all.flatMap((one) => one.notVegetarian),
    hidden: all.flatMap((one) => one.hidden),
  };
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
