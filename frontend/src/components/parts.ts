import { html, nothing, svg, type TemplateResult } from "lit";

import type { Formatter } from "../services/format";
import type { Localizer } from "../services/localize";
import type { Product } from "../types";

/** A Material Design icon, drawn from its path. */
export function icon(path: string, size = 24): TemplateResult {
  return html`<svg width=${size} height=${size} viewBox="0 0 24 24" aria-hidden="true">
    ${svg`<path d=${path}></path>`}
  </svg>`;
}

/** A product's picture; an empty place of the same size without one. */
export function photo(
  url: string | null | undefined,
  size: "" | "small" | "large" = "",
): TemplateResult {
  return html`<div class="photo ${size}">
    ${url ? html`<img src=${url} alt="" loading="lazy" decoding="async" />` : nothing}
  </div>`;
}

/** The price, after the one it replaces if Picnic says it. */
export function price(product: Product, format: Formatter): TemplateResult {
  return html`${product.promotion !== null && product.old_price !== null
    ? html`<s>${format.money(product.old_price)}</s> `
    : nothing}${format.money(product.price)}`;
}

/** "250 g · 4,29 €" */
export function details(product: Product, format: Formatter): TemplateResult {
  // Wraps rather than cuts: the price is at the end, and it is what matters.
  return html`<div class="muted">
    ${product.unit_quantity ? `${product.unit_quantity} · ` : nothing}<span class="price"
      >${price(product, format)}</span
    >
  </div>`;
}

export function promotionChip(
  product: Product,
  format: Formatter,
): TemplateResult | typeof nothing {
  const text = product.promotion === null ? null : format.promotion(product);

  return text === null ? nothing : html`<span class="chip">${text}</span>`;
}

export function newChip(product: Product, localize: Localizer): TemplateResult | typeof nothing {
  return product.new ? html`<span class="chip">${localize("new_product")}</span>` : nothing;
}

export function stockChip(product: Product, localize: Localizer): TemplateResult | typeof nothing {
  return product.available === false
    ? html`<span class="chip missing">${localize("out_of_stock")}</span>`
    : nothing;
}
