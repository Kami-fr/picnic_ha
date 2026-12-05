import { html, nothing, svg, type TemplateResult } from "lit";

import type { Context } from "../context";
import type { Formatter } from "../services/format";
import { hiddenBy, kindOf, type Sorted } from "../services/list";
import { counted, type Localizer } from "../services/localize";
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
  const unit = format.unitPrice(product);

  // Wraps rather than cuts: the price is at the end, and it is what matters.
  return html`<div class="muted">
      ${product.unit_quantity ? `${product.unit_quantity} · ` : nothing}<span class="price"
        >${price(product, format)}</span
      >
    </div>
    ${unit ? html`<div class="muted">${unit}</div>` : nothing}`;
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

/** Meat or fish, while the vegetarian mode is on. */
export function kindChip(
  product: Product,
  { localize, state }: Context,
): TemplateResult | typeof nothing {
  const kind = kindOf(product, state);

  return kind === null
    ? nothing
    : html`<span class="chip missing">${localize(`kind_${kind}`)}</span>`;
}

/** Why the household does not see it: the aisle, the section or the word. */
export function hiddenChip(
  product: Product,
  { state }: Context,
): TemplateResult | typeof nothing {
  const reason = hiddenBy(product, state);

  return reason === null ? nothing : html`<span class="chip missing">${reason}</span>`;
}

/** How many products are put aside, to show them in their sections or hide them again. */
export function hiddenLine(
  { notVegetarian, hidden }: Sorted,
  showAll: boolean,
  { format, localize }: Context,
  toggle: () => void,
): TemplateResult | typeof nothing {
  const count = notVegetarian.length + hidden.length;
  const why = !hidden.length
    ? "vegetarian"
    : notVegetarian.length
      ? "hidden_by_both"
      : "hidden_aisles";

  return count === 0
    ? nothing
    : html`<div class="card row hidden-line">
        <div class="grow">
          <div>${counted(localize, format.language, "hidden", count)}</div>
          <div class="muted">${localize(why)}</div>
        </div>
        <button class="button soft" aria-pressed=${showAll ? "true" : "false"} @click=${toggle}>
          ${localize(showAll ? "hide" : "show")}
        </button>
      </div>`;
}

/** What is put aside, once shown: the non vegetarian, then the household's own choice. */
export function hiddenSections(
  { notVegetarian, hidden }: Sorted,
  showAll: boolean,
  { localize }: Context,
  row: (product: Product) => TemplateResult,
): TemplateResult | typeof nothing {
  if (!showAll) {
    return nothing;
  }

  const section = (title: string, products: Product[]) =>
    products.length
      ? html`<div class="section">${title} · ${products.length}</div>
          <div class="card">${products.map(row)}</div>`
      : nothing;

  return html`${section(localize("not_vegetarian"), notVegetarian)}
  ${section(localize("hidden_aisles"), hidden)}`;
}
