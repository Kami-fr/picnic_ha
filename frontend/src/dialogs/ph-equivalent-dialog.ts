import { LitElement, css, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";

import { photo, promotionChip } from "../components/parts";
import "../components/ph-dialog";
import type { Context } from "../context";
import { priceOf } from "../services/list";
import { sharedStyles } from "../styles";
import type { Choice, Item, Product } from "../types";

/** The usual product and the cheaper one, side by side: once, always or never. */
@customElement("ph-equivalent-dialog")
export class PhEquivalentDialog extends LitElement {
  @property({ attribute: false }) public ctx!: Context;

  @property({ attribute: false }) public item!: Item;

  public static styles = [
    sharedStyles,
    css`
      .row {
        min-height: 84px;
        padding: 8px 0;
      }

      .sum {
        text-align: right;
        flex: none;
      }

      .actions {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }

      .actions .button {
        min-height: 48px;
        border-radius: 24px;
      }

      .wide {
        grid-column: 1 / -1;
      }
    `,
  ];

  protected render() {
    const { format, localize } = this.ctx;
    const equivalent = this.item.equivalent;

    if (!equivalent) {
      return nothing;
    }

    return html`
      <ph-dialog .heading=${this.item.name} .closeLabel=${localize("close")}>
        <div class="section">${localize("in_my_list")}</div>
        ${this.renderProduct(this.item.product, this.item.quantity)}
        <div class="section">${localize("cheaper")}</div>
        ${this.renderProduct(
          equivalent.product,
          equivalent.quantity,
          equivalent.saving !== null && equivalent.saving > 0
            ? format.less(equivalent.saving)
            : `${format.percentLess(equivalent.percent)}/${equivalent.product.unit}`,
        )}
        <div slot="actions" class="actions">
          <button class="button soft" @click=${() => this.choose("always")}>
            ${localize("each_time")}
          </button>
          <button class="button" @click=${() => this.choose("once")}>${localize("once")}</button>
          <button class="button quiet wide" @click=${() => this.choose("never")}>
            ${localize("never")}
          </button>
        </div>
      </ph-dialog>
    `;
  }

  private renderProduct(product: Product, quantity: number, gain = "") {
    const { format, localize } = this.ctx;
    const contents = [product.unit_quantity, format.unitPrice(product)].filter(Boolean);

    return html`
      <div class="row">
        ${photo(product.image_url, "large")}
        <div class="grow">
          <div class="name two">${quantity > 1 ? `${quantity} × ` : ""}${product.name}</div>
          <div class="muted">${contents.join(" · ")}</div>
          ${promotionChip(product, format)}
        </div>
        <div class="sum">
          <div class="name">${format.money(priceOf(product, quantity))}</div>
          ${gain ? html`<div class="muted">${gain}</div>` : nothing}
          ${product.promotion !== null && product.old_price !== null
            ? html`<div class="muted">
                ${localize("usually", { amount: format.money(product.old_price) })}
              </div>`
            : nothing}
        </div>
      </div>
    `;
  }

  private async choose(choice: Choice) {
    const { api, close, run } = this.ctx;
    const other = this.item.equivalent!.product.id;

    if (await run("equivalent", () => api.choose(this.item.product_id, other, choice))) {
      close();
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "ph-equivalent-dialog": PhEquivalentDialog;
  }
}
