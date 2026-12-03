import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";

import { photo } from "../components/parts";
import "../components/ph-stepper";
import type { Context } from "../context";
import { sharedStyles } from "../styles";
import type { Article } from "../types";

/** The cart as Picnic holds it. */
@customElement("ph-cart-view")
export class PhCartView extends LitElement {
  @property({ attribute: false }) public ctx!: Context;

  public static styles = sharedStyles;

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
          (article) => article.id,
          (article) => this.renderArticle(article),
        )}
      </div>
    `;
  }

  private renderArticle(article: Article) {
    const { api, busy, format, localize, run } = this.ctx;

    return html`
      <div class="row">
        ${photo(article.image_url)}
        <div class="grow">
          <div class="name two">${article.name}</div>
          <div class="muted one-line">
            ${[article.unit_quantity, format.money(article.price)].filter(Boolean).join(" · ")}
          </div>
        </div>
        <ph-stepper
          .value=${article.quantity}
          .min=${0}
          .disabled=${busy.has(article.id)}
          .lessLabel=${localize("less", { name: article.name })}
          .moreLabel=${localize("plus", { name: article.name })}
          @step=${(event: CustomEvent<number>) =>
            run(article.id, () => api.changeCart(article.id, event.detail))}
        ></ph-stepper>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "ph-cart-view": PhCartView;
  }
}
