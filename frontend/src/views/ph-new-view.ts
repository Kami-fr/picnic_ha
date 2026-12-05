import { LitElement, html, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";

import { hiddenLine, hiddenSections } from "../components/parts";
import "../components/ph-product-row";
import type { Context } from "../context";
import { grouped, joined, sorted } from "../services/list";
import { sharedStyles } from "../styles";
import type { NewProducts, Product } from "../types";

/** The new products: those of the list's sections, then Picnic's other ones. */
@customElement("ph-new-view")
export class PhNewView extends LitElement {
  @property({ attribute: false }) public ctx!: Context;

  @state() private products?: NewProducts;

  /** Also what the vegetarian mode and the hidden aisles put aside, in their own sections. */
  @state() private showAll = false;

  /** The reading the products on screen come from. */
  private reading?: string;

  public static styles = sharedStyles;

  protected willUpdate(changed: PropertyValues<this>): void {
    const { refreshed_at: refreshedAt, vegetarian, hiding } = this.ctx.state;
    // Asked again with the vegetarian mode or hidden aisles: that has them checked.
    const places = hiding.aisles.length + hiding.sections.length > 0;
    const reading = `${refreshedAt} ${vegetarian} ${places}`;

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
    const { sections = [], others: rest = [] } = this.products ?? {};

    if (sections.length + rest.length === 0) {
      return html`<div class="empty">
        ${localize(state.refreshing || !this.products ? "loading" : "new_none")}
      </div>`;
    }

    const mine = sorted(sections, state);
    const others = sorted(rest, state);
    const aside = joined(mine, others);

    return html`
      ${this.renderProducts(localize("new_in_sections"), mine.shown)}
      ${this.renderProducts(localize("new_others"), others.shown)}
      ${hiddenLine(aside, this.showAll, this.ctx, this.toggle)}
      ${hiddenSections(aside, this.showAll, this.ctx, this.productRow)}
    `;
  }

  private toggle = () => {
    this.showAll = !this.showAll;
  };

  private productRow = (product: Product) =>
    html`<ph-product-row .ctx=${this.ctx} .product=${product}></ph-product-row>`;

  /** The sizes of one product on one row, the cheapest first. */
  private groupRow = (group: Product[]) =>
    html`<ph-product-row
      .ctx=${this.ctx}
      .product=${group[0]}
      .formats=${group}
    ></ph-product-row>`;

  private renderProducts(title: string, products: Product[]) {
    const groups = grouped(products);

    return groups.length
      ? html`<div class="section">${title} · ${groups.length}</div>
          <div class="card">
            ${repeat(groups, (group) => group[0].id, this.groupRow)}
          </div>`
      : nothing;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "ph-new-view": PhNewView;
  }
}
