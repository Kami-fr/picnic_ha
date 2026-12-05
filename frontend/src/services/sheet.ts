import type { Article, Product } from "../types";

/** A piece of one of Picnic's texts, bold or not. */
export interface Piece {
  text: string;
  bold: boolean;
}

/** "Pâte **fine** et **croustillante**": the pieces, the bold ones marked. */
export function pieces(text: string): Piece[] {
  const parts = text.split("**");

  // A "**" left open is written as it is, not made bold to the end.
  if (parts.length % 2 === 0) {
    parts.push(`**${parts.pop()}`);
    parts.splice(-2, 2, parts.slice(-2).join(""));
  }

  return parts
    .map((part, index) => ({ text: part, bold: index % 2 === 1 }))
    .filter((piece) => piece.text !== "");
}

/** A line of the cart, as a product of the catalogue to open its sheet. */
export function articleProduct(article: Article): Product {
  return {
    id: article.id,
    name: article.name,
    price: article.price,
    price_ranges: [],
    old_price: null,
    promotion: null,
    unit_quantity: article.unit_quantity,
    unit_price: article.unit_price,
    unit: article.unit,
    available: null,
    new: false,
    not_vegetarian: null,
    place: null,
    image_url: article.image_url,
  };
}
