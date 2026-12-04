import { LitElement, html, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";

import { hiddenLine } from "../components/parts";
import "../components/ph-product-row";
import type { Context } from "../context";
import { sorted } from "../services/list";
import { sharedStyles } from "../styles";
import type { NewProducts, Product } from "../types";

/** The new products: those of the list's sections, then those on promotion. */
@customElement("ph-new-view")
export class PhNewView extends LitElement {
  @property({ attribute: false }) public ctx!: Context;

  @state() private products?: NewProducts;

  /** Also what the vegetarian mode hides. */
  @state() private showAll = false;

  /** The reading the products on screen come from. */
  private reading?: string;

  public static styles = sharedStyles;

  protected willUpdate(changed: PropertyValues<this>): void {
    const { refreshed_at: refreshedAt, vegetarian } = this.ctx.state;
    // Asked again with the vegetarian mode: that is what has them checked.
    const reading = `${refreshedAt} ${vegetarian}`;

    if (changed.has("ctx") && this.reading !== reading) {
      this.reading = reading;
      void this.load();
    }
  }

  private async load() {
    // Its own key: a second reading must not be taken for a double tap.
    await this.ctx.run(`new ${this.reading}`, async () => {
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

    const mine = sorted(sections, state, this.showAll);
    const others = sorted(promotions, state, this.showAll);

    return html`
      ${this.renderProducts(localize("new_in_sections"), mine.shown)}
      ${this.renderProducts(localize("new_on_promotion"), others.shown)}
      ${hiddenLine(mine.count + others.count, this.showAll, this.ctx, this.toggle)}
    `;
  }

  private toggle = () => {
    this.showAll = !this.showAll;
  };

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
