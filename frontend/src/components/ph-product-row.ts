import { mdiPlus, mdiStar } from "@mdi/js";
import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";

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
    `,
  ];

  protected render() {
    const { busy, format, localize, state } = this.ctx;
    const product = this.product;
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
    `;
  }

  private async toggle(listed: boolean) {
    const { api, localize, notify, run } = this.ctx;
    const { id, name } = this.product;

    if ((await run(id, () => (listed ? api.remove(id) : api.add(id)))) && !listed) {
      notify(localize("added_to_list", { name }));
    }
  }

  private addToCart = async () => {
    const { api, localize, notify, run } = this.ctx;
    const { id, name } = this.product;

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
