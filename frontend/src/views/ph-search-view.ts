import { mdiArrowLeft, mdiMagnify } from "@mdi/js";
import { LitElement, css, html } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";

import { icon } from "../components/parts";
import "../components/ph-product-row";
import type { Context } from "../context";
import { sharedStyles } from "../styles";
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

  public static styles = [
    sharedStyles,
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

      .field {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 10px;
        height: 44px;
        padding: 0 14px;
        border-radius: 22px;
        color: var(--primary-text-color);
        background: color-mix(
          in srgb,
          var(--primary-text-color, #212121) 8%,
          var(--card-background-color, #fff)
        );
      }

      .field svg {
        color: var(--ph-muted);
      }

      input {
        flex: 1;
        min-width: 0;
        border: none;
        outline: none;
        font: inherit;
        color: inherit;
        background: none;
      }

      input:focus-visible {
        outline: none;
      }

      .field:focus-within {
        outline: 2px solid var(--ph-primary);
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

    return html`<div class="card">
      ${repeat(
        this.products,
        (product) => product.id,
        (product) => html`<ph-product-row .ctx=${this.ctx} .product=${product}></ph-product-row>`,
      )}
    </div>`;
  }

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
    });
  };
}

declare global {
  interface HTMLElementTagNameMap {
    "ph-search-view": PhSearchView;
  }
}
