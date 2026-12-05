import { LitElement, css, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";

import { photo } from "../components/parts";
import "../components/ph-stepper";
import type { Context } from "../context";
import { articleProduct } from "../services/sheet";
import { sharedStyles } from "../styles";
import type { Article } from "../types";

/** The cart as Picnic holds it. */
@customElement("ph-cart-view")
export class PhCartView extends LitElement {
  @property({ attribute: false }) public ctx!: Context;

  public static styles = [
    sharedStyles,
    css`
      .times {
        padding: 0 10px;
      }
    `,
  ];

  protected render() {
    const { localize, state } = this.ctx;

    if (!state.cart) {
      return html`<div class="empty">${localize("loading")}</div>`;
    }

    if (state.cart.articles.length === 0) {
      return html`<div class="empty">${localize("empty_cart")}</div>`;
    }

    return html`
      <div class="section">${localize("cart")} · ${state.cart.total_count ?? ""}</div>
      <div class="card">
        ${repeat(
          state.cart.articles,
          // A gift can be the same product as one that was bought.
          (article) => `${article.id}${article.fixed ? "-gift" : ""}`,
          (article) => this.renderArticle(article),
        )}
      </div>
    `;
  }

  private renderArticle(article: Article) {
    const { format, localize, open } = this.ctx;

    return html`
      <div class="row">
        <button
          class="open"
          aria-label=${localize("open_sheet", { name: article.name })}
          @click=${() => open({ kind: "product", product: articleProduct(article) })}
        >
          ${photo(article.image_url)}
          <div class="grow">
            <div class="name two">${article.name}</div>
            <div class="muted one-line">
              ${[article.unit_quantity, format.money(article.price)].filter(Boolean).join(" · ")}
            </div>
            ${article.unit_price === null
              ? nothing
              : html`<div class="muted">${format.unitPrice(articleProduct(article))}</div>`}
            ${article.promotion ? html`<span class="chip">${article.promotion}</span>` : nothing}
          </div>
        </button>
        ${article.fixed
          ? html`<span class="muted times">× ${article.quantity}</span>`
          : this.renderStepper(article)}
      </div>
    `;
  }

  private renderStepper(article: Article) {
    const { api, busy, localize, run } = this.ctx;

    return html`
      <ph-stepper
        .value=${article.quantity}
        .min=${0}
        .disabled=${busy.has(article.id)}
        .lessLabel=${localize("less", { name: article.name })}
        .moreLabel=${localize("plus", { name: article.name })}
        @step=${(event: CustomEvent<number>) =>
          run(article.id, () => api.changeCart(article.id, event.detail))}
      ></ph-stepper>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "ph-cart-view": PhCartView;
  }
}
