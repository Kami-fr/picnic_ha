import { LitElement, html, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";

import { details, hiddenLine, kindChip, photo, promotionChip, stockChip } from "../components/parts";
import "../components/ph-product-row";
import "../components/ph-stepper";
import type { Context } from "../context";
import { cheaperOnPromotion, onPromotion, sorted, stepped, taken } from "../services/list";
import { sharedStyles } from "../styles";
import type { Item, Product } from "../types";

/** The promotions: those of the list first, then everything else. */
@customElement("ph-promotions-view")
export class PhPromotionsView extends LitElement {
  @property({ attribute: false }) public ctx!: Context;

  @state() private products?: Product[];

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
    await this.ctx.run(`promotions ${this.reading}`, async () => {
      this.products = await this.ctx.api.promotions();
    });
  }

  protected render() {
    const { localize, state } = this.ctx;
    const mine = onPromotion(state.items);
    const cheaper = cheaperOnPromotion(state.items);
    const shown = new Set([
      ...mine.map((item) => taken(item).product.id),
      ...cheaper.map((item) => item.equivalent?.product.id),
    ]);
    const others = (this.products ?? []).filter((product) => !shown.has(product.id));
    const { shown: rows, count } = sorted(others, state, this.showAll);

    if (others.length + mine.length + cheaper.length === 0) {
      return html`<div class="empty">
        ${localize(state.refreshing || !this.products ? "loading" : "promo_none")}
      </div>`;
    }

    return html`
      ${mine.length
        ? html`<div class="section">${localize("promo_in_list")} · ${mine.length}</div>
            <div class="card">${mine.map((item) => this.renderMine(item))}</div>`
        : nothing}
      ${cheaper.length
        ? html`<div class="section">${localize("promo_cheaper")} · ${cheaper.length}</div>
            <div class="card">${cheaper.map((item) => this.renderCheaper(item))}</div>`
        : nothing}
      ${rows.length
        ? html`<div class="section">${localize("promo_all")} · ${rows.length}</div>
            <div class="card">
              ${repeat(
                rows,
                (product) => product.id,
                (product) =>
                  html`<ph-product-row .ctx=${this.ctx} .product=${product}></ph-product-row>`,
              )}
            </div>`
        : nothing}
      ${hiddenLine(count, this.showAll, this.ctx, this.toggle)}
    `;
  }

  private toggle = () => {
    this.showAll = !this.showAll;
  };

  private renderMine(item: Item) {
    const { change, format, localize } = this.ctx;
    const { product, quantity } = taken(item);
    // Not ticked is zero here: the plus takes it again, the minus lets it go.
    const value = item.selected ? quantity : 0;

    return html`
      <div class="row">
        ${photo(product.image_url)}
        <div class="grow">
          <div class="name">${item.name}</div>
          ${details(product, format)} ${promotionChip(product, format)}
          ${stockChip(product, localize)} ${kindChip(product, this.ctx)}
        </div>
        <ph-stepper
          .value=${value}
          .min=${0}
          .lessLabel=${localize("less", { name: item.name })}
          .moreLabel=${localize("plus", { name: item.name })}
          @step=${(event: CustomEvent<number>) => change(item, stepped(item, event.detail))}
        ></ph-stepper>
      </div>
    `;
  }

  private renderCheaper(item: Item) {
    const { format, localize, open } = this.ctx;
    const equivalent = item.equivalent!;
    const { product, saving, percent } = equivalent;

    return html`
      <div class="row">
        ${photo(product.image_url)}
        <div class="grow">
          <div class="name">${product.name}</div>
          <div class="muted one-line">${localize("instead_of", { name: item.name })}</div>
          ${promotionChip(product, format)}
        </div>
        <button
          class="button soft"
          @click=${() => open({ kind: "equivalent", id: item.product_id })}
        >
          ${saving !== null && saving > 0 ? format.less(saving) : format.percentLess(percent)}
        </button>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "ph-promotions-view": PhPromotionsView;
  }
}
