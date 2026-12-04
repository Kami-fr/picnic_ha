import { LitElement, html, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";

import "../components/ph-product-row";
import type { Context } from "../context";
import { sharedStyles } from "../styles";
import type { NewProducts, Product } from "../types";

/** The new products: those of the list's sections, then those on promotion. */
@customElement("ph-new-view")
export class PhNewView extends LitElement {
  @property({ attribute: false }) public ctx!: Context;

  @state() private products?: NewProducts;

  /** The reading the products on screen come from. */
  private readAt?: string | null;

  public static styles = sharedStyles;

  protected willUpdate(changed: PropertyValues<this>): void {
    if (changed.has("ctx") && this.readAt !== this.ctx.state.refreshed_at) {
      this.readAt = this.ctx.state.refreshed_at;
      void this.load();
    }
  }

  private async load() {
    // Its own key: a second reading must not be taken for a double tap.
    await this.ctx.run(`new ${this.readAt}`, async () => {
      this.products = await this.ctx.api.newProducts();
    });
  }

  protected render() {
    const { localize, state } = this.ctx;
    const { sections = [], promotions = [] } = this.products ?? {};

    if (sections.length + promotions.length === 0) {
      return html`<div class="empty">
        ${localize(state.refreshing || !this.products ? "loading" : "new_none")}
      </div>`;
    }

    return html`
      ${this.renderProducts(localize("new_in_sections"), sections)}
      ${this.renderProducts(localize("new_on_promotion"), promotions)}
    `;
  }

  private renderProducts(title: string, products: Product[]) {
    return products.length
      ? html`<div class="section">${title} · ${products.length}</div>
          <div class="card">
            ${repeat(
              products,
              (product) => product.id,
              (product) =>
                html`<ph-product-row .ctx=${this.ctx} .product=${product}></ph-product-row>`,
            )}
          </div>`
      : nothing;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "ph-new-view": PhNewView;
  }
}
