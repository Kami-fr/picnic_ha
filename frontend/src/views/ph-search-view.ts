import { mdiArrowLeft, mdiMagnify } from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";

import { hiddenLine, hiddenSections, icon } from "../components/parts";
import "../components/ph-product-row";
import type { Context } from "../context";
import { grouped, sorted } from "../services/list";
import { fieldStyles, sharedStyles } from "../styles";
import type { Product } from "../types";

/**
 * The search, over the whole page.
 *
 * It asks Picnic when the search is sent, never while typing: every letter
 * would be a request, and they go out one at a time.
 */
@customElement("ph-search-view")
export class PhSearchView extends LitElement {
  @property({ attribute: false }) public ctx!: Context;

  @state() private products?: Product[];

  /** Also what the vegetarian mode and the hidden aisles put aside, in their own sections. */
  @state() private showAll = false;

  public static styles = [
    sharedStyles,
    fieldStyles,
    css`
      :host {
        display: block;
      }

      form {
        position: sticky;
        top: 0;
        z-index: 3;
        display: flex;
        align-items: center;
        gap: 4px;
        min-height: var(--header-height, 56px);
        padding: 4px 16px 4px 4px;
        color: var(--app-header-text-color, var(--text-primary-color, #fff));
        background: var(--app-header-background-color, var(--primary-color, #03a9f4));
      }

      .back {
        width: 48px;
        height: 48px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: none;
        border-radius: 50%;
        background: none;
      }

      .page {
        max-width: 720px;
        margin: 0 auto;
        padding: 16px 16px calc(16px + var(--safe-area-inset-bottom, 0px));
      }
    `,
  ];

  protected firstUpdated(): void {
    this.renderRoot.querySelector("input")?.focus();
  }

  protected render() {
    const { close, localize } = this.ctx;

    return html`
      <form role="search" @submit=${this.submit}>
        <button type="button" class="back" aria-label=${localize("back")} @click=${close}>
          ${icon(mdiArrowLeft)}
        </button>
        <div class="field">
          ${icon(mdiMagnify, 20)}
          <input
            type="search"
            name="term"
            enterkeyhint="search"
            autocomplete="off"
            maxlength="100"
            placeholder=${localize("search_hint")}
            aria-label=${localize("search")}
          />
        </div>
      </form>
      <div class="page">${this.renderResults()}</div>
    `;
  }

  private renderResults() {
    const { busy, localize } = this.ctx;

    if (busy.has("search")) {
      return html`<div class="empty">${localize("loading")}</div>`;
    }

    if (!this.products?.length) {
      return html`<div class="empty">
        ${localize(this.products ? "search_nothing" : "search_start")}
      </div>`;
    }

    const found = sorted(this.products, this.ctx.state);
    const { shown } = found;

    return html`
      ${shown.length
        ? html`<div class="card">
            ${repeat(grouped(shown), (group) => group[0].id, this.groupRow)}
          </div>`
        : nothing}
      ${hiddenLine(found, this.showAll, this.ctx, this.toggle)}
      ${hiddenSections(found, this.showAll, this.ctx, this.productRow)}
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

  private submit = (event: SubmitEvent) => {
    event.preventDefault();

    const input = this.renderRoot.querySelector("input")!;
    const term = input.value.trim();

    if (!term || this.ctx.busy.has("search")) {
      return;
    }

    // Puts the phone's keyboard away: the results are under it.
    input.blur();
    void this.ctx.run("search", async () => {
      this.products = await this.ctx.api.search(term);
      this.showAll = false;
    });
  };
}

declare global {
  interface HTMLElementTagNameMap {
    "ph-search-view": PhSearchView;
  }
}
