import { mdiChevronDown, mdiClose, mdiDotsHorizontal, mdiPlus } from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { details, icon, kindChip, photo, promotionChip, stockChip } from "../components/parts";
import "../components/ph-dialog";
import "../components/ph-photo-viewer";
import "../components/ph-product-sheet";
import type { Context } from "../context";
import { taken } from "../services/list";
import { counted } from "../services/localize";
import { sharedStyles } from "../styles";
import type { Item, Product } from "../types";

/** A usual product: what it is at Picnic, its name at home, and the way out. */
@customElement("ph-item-dialog")
export class PhItemDialog extends LitElement {
  @property({ attribute: false }) public ctx!: Context;

  @property({ attribute: false }) public item!: Item;

  /** The name at home is changed behind « … ». */
  @state() private renaming = false;

  /** Its pictures, over everything. */
  @state() private zoomed = false;

  /** Picnic's sheet, folded so that the choices are in sight; read only once unfolded. */
  @state() private sheetOpen = false;

  public static styles = [
    sharedStyles,
    css`
      .row {
        min-height: 84px;
        padding: 8px 0;
      }

      .row .round {
        align-self: flex-start;
        margin-top: 4px;
      }

      label {
        display: block;
        margin: 8px 0 6px;
        font-size: 14px;
        color: var(--ph-muted);
      }

      input {
        width: 100%;
        height: 48px;
        padding: 0 14px;
        border: 1px solid var(--ph-divider);
        border-radius: 12px;
        font: inherit;
        color: inherit;
        background: none;
      }

      .section {
        margin: 20px 0 4px;
      }

      .substitute {
        min-height: 64px;
        border-top: 1px solid var(--ph-divider);
      }

      .rank {
        width: 16px;
        flex: none;
        font-weight: 500;
        text-align: center;
      }

      .back {
        gap: 8px;
        width: 100%;
        min-height: 48px;
        margin-top: 12px;
        border-radius: 24px;
      }

      .last {
        margin-top: 12px;
      }

      .actions {
        display: flex;
        justify-content: space-between;
        gap: 8px;
      }

      .actions .button {
        min-height: 48px;
        border-radius: 24px;
      }
    `,
  ];

  /** When it last came: the date, and how long ago. */
  private renderLastPurchase() {
    const { format, localize } = this.ctx;
    const last = this.item.last_purchase;

    if (last === null) {
      return nothing;
    }

    const days = Math.max(0, format.daysSince(last));

    return html`<div class="muted last">
      ${days === 0
        ? localize("last_purchase_today")
        : counted(localize, format.language, "last_purchase", days, {
            date: format.shortDate(last),
          })}
    </div>`;
  }

  protected render() {
    const { format, localize } = this.ctx;
    const { product } = taken(this.item);

    return html`
      <ph-dialog .heading=${this.item.name} .closeLabel=${localize("close")}>
        <div class="row">
          <button
            class="zoom"
            aria-label=${localize("photo_open")}
            @click=${() => (this.zoomed = true)}
          >
            ${photo(product.image_url, "large")}
          </button>
          <div class="grow">
            <div class="name two">${product.name}</div>
            ${details(product, format)}
            ${promotionChip(product, format)} ${stockChip(product, localize)}
            ${kindChip(product, this.ctx)}
          </div>
          <button
            class="round"
            aria-label=${localize("rename")}
            aria-expanded=${this.renaming ? "true" : "false"}
            @click=${this.toggleRename}
          >
            ${icon(mdiDotsHorizontal, 22)}
          </button>
        </div>
        ${this.renaming
          ? html`<form id="form" @submit=${this.save}>
              <label for="name">${localize("item_name")}</label>
              <input id="name" maxlength="100" autocomplete="off" .value=${this.item.name} />
            </form>`
          : nothing}
        ${this.renderLastPurchase()}
        ${this.item.swap
          ? html`<div class="muted">
                ${localize("instead_of", { name: this.item.product.name })}
              </div>
              <button class="button soft back" @click=${this.undo}>${localize("take_back")}</button>`
          : nothing}
        <div class="card">
          <button
            class="fold"
            aria-expanded=${this.sheetOpen ? "true" : "false"}
            @click=${() => (this.sheetOpen = !this.sheetOpen)}
          >
            <span class="grow">${localize("product_details")}</span>${icon(mdiChevronDown, 22)}
          </button>
        </div>
        ${this.sheetOpen
          ? html`<ph-product-sheet
              .ctx=${this.ctx}
              .productId=${product.id}
              noAlternatives
            ></ph-product-sheet>`
          : nothing}
        ${this.renderVariants()}
        <div class="section">${localize("substitutes")}</div>
        ${this.item.substitutes.map((substitute, index) =>
          this.renderSubstitute(substitute, index + 1),
        )}
        <button class="button soft back" @click=${this.addSubstitute}>
          ${icon(mdiPlus, 20)}${localize("substitute_add")}
        </button>
        <div slot="actions" class="actions">
          <button class="button danger" @click=${this.takeOff}>${localize("item_remove")}</button>
          <button class="button" @click=${this.save}>${localize("save")}</button>
        </div>
      </ph-dialog>
      ${this.zoomed
        ? html`<ph-photo-viewer
            .ctx=${this.ctx}
            .productId=${product.id}
            .fallback=${product.image_url}
            @viewer-closed=${() => (this.zoomed = false)}
          ></ph-photo-viewer>`
        : nothing}
    `;
  }

  private renderVariants() {
    const { api, busy, format, localize, open, run } = this.ctx;
    const id = this.item.product_id;
    const row = (product: Product, action: unknown) => html`
      <div class="row substitute">
        ${photo(product.image_url)}
        <div class="grow">
          <div class="name two">${product.name}</div>
          ${details(product, format)} ${promotionChip(product, format)}
          ${stockChip(product, localize)}
        </div>
        ${action}
      </div>
    `;

    return html`
      <div class="section">${localize("variants")}</div>
      ${this.item.variants.map((product) =>
        row(
          product,
          html`<button
            class="round star"
            aria-label="${localize("variant_remove")} : ${product.name}"
            ?disabled=${busy.has("variant")}
            @click=${() => run("variant", () => api.removeVariant(id, product.id))}
          >
            ${icon(mdiClose, 20)}
          </button>`,
        ),
      )}
      <button
        class="button soft back"
        @click=${() => open({ kind: "substitute", id, take: false, variant: true })}
      >
        ${icon(mdiPlus, 20)}${localize("variant_add")}
      </button>
      ${this.item.formats.length
        ? html`<div class="section">${localize("formats")}</div>
            ${this.item.formats.map((product) =>
              row(
                product,
                html`<button
                  class="round"
                  aria-label="${localize("format_add")} : ${product.unit_quantity ?? product.name}"
                  ?disabled=${busy.has("variant")}
                  @click=${() => run("variant", () => api.addVariant(id, product.id))}
                >
                  ${icon(mdiPlus, 22)}
                </button>`,
              ),
            )}`
        : nothing}
    `;
  }

  private renderSubstitute(product: Product, rank: number) {
    const { api, busy, format, localize, run } = this.ctx;

    return html`
      <div class="row substitute">
        <span class="rank">${rank}</span>
        ${photo(product.image_url)}
        <div class="grow">
          <div class="name two">${product.name}</div>
          ${details(product, format)} ${stockChip(product, localize)}
          ${kindChip(product, this.ctx)}
        </div>
        <button
          class="round star"
          aria-label="${localize("substitute_remove")} : ${product.name}"
          ?disabled=${busy.has("substitute")}
          @click=${() =>
            run("substitute", () => api.removeSubstitute(this.item.product_id, product.id))}
        >
          ${icon(mdiClose, 20)}
        </button>
      </div>
    `;
  }

  /** Keep the name typed, if it changed; answer whether the dialog can be left. */
  private async rename(): Promise<boolean> {
    const { api, run } = this.ctx;
    const name = this.renderRoot.querySelector<HTMLInputElement>("#name")?.value.trim();

    return (
      !name ||
      name === this.item.name ||
      run("item", () => api.update(this.item.product_id, { name }))
    );
  }

  private toggleRename = async () => {
    this.renaming = !this.renaming;
    await this.updateComplete;
    this.renderRoot.querySelector<HTMLInputElement>("#name")?.focus();
  };

  private save = async (event: Event) => {
    event.preventDefault();

    if (await this.rename()) {
      this.ctx.close();
    }
  };

  private addSubstitute = async () => {
    if (await this.rename()) {
      this.ctx.open({ kind: "substitute", id: this.item.product_id, take: false });
    }
  };

  private takeOff = async () => {
    const { api, close, run } = this.ctx;

    if (await run("item", () => api.remove(this.item.product_id))) {
      close();
    }
  };

  private undo = async () => {
    const { api, close, run } = this.ctx;

    if (await run("item", () => api.undo(this.item.product_id))) {
      close();
    }
  };
}

declare global {
  interface HTMLElementTagNameMap {
    "ph-item-dialog": PhItemDialog;
  }
}
