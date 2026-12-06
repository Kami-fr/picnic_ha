import { describe, expect, it } from "vitest";

import { Formatter } from "../src/services/format";
import {
  buyableItems,
  brandOf,
  byAisle,
  chosenSlot,
  cheaperOnPromotion,
  choiceLabel,
  choices,
  grouped,
  hasWords,
  hiddenBy,
  joined,
  listTotal,
  asking,
  itemCount,
  itemPrice,
  mixLabel,
  kindOf,
  onPromotion,
  priceOf,
  selectedSlot,
  slotDays,
  sorted,
  stepped,
  withAsked,
  withWord,
} from "../src/services/list";
import { LANGUAGES, counted, errorText, localizer } from "../src/services/localize";
import type { Item, Product, Slot, State } from "../src/types";

function product(id: string, price: number | null, more: Partial<Product> = {}): Product {
  return {
    id,
    name: id,
    price,
    price_ranges: [],
    old_price: null,
    promotion: null,
    unit_quantity: null,
    unit_price: null,
    unit: null,
    available: null,
    new: false,
    not_vegetarian: null,
    place: null,
    image_url: null,
    ...more,
  };
}

function item(id: string, price: number | null, more: Partial<Item> = {}): Item {
  return {
    product_id: id,
    name: id,
    quantity: 1,
    selected: true,
    aisle_id: null,
    product: product(id, price),
    swap: null,
    equivalent: null,
    out_of_stock: false,
    substitutes: [],
    variants: [],
    formats: [],
    proposal: null,
    last_purchase: null,
    ...more,
  };
}

function slot(id: string, start: string, end: string): Slot {
  return { id, start, end, cut_off: null, available: true, minimum: 5000 };
}

/** Intl puts narrow and non-breaking spaces where a person types a plain one. */
const plain = (text: string) => text.replace(/[\xa0\u{202f}]/gu, " ");

const fr = new Formatter("fr", "Europe/Paris");

describe("the list", () => {
  it("adds up what is ticked, swaps and lower prices included", () => {
    const pasta = product("pasta", 165, { price_ranges: [[2, 159]] });

    expect(priceOf(pasta, 1)).toBe(165);
    expect(priceOf(pasta, 3)).toBe(477);
    expect(priceOf(product("x", null), 2)).toBeNull();
    expect(
      listTotal([
        item("milk", 109, { quantity: 2 }),
        item("eggs", 375, { selected: false }),
        item("coffee", 429, {
          swap: { quantity: 1, product: product("other", 342), for_stock: false },
        }),
        item("unknown", null),
      ]),
    ).toBe(218 + 342);
  });

  it("leaves out what is out of stock", () => {
    const items = [
      item("milk", 109),
      item("yogurt", 175, {
        out_of_stock: true,
        product: product("yogurt", 175, { available: false }),
      }),
      item("eggs", 375, { selected: false }),
    ];

    expect(buyableItems(items).map((found) => found.name)).toEqual(["milk"]);
    expect(listTotal(items)).toBe(109);
  });

  it("follows the order of the shop, strays last", () => {
    const aisles = [
      { id: "1", name: "Fruits" },
      { id: "2", name: "Dairy" },
      { id: "3", name: "Pets" },
    ];
    const groups = byAisle(
      [
        item("milk", 1, { aisle_id: "2" }),
        item("new", 1),
        item("banana", 1, { aisle_id: "1" }),
        item("gone", 1, { aisle_id: "99" }),
      ],
      aisles,
    );

    expect(groups.map((group) => [group.aisle?.name, group.items.map((i) => i.name)])).toEqual([
      ["Fruits", ["banana"]],
      ["Dairy", ["milk"]],
      [undefined, ["new", "gone"]],
    ]);
  });

  it("tells a promotion on a product from a promotion on its equivalent", () => {
    const sale = product("sale", 342, { promotion: "-30%", old_price: 489 });
    const equivalent = { product: sale, quantity: 1, saving: 87, percent: 20 };
    const mine = item("a", 1, { product: sale });
    const other = item("b", 1, { equivalent });
    const cheap = item("c", 1, { equivalent: { ...equivalent, product: product("d", 1) } });

    expect(onPromotion([mine, other, cheap])).toEqual([mine]);
    expect(cheaperOnPromotion([mine, other, cheap])).toEqual([other]);
  });
});

describe("what was just asked", () => {
  it("counts every press of a quick series", () => {
    let items = [item("milk", 109, { quantity: 2 })];

    for (const change of [1, 1, 1, -1]) {
      items = withAsked(items, new Map([["milk", asking(items[0], stepped(items[0], change))]]));
    }

    expect(items[0].quantity).toBe(4);
  });

  it("changes the number of the swap when there is one", () => {
    const swap = { quantity: 1, product: product("other", 342), for_stock: false };
    const [changed, untouched] = withAsked(
      [item("coffee", 429, { swap }), item("milk", 109)],
      new Map([["coffee", { selected: true, quantity: 3, variants: {} }]]),
    );

    expect([changed.quantity, changed.swap?.quantity]).toEqual([1, 3]);
    expect(untouched.quantity).toBe(1);
  });

  it("unticks at zero, and ticks again with the number kept", () => {
    expect(stepped(item("milk", 109), -1)).toEqual({ selected: false });
    expect(stepped(item("milk", 109, { quantity: 3, selected: false }), 1)).toEqual({
      selected: true,
    });
  });

  it("steps each variant on its own, down to 0, the item unticked at the last one", () => {
    const big = { ...product("big", 849), quantity: 1 };
    let cheese = item("small", 179, { quantity: 2, variants: [big] });

    expect(stepped(cheese, 1, "big")).toEqual({ variants: { big: 2 } });
    expect(stepped(cheese, -1, "big")).toEqual({ variants: { big: 0 } });
    expect(stepped(cheese, -2)).toEqual({ quantity: 0 });

    cheese = withAsked([cheese], new Map([["small", asking(cheese, { quantity: 0 })]]))[0];
    expect([cheese.quantity, cheese.variants[0].quantity, itemCount(cheese)]).toEqual([0, 1, 1]);
    expect(stepped(cheese, -1, "big")).toEqual({ selected: false });
    expect(asking(cheese, { variants: { big: 3 } }).variants).toEqual({ big: 3 });
  });
});

describe("several variants at once", () => {
  const small = product("Emmental râpé", 179, { unit_quantity: "160 g", unit_price: 11.19 });
  const size = (id: string, price: number, unit_quantity: string, unit_price: number) =>
    product("Emmental râpé", price, { id, unit_quantity, unit_price });
  const big = { ...size("big", 849, "750 g", 11.32), quantity: 1 };
  const thin = { ...size("thin", 239, "3 x 70 g", 11.38), quantity: 0 };

  it("names the mix, adds it up and counts it", () => {
    const cheese = item("small", 179, { product: small, quantity: 2, variants: [big, thin] });

    expect(mixLabel(cheese)).toBe("2 × 160 g, 1 × 750 g");
    const president = { ...product("Président emmental râpé", 205, { id: "p" }), quantity: 0 };
    const brands = item("small", 179, { product: small, variants: [big, president] });
    expect(mixLabel(brands)).toBe("1 × 160 g, 1 × 750 g");
    expect(mixLabel({ ...brands, variants: [president] })).toBe("1 × 160 g");
    expect([itemCount(cheese), itemPrice(cheese)]).toEqual([3, 2 * 179 + 849]);
    expect(listTotal([cheese])).toBe(2 * 179 + 849);
  });

  it("leaves out a variant out of stock, the rest still going in", () => {
    const missing = { ...big, available: false };
    const cheese = item("small", 179, { product: small, variants: [missing] });

    expect([itemPrice(cheese), buyableItems([cheese]).length]).toEqual([179, 1]);
    const only = item("small", 179, { product: small, quantity: 0, variants: [missing] });
    expect(buyableItems([only])).toEqual([]);
  });
});

describe("the per unit difference", () => {
  it("writes it with a plus and its unit", () => {
    expect(plain(fr.unitDifference(0.94, "kg"))).toBe("+0,94 €/kg");
  });
});

describe("formats", () => {
  it("writes prices the French way", () => {
    expect(plain(fr.money(1881))).toBe("18,81 €");
    expect(fr.money(null)).toBe("");
    expect(plain(fr.round(5000))).toBe("50 €");
    expect(plain(fr.round(4990))).toBe("49,90 €");
    expect(plain(fr.less(87))).toBe("−0,87 €");
    expect(plain(fr.percentLess(33))).toBe("−33 %");
    expect(plain(fr.unitPrice(product("x", 1, { unit_price: 17.16, unit: "kg" })))).toBe(
      "17,16 €/kg",
    );
    expect(fr.unitPrice(product("x", 1))).toBe("");
  });

  it("works a promotion out when it can, quotes it otherwise", () => {
    const sale = { promotion: "34% réduction", old_price: 299 };

    expect(plain(fr.promotion(product("x", 197, sale))!)).toBe("−34 %");
    expect(fr.promotion(product("x", 175, { promotion: "2+1 offert" }))).toBe("2+1 offert");
    expect(fr.promotion(product("x", 175))).toBeNull();
  });

  it("shows the hours of the house, whatever the browser's", () => {
    const late = slot("a", "2026-12-08T19:50:00+01:00", "2026-12-08T21:40:00+01:00");

    expect(fr.window(late)).toBe("19:50 – 21:40");
    expect(fr.duration(late)).toBe("1 h 50");
    expect(new Formatter("en", "Europe/Paris").time(late.start)).toMatch(/^7:50\sPM$/);
    expect(fr.time("2026-12-08T08:05:00+01:00")).toBe("8:05");
    expect(fr.day(late.start)).toBe("mar. 8 déc.");
    expect(fr.weekdayAndTime("2026-12-07T23:00:00+01:00")).toBe("lundi 23:00");
    expect(new Formatter("de", "Europe/Paris").dayNumber(late.start)).toBe("8");
  });

  it("groups slots by the day they start on", () => {
    const days = slotDays(
      [
        slot("b", "2026-12-08T19:50:00+01:00", "2026-12-08T20:50:00+01:00"),
        slot("c", "2026-12-09T00:10:00+01:00", "2026-12-09T01:10:00+01:00"),
        slot("a", "2026-12-08T14:10:00+01:00", "2026-12-08T15:10:00+01:00"),
      ],
      fr,
    );

    expect(days.map((day) => [day.key, day.slots.map((found) => found.id)])).toEqual([
      ["2026-12-08", ["a", "b"]],
      ["2026-12-09", ["c"]],
    ]);
  });
});

describe("the slot", () => {
  it("is not chosen when Picnic only puts it forward", () => {
    const found = slot("a", "2026-12-08T19:50:00+01:00", "2026-12-08T20:50:00+01:00");
    const state = (slot_chosen: boolean): State => ({
      items: [],
      aisles: [],
      refreshed_at: null,
      refreshing: false,
      vegetarian: false,
      found: {},
      hiding: { aisles: [], sections: [], words: [] },
      version: "0.1.1",
      places: {},
      orders: [],
      cart: {
        total_count: 0,
        total_price: 0,
        total_savings: 0,
        articles: [],
        slots: [found],
        selected_slot_id: "a",
        slot_chosen,
      },
    });

    expect(selectedSlot(state(false))).toBe(found);
    expect(chosenSlot(state(false))).toBeUndefined();
    expect(chosenSlot(state(true))).toBe(found);
  });
});

describe("the vegetarian mode", () => {
  const ham = product("ham", 200, { not_vegetarian: "meat" });
  const pizza = product("pizza", 300);
  const milk = product("milk", 100);
  const state = (vegetarian: boolean | null): State => ({
    items: [],
    aisles: [],
    cart: null,
    orders: [],
    refreshed_at: null,
    refreshing: false,
    vegetarian,
    found: { pizza: "fish" },
    hiding: { aisles: [], sections: [], words: [] },
      version: "0.1.1",
    places: {},
  });

  it("knows what came with the product, and what was found since", () => {
    expect([ham, pizza, milk].map((one) => kindOf(one, state(true)))).toEqual([
      "meat",
      "fish",
      null,
    ]);
    expect(kindOf(ham, state(false))).toBeNull();
    expect(kindOf(ham, state(null))).toBeNull();
  });

  it("puts them aside", () => {
    const all = [ham, milk, pizza];

    expect(sorted(all, state(true))).toEqual({
      shown: [milk],
      notVegetarian: [ham, pizza],
      hidden: [],
    });
    expect(sorted(all, state(false))).toEqual({ shown: all, notVegetarian: [], hidden: [] });
  });
});

describe("hidden aisles, sections and words", () => {
  const beer = product("Bière blonde", 839, { place: ["590", "6000"] });
  const capsules = product("Capsules lungo", 499);
  const mints = product("Tic tac menthe", 219);
  const ham = product("Jambon", 200, { not_vegetarian: "meat", place: ["590", "6001"] });
  const apples = product("Pommes", 299, { place: ["580", "5800"] });
  const state = (more: Partial<State> = {}): State => ({
    items: [],
    aisles: [{ id: "590", name: "Vins, bières & apéritif" }],
    cart: null,
    orders: [],
    refreshed_at: null,
    refreshing: false,
    vegetarian: true,
    found: {},
    hiding: {
      aisles: ["590"],
      sections: [{ id: "6100", name: "Capsules", aisle_id: "582" }],
      words: ["Tic Tac"],
    },
    places: { "Capsules lungo": ["582", "6100"] },
    version: "0.1.1",
    ...more,
  });

  it("matches whole words, accents and case aside, as the integration does", () => {
    expect(hasWords("Tic-tac orange", "tic tac")).toBe(true);
    expect(hasWords("Crème brûlée", "creme brulee")).toBe(true);
    expect(hasWords("Tictac menthe", "Tic Tac")).toBe(false);
    expect(hasWords("Tic tac menthe", "ta")).toBe(false);
    expect(hasWords("Tic tac menthe", " ")).toBe(false);
  });

  it("says why, from the product or from what was read since", () => {
    expect([beer, capsules, mints, apples].map((one) => hiddenBy(one, state()))).toEqual([
      "Vins, bières & apéritif",
      "Capsules",
      "Tic Tac",
      null,
    ]);
  });

  it("never hides a product of the list", () => {
    const listed = state({ items: [item("Tic tac menthe", 219)] });

    expect(hiddenBy(mints, listed)).toBeNull();
  });

  it("puts the household's choice before the vegetarian mode", () => {
    const found = sorted([apples, ham, beer, mints], state());

    expect(found).toEqual({ shown: [apples], notVegetarian: [], hidden: [ham, beer, mints] });
    expect(joined(found, sorted([capsules], state())).hidden).toHaveLength(4);
  });

  it("guesses the brand from the first capitalised words", () => {
    expect(brandOf("La Laitière crèmes dessert chocolat")).toBe("La Laitière");
    expect(brandOf("Fleury Michon lentilles corail")).toBe("Fleury Michon");
    expect(brandOf("Montorsi jambon speck")).toBe("Montorsi");
    expect(brandOf("Tic tac menthe")).toBe("Tic");
    expect(brandOf("Lait")).toBe("Lait");
  });

  it("adds a word once", () => {
    const hiding = state().hiding;

    expect(withWord(hiding, " tic TAC ")).toBe(hiding);
    expect(withWord(hiding, "  ")).toBe(hiding);
    expect(withWord(hiding, "Tassimo ").words).toEqual(["Tic Tac", "Tassimo"]);
  });
});

describe("variants and sizes", () => {
  it("groups the sizes Picnic names alike, the cheapest first", () => {
    const small = product("Emmental", 179, { unit_quantity: "160 g" });
    const big = product("Emmental", 849, { unit_quantity: "750 g", id: "big" });
    const other = product("Comté", 300);

    expect(grouped([big, other, small])).toEqual([[small, big], [other]]);
  });

  it("names a choice by what tells it apart", () => {
    const small = product("Entremont emmental râpé", 179, { unit_quantity: "160 g" });
    const big = product("Entremont emmental râpé", 849, { unit_quantity: "750 g", id: "big" });
    const other = product("Président emmental râpé", 205, { unit_quantity: "200 g", id: "p" });
    const sizes = [small, big, other];

    expect(sizes.map((one) => choiceLabel(one, sizes))).toEqual([
      "Entremont · 160 g",
      "Entremont · 750 g",
      "Président · 200 g",
    ]);

    const coco = product("Pâturages yaourts onctueux coco", 229, { unit_quantity: "8 x 125 g" });
    const fraise = product("Pâturages yaourts onctueux fraise", 199, {
      unit_quantity: "8 x 125 g",
      id: "f",
    });

    expect([coco, fraise].map((one) => choiceLabel(one, [coco, fraise]))).toEqual([
      "Coco",
      "Fraise",
    ]);
    expect(choiceLabel(small, [small, big])).toBe("160 g");
  });

  it("puts an item's choices the cheapest per unit first", () => {
    const usual = product("usual", 179, { unit_price: 11.19 });
    const big = { ...product("big", 849, { unit_price: 11.32 }), quantity: 0 };
    const promo = { ...product("promo", 500, { unit_price: 9.5 }), quantity: 2 };

    expect(
      choices(item("usual", 179, { product: usual, variants: [big, promo] })).map((one) => [
        one.product.id,
        one.quantity,
        one.variant,
      ]),
    ).toEqual([
      ["promo", 2, "promo"],
      ["usual", 1, null],
      ["big", 0, "big"],
    ]);
  });
});

describe("texts", () => {
  it("has the same placeholders in every language", () => {
    const holes = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();

    for (const texts of Object.values(LANGUAGES)) {
      for (const [key, text] of Object.entries(LANGUAGES.en)) {
        expect(holes(texts[key as keyof typeof texts]), key).toEqual(holes(text));
      }
    }
  });

  it("counts, and falls back to English", () => {
    expect(counted(localizer("fr"), "fr", "products", 0)).toBe("0 produit");
    expect(counted(localizer("fr-FR"), "fr-FR", "products", 8)).toBe("8 produits");
    expect(counted(localizer("pl"), "pl", "products", 1)).toBe("1 product");
  });

  it("names the errors it knows", () => {
    const localize = localizer("en");

    expect(errorText(localize, { code: "rate_limited" })).toContain("slow down");
    expect(errorText(localize, new Error("x"))).toBe(localize("error_other"));
    expect(errorText(localize, undefined)).toBe(localize("error_other"));
  });
});

describe("the last purchase", () => {
  const now = Date.parse("2026-12-05T08:00:00+01:00");

  it("counts days at home, not hours", () => {
    expect(fr.daysSince("2026-12-05T00:30:00+01:00", now)).toBe(0);
    // Late in the evening at home, already the next day in UTC.
    expect(fr.daysSince("2026-12-04T23:30:00+01:00", now)).toBe(1);
    expect(fr.daysSince("2026-11-20T19:50:00+01:00", now)).toBe(15);
  });

  it("says the date and how long ago", () => {
    const localize = localizer("fr");
    const date = fr.shortDate("2026-11-20T19:50:00+01:00");
    const text = (days: number) =>
      plain(counted(localize, "fr", "last_purchase", days, { date }));

    expect(text(15)).toBe("Dernier achat le 20 nov., il y a 15 jours");
    expect(text(1)).toBe("Dernier achat le 20 nov., il y a 1 jour");
  });
});
