import { mdiStar, mdiStarOutline } from "@mdi/js";
import { LitElement, css, html, type PropertyValues } from "lit";
import { customElement, property } from "lit/decorators.js";

import {
  details,
  icon,
  kindChip,
  newChip,
  photo,
  promotionChip,
  stockChip,
} from "../components/parts";
import "../components/ph-dialog";
import "../components/ph-product-sheet";
import type { Context } from "../context";
import { sharedStyles } from "../styles";
import type { Product } from "../types";

/** A product of the catalogue and its sheet: keep it, or put it in the cart. */
@customElement("ph-product-dialog")
export class PhProductDialog extends LitElement {
  @property({ attribute: false }) public ctx!: Context;

  @property({ attribute: false }) public product!: Product;

  public static styles = [
    sharedStyles,
    css`
      .row {
        min-height: 84px;
        padding: 8px 0;
      }

      .actions {
        display: flex;
        justify-content: space-between;
        gap: 8px;
      }

      .actions .button {
        gap: 8px;
        min-height: 48px;
        border-radius: 24px;
      }
    `,
  ];

  /** An alternative opened from the sheet starts at its top. */
  protected updated(changed: PropertyValues<this>) {
    if (changed.get("product")) {
      this.renderRoot
        .querySelector("ph-dialog")
        ?.shadowRoot?.querySelector(".content")
        ?.scrollTo(0, 0);
    }
  }

  protected render() {
    const { busy, format, localize, state } = this.ctx;
    const product = this.product;
    const listed = state.items.some((item) => item.product_id === product.id);

    return html`
      <ph-dialog .heading=${localize("sheet")} .closeLabel=${localize("close")}>
        <div class="row">
          ${photo(product.image_url, "large")}
          <div class="grow">
            <div class="name two">${product.name}</div>
            ${details(product, format)}
            <div class="muted">${format.unitPrice(product)}</div>
            ${promotionChip(product, format)} ${newChip(product, localize)}
            ${stockChip(product, localize)} ${kindChip(product, this.ctx)}
          </div>
        </div>
        <ph-product-sheet .ctx=${this.ctx} .productId=${product.id}></ph-product-sheet>
        <div slot="actions" class="actions">
          <button
            class="button soft"
            aria-pressed=${listed ? "true" : "false"}
            ?disabled=${busy.has(product.id)}
            @click=${() => this.toggle(listed)}
          >
            ${icon(listed ? mdiStar : mdiStarOutline, 20)}${localize(listed ? "kept" : "keep")}
          </button>
          <button
            class="button"
            ?disabled=${busy.has(product.id) || product.available === false}
            @click=${this.addToCart}
          >
            ${localize("add_to_cart")}
          </button>
        </div>
      </ph-dialog>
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
    "ph-product-dialog": PhProductDialog;
  }
}
