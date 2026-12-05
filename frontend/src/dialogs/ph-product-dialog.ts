import { mdiDotsHorizontal, mdiStar, mdiStarOutline } from "@mdi/js";
import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import {
  details,
  hiddenChip,
  icon,
  kindChip,
  newChip,
  photo,
  promotionChip,
  stockChip,
} from "../components/parts";
import "../components/ph-dialog";
import "../components/ph-photo-viewer";
import "../components/ph-product-sheet";
import type { Context } from "../context";
import { brandOf, withWord } from "../services/list";
import { fieldStyles, sharedStyles } from "../styles";
import type { Aisle, Hiding, Product } from "../types";

/** Where the product stands, named; `null` when its page does not say. */
interface Place {
  aisle: Aisle;
  section: Aisle | undefined;
}

/** A product of the catalogue and its sheet: keep it, or put it in the cart. */
@customElement("ph-product-dialog")
export class PhProductDialog extends LitElement {
  @property({ attribute: false }) public ctx!: Context;

  @property({ attribute: false }) public product!: Product;

  /** What can be hidden, behind « … ». */
  @state() private hiding = false;

  /** Undefined while it is being read. */
  @state() private place?: Place | null;

  /** Its pictures, over everything. */
  @state() private zoomed = false;

  public static styles = [
    sharedStyles,
    fieldStyles,
    css`
      .row {
        min-height: 84px;
        padding: 8px 0;
      }

      .row .round {
        align-self: flex-start;
        margin-top: 4px;
      }

      button.option {
        width: 100%;
        min-height: 52px;
        padding: 0 12px 0 14px;
        border: none;
        font: inherit;
        color: inherit;
        text-align: left;
        background: none;
      }

      .muted.empty {
        padding: 12px 14px;
      }

      form {
        padding: 10px 12px 12px 14px;
      }

      label {
        display: block;
        margin-bottom: 8px;
        font-size: 14px;
        color: var(--ph-muted);
      }

      .word {
        display: flex;
        gap: 8px;
      }

      .actions {
        display: flex;
        justify-content: space-between;
        gap: 8px;
      }

      .actions .button {
        gap: 8px;
        min-height: 48px;
        border-radius: 24px;
      }
    `,
  ];

  protected willUpdate(changed: PropertyValues<this>) {
    if (changed.get("product")) {
      this.hiding = false;
      this.place = undefined;
      this.zoomed = false;
    }
  }

  /** An alternative opened from the sheet starts at its top. */
  protected updated(changed: PropertyValues<this>) {
    if (changed.get("product")) {
      this.renderRoot
        .querySelector("ph-dialog")
        ?.shadowRoot?.querySelector(".content")
        ?.scrollTo(0, 0);
    }
  }

  protected render() {
    const { busy, format, localize, state } = this.ctx;
    const product = this.product;
    const listed = state.items.some((item) => item.product_id === product.id);

    return html`
      <ph-dialog .heading=${localize("sheet")} .closeLabel=${localize("close")}>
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
            <div class="muted">${format.unitPrice(product)}</div>
            ${promotionChip(product, format)} ${newChip(product, localize)}
            ${stockChip(product, localize)} ${kindChip(product, this.ctx)}
            ${hiddenChip(product, this.ctx)}
          </div>
          <button
            class="round"
            aria-label=${localize("hide_menu")}
            aria-expanded=${this.hiding ? "true" : "false"}
            @click=${this.toggleHiding}
          >
            ${icon(mdiDotsHorizontal, 22)}
          </button>
        </div>
        ${this.hiding ? this.renderHiding() : nothing}
        <ph-product-sheet .ctx=${this.ctx} .productId=${product.id}></ph-product-sheet>
        <div slot="actions" class="actions">
          <button
            class="button soft"
            aria-pressed=${listed ? "true" : "false"}
            ?disabled=${busy.has(product.id)}
            @click=${() => this.toggle(listed)}
          >
            ${icon(listed ? mdiStar : mdiStarOutline, 20)}${localize(listed ? "kept" : "keep")}
          </button>
          <button
            class="button"
            ?disabled=${busy.has(product.id) || product.available === false}
            @click=${this.addToCart}
          >
            ${localize("add_to_cart")}
          </button>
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

  private renderHiding() {
    const { localize, state } = this.ctx;
    const { aisles, sections } = state.hiding;
    const place = this.place;
    const aisleHidden = !!place && aisles.includes(place.aisle.id);
    const section = place?.section;
    const sectionHidden = !!section && sections.some((one) => one.id === section.id);

    return html`
      <div class="section">${localize("hide")}</div>
      <div class="card">
        ${place === undefined
          ? html`<div class="muted empty">${localize("loading")}</div>`
          : place === null
            ? nothing
            : html`${section
                  ? html`<button
                      class="row option"
                      role="switch"
                      aria-checked=${aisleHidden || sectionHidden ? "true" : "false"}
                      ?disabled=${aisleHidden}
                      @click=${() =>
                        this.save({
                          sections: sectionHidden
                            ? sections.filter((one) => one.id !== section.id)
                            : [...sections, { ...section, aisle_id: place.aisle.id }],
                        })}
                    >
                      <span class="grow">${localize("hide_section", { name: section.name })}</span>
                      <span class="switch"></span>
                    </button>`
                  : nothing}
                <button
                  class="row option"
                  role="switch"
                  aria-checked=${aisleHidden ? "true" : "false"}
                  @click=${() =>
                    this.save({
                      aisles: aisleHidden
                        ? aisles.filter((one) => one !== place.aisle.id)
                        : [...aisles, place.aisle.id],
                    })}
                >
                  <span class="grow">${localize("hide_aisle", { name: place.aisle.name })}</span>
                  <span class="switch"></span>
                </button>`}
        <form @submit=${this.addWord}>
          <label for="word">${localize("hide_word")}</label>
          <div class="word">
            <div class="field">
              <input
                id="word"
                maxlength="100"
                autocomplete="off"
                .value=${brandOf(this.product.name)}
              />
            </div>
            <button class="button soft">${localize("hide")}</button>
          </div>
        </form>
      </div>
    `;
  }

  private toggleHiding = async () => {
    this.hiding = !this.hiding;

    if (!this.hiding || this.place !== undefined) {
      return;
    }

    const { api, run, state } = this.ctx;
    const { id } = this.product;

    // Both kept by the integration: the sheet a few minutes, the sections for good.
    const found = await run(`place ${id}`, async () => {
      const where = (await api.sheet(id)).place;
      const aisle = where && state.aisles.find((one) => one.id === where.aisle_id);

      if (!where || !aisle) {
        this.place = null;
        return;
      }

      const named = await api.sections(aisle.id);

      this.place = { aisle, section: named.find((one) => one.id === where.section_id) };
    });

    if (!found) {
      this.place = null;
    }
  };

  private save(changes: Partial<Hiding>) {
    const { api, run, state } = this.ctx;

    void run("hiding", () => api.setHiding({ ...state.hiding, ...changes }));
  }

  private addWord = (event: SubmitEvent) => {
    event.preventDefault();

    const input = this.renderRoot.querySelector<HTMLInputElement>("#word")!;

    this.save(withWord(this.ctx.state.hiding, input.value));
  };

  private async toggle(listed: boolean) {
    const { api, localize, notify, run } = this.ctx;
    const { id, name } = this.product;

    if ((await run(id, () => (listed ? api.remove(id) : api.add(id)))) && !listed) {
      notify(localize("added_to_list", { name }));
    }
  }

  private addToCart = async () => {
    const { api, localize, notify, run } = this.ctx;
    const { id, name } = this.product;

    if (await run(id, () => api.changeCart(id, 1))) {
      notify(localize("added_to_cart", { name }));
    }
  };
}

declare global {
  interface HTMLElementTagNameMap {
    "ph-product-dialog": PhProductDialog;
  }
}
