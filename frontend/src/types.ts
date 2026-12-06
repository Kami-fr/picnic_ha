/** What the integration sends (see `websocket.py`). Money is in cents. */

/** What is not vegetarian in a product; `animal` is gelatine or animal fat. */
export type Kind = "meat" | "fish" | "animal";

export interface Product {
  id: string;
  name: string;
  price: number | null;
  /** Lower prices from a number of units on, as `[from, price]`. */
  price_ranges: [number, number][];
  old_price: number | null;
  /** The promotion in Picnic's own words: "2+1 offert". */
  promotion: string | null;
  unit_quantity: string | null;
  /** In euros per `unit`. */
  unit_price: number | null;
  unit: string | null;
  /** Null until a search was made: only a search tells. */
  available: boolean | null;
  new: boolean;
  /** Null when nothing is known of it: ingredients are read little by little. */
  not_vegetarian: Kind | null;
  /** Its aisle and section, once a page told them. */
  place: [string, string] | null;
  image_url: string | null;
}

/** A line of a table; `part` for a detail of the line above: "dont sucre". */
export interface SheetRow {
  name: string;
  value: string;
  part: boolean;
}

/** A folded section of a product's page: ingredients, nutrition facts… */
export interface SheetSection {
  title: string;
  paragraphs: string[];
  rows: SheetRow[];
}

/** What a product's page tells; texts keep Picnic's `**bold**` and line breaks. */
export interface ProductSheet {
  highlights: string[];
  description: string;
  contains: string[];
  may_contain: string[];
  sections: SheetSection[];
  /** Picnic's first alternatives. */
  alternatives: Product[];
  place: { aisle_id: string; section_id: string } | null;
  /** Large pictures, in the order of Picnic's gallery. */
  images: string[];
}

export interface NewProducts {
  sections: Product[];
  /** Picnic's other new products, in the order of its page. */
  others: Product[];
}

export interface Equivalent {
  product: Product;
  quantity: number;
  /** Only when both come to the same amount. */
  saving: number | null;
  percent: number;
}

/** A variant of an item, and how many of it are taken: at 0, not this time. */
export interface Variant extends Product {
  quantity: number;
}

export interface Item {
  product_id: string;
  name: string;
  quantity: number;
  selected: boolean;
  aisle_id: string | null;
  product: Product;
  /** Taken this time instead of the usual product; `for_stock`, while it is missing. */
  swap: { quantity: number; product: Product; for_stock: boolean } | null;
  equivalent: Equivalent | null;
  /** What it would put in the cart is missing: it will not go in. */
  out_of_stock: boolean;
  /** In the order to try them. */
  substitutes: Product[];
  /** As good as its product: another size, another flavour; taken along with it or instead. */
  variants: Variant[];
  /** Other sizes Picnic sells of its product, not variants yet: the cheapest first. */
  formats: Product[];
  /** What could replace it now: a substitute (`chosen`) or the closest product. */
  proposal: { product: Product; quantity: number; chosen: boolean } | null;
  /** When a delivery last brought it, over the last year. */
  last_purchase: string | null;
}

export interface Aisle {
  id: string;
  name: string;
}

export interface Section extends Aisle {
  aisle_id: string;
}

/** What nobody in the house wants to see; never a product of the list. */
export interface Hiding {
  aisles: string[];
  sections: Section[];
  /** Whole words of the name, accents and case aside. */
  words: string[];
}

export interface Article {
  id: string;
  name: string;
  price: number | null;
  promotion: string | null;
  /** A gift: it cannot be changed. */
  fixed: boolean;
  quantity: number;
  unit_quantity: string | null;
  image_url: string | null;
  /** From what is known of the product, when it is. */
  unit_price: number | null;
  unit: string | null;
}

export interface Slot {
  id: string;
  start: string;
  end: string;
  cut_off: string | null;
  available: boolean;
  minimum: number | null;
}

export interface Cart {
  total_count: number | null;
  total_price: number | null;
  total_savings: number | null;
  articles: Article[];
  slots: Slot[];
  selected_slot_id: string | null;
  /** Picnic puts a slot forward until somebody chooses one. */
  slot_chosen: boolean;
}

/** A delivery ordered already, still to come. */
export interface Order {
  id: string;
  start: string;
  end: string;
  /** The arrival window Picnic announces on the day. */
  arrival_start: string | null;
  arrival_end: string | null;
  on_the_way: boolean;
}

export interface State {
  items: Item[];
  aisles: Aisle[];
  cart: Cart | null;
  /** The soonest first. */
  orders: Order[];
  refreshed_at: string | null;
  refreshing: boolean;
  /** Null in a shop where meat cannot be told. */
  vegetarian: boolean | null;
  /** What was found since, for products that are on the screen already. */
  found: Record<string, Kind>;
  hiding: Hiding;
  /** The integration's version Home Assistant loaded (manifest). */
  version: string;
  /** Where products stand, read since, for those on the screen already. */
  places: Record<string, [string, string]>;
}

export interface Line {
  id: string;
  name: string;
  quantity: number;
}

export interface FillResult {
  added: Line[];
  already_in_cart: Line[];
  not_added: Line[];
  out_of_stock: Line[];
}

export type Choice = "once" | "always" | "never";

/** The part of Home Assistant's `hass` object the panel touches. */
export interface HomeAssistant {
  language: string;
  locale?: { language: string };
  config: { time_zone: string };
  connection: {
    sendMessagePromise<T>(message: Record<string, unknown>): Promise<T>;
    subscribeMessage<T>(
      callback: (message: T) => void,
      message: Record<string, unknown>,
      options?: { resubscribe?: boolean },
    ): Promise<() => Promise<void>>;
    /** "ready": the connection is back after it was lost. */
    addEventListener(event: "ready", callback: () => void): void;
    removeEventListener(event: "ready", callback: () => void): void;
  };
}
