import { LitElement, css, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";

import { details, kindChip, photo, promotionChip, stockChip } from "../components/parts";
import "../components/ph-stepper";
import type { Context } from "../context";
import { byAisle, choiceLabel, choices, stepped, taken } from "../services/list";
import { sharedStyles } from "../styles";
import type { Equivalent, Item, Product } from "../types";

/** The usual products, aisle by aisle, with the cheaper ones right under. */
@customElement("ph-list-view")
export class PhListView extends LitElement {
  @property({ attribute: false }) public ctx!: Context;

  public static styles = [
    sharedStyles,
    css`
      /* The box is 22 pixels; what answers to the finger is the whole cell. */
      .tick {
        width: 40px;
        height: 48px;
        margin: 0 -8px 0 -6px;
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }

      .tick input {
        width: 22px;
        height: 22px;
        margin: 0;
        accent-color: var(--ph-primary);
        cursor: pointer;
      }

      .off .open {
        opacity: 0.45;
      }

      .missing .photo {
        opacity: 0.45;
      }

      .times {
        padding: 0 10px;
      }

      /* On a small phone the words get the room the pictures give up. */
      @media (max-width: 379px) {
        .row,
        .open {
          gap: 8px;
        }

        .open .photo {
          width: 40px;
        }
      }

      .equivalent {
        display: flex;
        align-items: center;
        gap: 10px;
        margin: 0 12px 10px 44px;
        padding: 6px 6px 6px 8px;
        border-radius: 12px;
        background: color-mix(in srgb, var(--primary-text-color, #212121) 6%, transparent);
      }

      .equivalent .name {
        font-size: 14px;
      }

      .equivalent .muted {
        font-size: 13px;
      }

      .equivalent .button {
        padding: 0 12px;
      }

      .variants {
        margin: -4px 12px 10px 44px;
      }

      .variant {
        display: flex;
        align-items: center;
        gap: 10px;
        width: 100%;
        min-height: 48px;
        padding: 4px 8px;
        border: none;
        border-radius: 12px;
        font: inherit;
        color: inherit;
        text-align: left;
        background: none;
      }

      .variant[aria-checked="true"] {
        background: color-mix(in srgb, var(--primary-text-color, #212121) 6%, transparent);
      }

      .variant .name {
        font-size: 14px;
      }

      .variant .muted {
        font-size: 13px;
      }

      .variant .difference {
        flex: none;
        font-size: 13px;
        color: var(--ph-muted);
      }

      .radio {
        width: 20px;
        height: 20px;
        flex: none;
        border: 2px solid var(--ph-muted);
        border-radius: 50%;
      }

      [aria-checked="true"] > .radio {
        border: 6px solid var(--ph-primary);
      }
    `,
  ];

  protected render() {
    const { state, localize } = this.ctx;

    if (state.items.length === 0) {
      return html`<div class="empty">${localize("empty_list")}</div>`;
    }

    return byAisle(state.items, state.aisles).map(
      (group) => html`
        <div class="section">${group.aisle?.name ?? localize("other_aisle")}</div>
        <div class="card">
          ${repeat(
            group.items,
            (item) => item.product_id,
            (item) => this.renderItem(item),
          )}
        </div>
      `,
    );
  }

  private renderItem(item: Item) {
    const { change, format, localize, open } = this.ctx;
    const { product, quantity } = taken(item);

    return html`
      <div>
        <div
          class="row ${item.selected ? "" : "off"} ${item.out_of_stock ? "missing" : ""}"
        >
          <label class="tick">
            <input
              type="checkbox"
              aria-label=${localize("select", { name: item.name })}
              .checked=${item.selected}
              @change=${(event: Event) =>
                change(item, { selected: (event.target as HTMLInputElement).checked })}
            />
          </label>
          <button class="open" @click=${() => open({ kind: "item", id: item.product_id })}>
            ${photo(product.image_url)}
            <div class="grow">
              <div class="name">${item.name}</div>
              ${details(product, format)} ${promotionChip(product, format)}
              ${item.out_of_stock ? stockChip(product, localize) : this.renderSwap(item)}
              ${kindChip(product, this.ctx)}
            </div>
          </button>
          ${item.selected
            ? html`<ph-stepper
                .value=${quantity}
                .lessLabel=${localize("less", { name: item.name })}
                .moreLabel=${localize("plus", { name: item.name })}
                @step=${(event: CustomEvent<number>) =>
                  change(item, stepped(item, event.detail))}
              ></ph-stepper>`
            : html`<span class="muted times">× ${quantity}</span>`}
        </div>
        ${item.selected && item.variants.length ? this.renderVariants(item) : nothing}
        ${item.selected && item.proposal ? this.renderProposal(item, item.proposal) : nothing}
        ${item.selected && item.equivalent
          ? this.renderEquivalent(item, item.equivalent)
          : nothing}
      </div>
    `;
  }

  private renderSwap({ swap }: Item) {
    const { localize } = this.ctx;

    if (!swap) {
      return nothing;
    }

    return swap.for_stock
      ? html`<span class="chip missing">${localize("substitute")}</span>`
      : html`<span class="chip">${localize("this_time")}</span>`;
  }

  /** One sub-line per variant, with its price per unit: a touch takes it from now on. */
  private renderVariants(item: Item) {
    const { api, busy, format, localize, run } = this.ctx;
    const id = item.product_id;

    return html`
      <div class="variants" role="radiogroup" aria-label=${localize("variants_of", { name: item.name })}>
        ${choices(item).map((product, _, all) => {
          const chosen = product.id === id;
          const amount = [format.money(product.price), format.unitPrice(product)];
          const difference = chosen ? null : this.difference(product, item.product);

          return html`<button
            class="variant"
            role="radio"
            aria-checked=${chosen ? "true" : "false"}
            ?disabled=${busy.has(id)}
            @click=${() => chosen || run(id, () => api.chooseVariant(id, product.id))}
          >
            <span class="radio"></span>
            ${photo(product.image_url, "small")}
            <div class="grow">
              <div class="name one-line">${choiceLabel(product, all)}</div>
              <div class="muted one-line">${amount.filter(Boolean).join(" · ")}</div>
              ${promotionChip(product, format)}
            </div>
            ${difference ? html`<span class="difference">${difference}</span>` : nothing}
          </button>`;
        })}
      </div>
    `;
  }

  /** "+0,60 €" or "−0,30 €" against what is bought now; nothing when one price is not known. */
  private difference(product: Product, now: Product): string | null {
    const { format } = this.ctx;

    if (product.price === null || now.price === null || product.price === now.price) {
      return null;
    }

    return product.price > now.price
      ? `+${format.money(product.price - now.price)}`
      : format.less(now.price - product.price);
  }

  /** Out of stock: a variant or a substitute is taken at once, the closest one is to be confirmed. */
  private renderProposal(item: Item, proposal: NonNullable<Item["proposal"]>) {
    const { api, busy, format, localize, open, run } = this.ctx;
    const { product, quantity, chosen } = proposal;
    const id = item.product_id;
    const amount = `${quantity > 1 ? `${quantity} × ` : ""}${format.money(product.price)}`;

    return html`
      <div class="equivalent">
        ${photo(product.image_url, "small")}
        <div class="grow">
          <div class="name">${product.name}</div>
          <div class="muted one-line">
            ${[
              chosen
                ? item.variants.some((one) => one.id === product.id)
                  ? `${localize("variant")} · ${product.unit_quantity ?? ""}`
                  : product.unit_quantity
                : localize("closest"),
              amount,
            ]
              .filter(Boolean)
              .join(" · ")}
          </div>
        </div>
        <button
          class="button soft"
          ?disabled=${busy.has(id)}
          @click=${() =>
            chosen
              ? run(id, () => api.takeSubstitute(id, product.id))
              : open({ kind: "substitute", id, take: true })}
        >
          ${localize(chosen ? "take" : "pick")}
        </button>
      </div>
    `;
  }

  private renderEquivalent(item: Item, equivalent: Equivalent) {
    const { format, open } = this.ctx;
    const { product, saving, percent } = equivalent;

    return html`
      <div class="equivalent">
        ${photo(product.image_url, "small")}
        <div class="grow">
          <div class="name">${product.name}</div>
          <div class="muted one-line">
            ${format.money(product.price)} · ${this.reason(item, equivalent)}
          </div>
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

  /** Why it is cheaper, in the fewest words. */
  private reason(item: Item, equivalent: Equivalent): string {
    const { format, localize } = this.ctx;
    const { product, quantity } = equivalent;

    if (product.promotion !== null) {
      return product.old_price === null
        ? product.promotion
        : localize("usually", { amount: format.money(product.old_price) });
    }

    if (quantity !== item.quantity) {
      return localize("instead_price", {
        count: item.quantity,
        amount: format.money(item.product.price),
      });
    }

    return format.unitPrice(product);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "ph-list-view": PhListView;
  }
}
