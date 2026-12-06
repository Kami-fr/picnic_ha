import { LitElement, css, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";

import { details, kindChip, photo, promotionChip, stockChip } from "../components/parts";
import "../components/ph-stepper";
import type { Context } from "../context";
import {
  type Choice,
  byAisle,
  choiceLabel,
  choices,
  itemCount,
  itemPrice,
  mixLabel,
  stepped,
  taken,
} from "../services/list";
import { sharedStyles } from "../styles";
import type { Item } from "../types";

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
        min-height: 48px;
        padding: 4px 4px 4px 8px;
        border-radius: 12px;
      }

      /* Taken this time: the quiet ground of a chosen line. */
      .variant.taken {
        background: color-mix(in srgb, var(--primary-text-color, #212121) 6%, transparent);
      }

      .variant .name {
        font-size: 14px;
      }

      .variant .muted {
        font-size: 13px;
      }

      .variant .best {
        color: color-mix(in srgb, var(--ph-good) 70%, var(--primary-text-color, #212121));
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
    // With variants, the steppers are on the lines under it: here, what they come to.
    const mixed = item.variants.length > 0;
    const count = mixed ? itemCount(item) : quantity;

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
              ${mixed
                ? html`<div class="muted">${mixLabel(item)}</div>
                    <div class="muted">
                      <span class="price">${format.money(itemPrice(item))}</span>
                    </div>`
                : html`${details(product, format)} ${promotionChip(product, format)}`}
              ${item.out_of_stock ? stockChip(product, localize) : this.renderSwap(item)}
              ${kindChip(product, this.ctx)}
            </div>
          </button>
          ${item.selected && !mixed
            ? html`<ph-stepper
                .value=${quantity}
                .lessLabel=${localize("less", { name: item.name })}
                .moreLabel=${localize("plus", { name: item.name })}
                @step=${(event: CustomEvent<number>) =>
                  change(item, stepped(item, event.detail))}
              ></ph-stepper>`
            : html`<span class="muted times">× ${count}</span>`}
        </div>
        ${item.selected && item.variants.length ? this.renderVariants(item) : nothing}
        ${item.selected && item.proposal ? this.renderProposal(item, item.proposal) : nothing}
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

  /**
   * The product and its variants, the cheapest per unit first, each with its own
   * stepper: at 0 it is not taken. Several are taken at once, each with its number.
   * The last one taken stops at 1, like the stepper of any item: the box unticks it.
   */
  private renderVariants(item: Item) {
    const { change, format, localize } = this.ctx;
    const all = choices(item);
    const products = all.map((choice) => choice.product);

    return html`
      <div class="variants" role="group" aria-label=${localize("variants_of", { name: item.name })}>
        ${repeat(
          all,
          (choice) => choice.variant ?? "own",
          (choice) => {
            const { product, quantity } = choice;
            const label = choiceLabel(product, products);
            const amount = [format.money(product.price), format.unitPrice(product)];

            return html`<div class="variant ${quantity ? "taken" : ""}">
              ${photo(product.image_url, "small")}
              <div class="grow">
                <div class="name one-line">${label}</div>
                <div class="muted one-line">${amount.filter(Boolean).join(" · ")}</div>
                ${this.renderGap(choice, all[0])} ${promotionChip(product, format)}
                ${stockChip(product, localize)}
              </div>
              <ph-stepper
                .value=${quantity}
                .min=${quantity && quantity === itemCount(item) ? 1 : 0}
                .lessLabel=${localize("less", { name: `${item.name} ${label}` })}
                .moreLabel=${localize("plus", { name: `${item.name} ${label}` })}
                @step=${(event: CustomEvent<number>) =>
                  change(item, stepped(item, event.detail, choice.variant))}
              ></ph-stepper>
            </div>`;
          },
        )}
      </div>
    `;
  }

  /** "+0,94 €/kg" against the cheapest per unit, or that it is the cheapest; or nothing. */
  private renderGap({ product }: Choice, cheapest: Choice) {
    const { format, localize } = this.ctx;
    const best = cheapest.product;

    if (product.unit_price === null || best.unit_price === null || product.unit !== best.unit) {
      return nothing;
    }

    const gap = product.unit_price - best.unit_price;
    const unit = product.unit === "kg" || product.unit === "l" ? product.unit : "unit";

    return gap < 0.005
      ? html`<div class="muted one-line best">
          ${localize(`cheapest_${unit}`)}
        </div>`
      : html`<div class="muted one-line">${format.unitDifference(gap, product.unit!)}</div>`;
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

}

declare global {
  interface HTMLElementTagNameMap {
    "ph-list-view": PhListView;
  }
}
