import { mdiPlus, mdiStar } from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import type { Context } from "../context";
import { sharedStyles } from "../styles";
import type { Product } from "../types";
import {
  details,
  hiddenChip,
  icon,
  kindChip,
  newChip,
  photo,
  promotionChip,
  stockChip,
} from "./parts";

/** A product of the catalogue: the star keeps it, the plus puts it in the cart. */
@customElement("ph-product-row")
export class PhProductRow extends LitElement {
  @property({ attribute: false }) public ctx!: Context;

  @property({ attribute: false }) public product!: Product;

  /** The sizes of the same product, the cheapest first: one row for all of them. */
  @property({ attribute: false }) public formats: Product[] = [];

  @state() private chosen?: string;

  public static styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }

      .row,
      .open {
        min-height: 80px;
        gap: 10px;
      }

      .pills {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin: -6px 12px 10px 84px;
      }

      .pill {
        min-height: 32px;
        padding: 0 12px;
        border: none;
        border-radius: 16px;
        font: inherit;
        font-size: 13px;
        color: inherit;
        background: var(--ph-ground);
      }

      .pill[aria-pressed="true"] {
        font-weight: 500;
        color: color-mix(in srgb, var(--ph-primary) 80%, var(--primary-text-color, #212121));
        background: var(--ph-tint);
      }
    `,
  ];

  protected render() {
    const { busy, format, localize, state } = this.ctx;
    const product = this.shown;
    const listed = state.items.some((item) => item.product_id === product.id);

    return html`
      <div class="row">
        <button
          class="open"
          aria-label=${localize("open_sheet", { name: product.name })}
          @click=${() => this.ctx.open({ kind: "product", product })}
        >
          ${photo(product.image_url, "large")}
          <div class="grow">
            <div class="name two">${product.name}</div>
            ${details(product, format)} ${promotionChip(product, format)}
            ${newChip(product, localize)} ${stockChip(product, localize)}
            ${kindChip(product, this.ctx)} ${hiddenChip(product, this.ctx)}
          </div>
        </button>
        <button
          class="round star ${listed ? "on" : ""}"
          aria-pressed=${listed ? "true" : "false"}
          aria-label="${localize(listed ? "remove_from_list" : "add_to_list")} : ${product.name}"
          ?disabled=${busy.has(product.id)}
          @click=${() => this.toggle(listed)}
        >
          ${icon(mdiStar, 20)}
        </button>
        <button
          class="round"
          aria-label="${localize("add_to_cart")} : ${product.name}"
          ?disabled=${busy.has(product.id) || product.available === false}
          @click=${this.addToCart}
        >
          ${icon(mdiPlus, 22)}
        </button>
      </div>
      ${this.formats.length > 1
        ? html`<div class="pills">
            ${this.formats.map(
              (format) => html`<button
                class="pill"
                aria-pressed=${format.id === product.id ? "true" : "false"}
                @click=${() => (this.chosen = format.id)}
              >
                ${format.unit_quantity ?? format.name}
              </button>`,
            )}
          </div>`
        : nothing}
    `;
  }

  /** The size chosen among the pills, the first one until then. */
  private get shown(): Product {
    return this.formats.find((format) => format.id === this.chosen) ?? this.product;
  }

  private async toggle(listed: boolean) {
    const { api, localize, notify, run } = this.ctx;
    const { id, name } = this.shown;

    if ((await run(id, () => (listed ? api.remove(id) : api.add(id)))) && !listed) {
      notify(localize("added_to_list", { name }));
    }
  }

  private addToCart = async () => {
    const { api, localize, notify, run } = this.ctx;
    const { id, name } = this.shown;

    if (await run(id, () => api.changeCart(id, 1))) {
      notify(localize("added_to_cart", { name }));
    }
  };
}

declare global {
  interface HTMLElementTagNameMap {
    "ph-product-row": PhProductRow;
  }
}
