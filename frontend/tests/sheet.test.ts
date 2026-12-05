import { describe, expect, it } from "vitest";

import { articleProduct, pieces } from "../src/services/sheet";

describe("the texts of a sheet", () => {
  it("marks what Picnic writes in bold", () => {
    expect(pieces("Pâte **fine** et **croustillante**")).toEqual([
      { text: "Pâte ", bold: false },
      { text: "fine", bold: true },
      { text: " et ", bold: false },
      { text: "croustillante", bold: true },
    ]);
    expect(pieces("**Frais** pendant 9 jours")).toEqual([
      { text: "Frais", bold: true },
      { text: " pendant 9 jours", bold: false },
    ]);
  });

  it("writes a bold left open as it is", () => {
    expect(pieces("Lait **bio et **français")).toEqual([
      { text: "Lait ", bold: false },
      { text: "bio et ", bold: true },
      { text: "français", bold: false },
    ]);
    expect(pieces("Prix **spécial")).toEqual([{ text: "Prix **spécial", bold: false }]);
    expect(pieces("")).toEqual([]);
  });

  it("opens a line of the cart as a product", () => {
    const product = articleProduct({
      id: "s1",
      name: "Lait",
      price: 109,
      promotion: "2+1 offert",
      fixed: false,
      quantity: 2,
      unit_quantity: "1 L",
      image_url: null,
      unit_price: 1.09,
      unit: "l",
    });

    expect([product.id, product.name, product.price, product.unit_quantity]).toEqual([
      "s1",
      "Lait",
      109,
      "1 L",
    ]);
    expect(product.promotion).toBeNull();
  });
});
