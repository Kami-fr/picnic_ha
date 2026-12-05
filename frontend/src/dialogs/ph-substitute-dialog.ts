import { mdiCheck, mdiMagnify, mdiPlus } from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";

import {
  details,
  hiddenChip,
  hiddenLine,
  hiddenSections,
  icon,
  kindChip,
  photo,
  promotionChip,
  stockChip,
} from "../components/parts";
import "../components/ph-dialog";
import type { Context } from "../context";
import { sorted } from "../services/list";
import { fieldStyles, sharedStyles } from "../styles";
import type { Item, Product } from "../types";

/**
 * Choose a substitute: the same family first, the whole catalogue by searching.
 *
 * With `take`, the product is missing now: what is chosen is bought this time too.
 */
@customElement("ph-substitute-dialog")
export class PhSubstituteDialog extends LitElement {
  @property({ attribute: false }) public ctx!: Context;

  @property({ attribute: false }) public item!: Item;

  @property({ type: Boolean }) public take = false;

  /** A variant is chosen, not a substitute. */
  @property({ type: Boolean }) public variant = false;

  @state() private family?: Product[];

  /** Picnic's similar products, from the sheet of the item's product. */
  @state() private similar: Product[] = [];

  /** The other sizes when it opened: one taken stays in its place, ticked. */
  @state() private sizes?: Product[];

  @state() private found?: Product[];

  /** Also what the vegetarian mode and the hidden aisles put aside, in their own sections. */
  @state() private showAll = false;

  public static styles = [
    sharedStyles,
    fieldStyles,
    css`
      form {
        display: flex;
        padding: 12px 0 0;
      }

      .section {
        margin-left: 0;
      }

      .round.added {
        color: var(--ph-on-primary);
        background: var(--ph-primary);
      }

      .row:not(.hidden-line) {
        min-height: 76px;
        padding: 8px 0;
        border-top: 1px solid var(--ph-divider);
      }
    `,
  ];

  protected firstUpdated(): void {
    this.sizes = [...this.item.formats];
    void this.ctx.run("candidates", async () => {
      this.family = await this.ctx.api.candidates(this.item.product_id);
    });
    void this.ctx.run("similar", async () => {
      this.similar = (await this.ctx.api.sheet(this.item.product_id)).alternatives;
    });
  }

  protected render() {
    const { localize } = this.ctx;

    return html`
      <ph-dialog
        .heading=${localize(this.variant ? "variant_for" : "substitute_for", {
          name: this.item.name,
        })}
        .closeLabel=${localize("close")}
      >
        <form role="search" @submit=${this.submit}>
          <div class="field">
            ${icon(mdiMagnify, 20)}
            <input
              type="search"
              name="term"
              enterkeyhint="search"
              autocomplete="off"
              maxlength="100"
              placeholder=${localize("substitute_search")}
              aria-label=${localize("search")}
            />
          </div>
        </form>
        ${this.renderProducts()}
      </ph-dialog>
    `;
  }

  private renderProducts() {
    const { busy, localize } = this.ctx;
    const formats = this.variant ? (this.sizes ?? this.item.formats) : [];
    const products = this.found ?? [...formats, ...this.similar, ...(this.family ?? [])];

    if (busy.has("substitutes") || busy.has("candidates")) {
      return html`<div class="empty">${localize("loading")}</div>`;
    }

    // The variants stay, ticked: the window is left open to take several.
    const known = new Set([
      this.item.product_id,
      ...(this.variant ? [] : this.item.substitutes).map((product) => product.id),
    ]);
    const others = products.filter(
      (product, index) =>
        !known.has(product.id) && products.findIndex((one) => one.id === product.id) === index,
    );
    const found = sorted(others, this.ctx.state);
    const { shown } = found;

    if (others.length === 0) {
      return html`<div class="empty">
        ${localize(this.found ? "search_nothing" : "substitute_none")}
      </div>`;
    }

    return html`
      ${this.found
        ? repeat(shown, (product) => product.id, this.renderProduct)
        : this.renderSections(shown, formats)}
      ${hiddenLine(found, this.showAll, this.ctx, this.toggle)}
      ${hiddenSections(found, this.showAll, this.ctx, this.renderProduct)}
    `;
  }

  /** What is proposed, by where it comes from: other sizes, Picnic's similar products, the same family. */
  private renderSections(shown: Product[], formats: Product[]) {
    const { localize } = this.ctx;
    const ids = (list: Product[]) => new Set(list.map((product) => product.id));
    const sizes = ids(formats);
    const similar = ids(this.similar);
    const sections: [string, Product[]][] = [
      [localize("formats"), shown.filter((product) => sizes.has(product.id))],
      [
        localize("similar"),
        shown.filter((product) => !sizes.has(product.id) && similar.has(product.id)),
      ],
      [
        localize("same_family"),
        shown.filter((product) => !sizes.has(product.id) && !similar.has(product.id)),
      ],
    ];

    return sections.map(([title, list]) =>
      list.length
        ? html`<div class="section">${title}</div>
            ${repeat(list, (product) => product.id, this.renderProduct)}`
        : nothing,
    );
  }

  private toggle = () => {
    this.showAll = !this.showAll;
  };

  private renderProduct = (product: Product) => {
    const { busy, format, localize } = this.ctx;
    const added = this.variant && this.item.variants.some((variant) => variant.id === product.id);

    return html`
      <div class="row">
        ${photo(product.image_url)}
        <div class="grow">
          <div class="name two">${product.name}</div>
          ${details(product, format)} ${promotionChip(product, format)}
          ${stockChip(product, localize)} ${kindChip(product, this.ctx)}
          ${hiddenChip(product, this.ctx)}
        </div>
        <button
          class="round ${added ? "added" : ""}"
          aria-label="${localize(
            added ? "variant_remove" : this.variant ? "variant_add" : "substitute_add",
          )} : ${product.name}"
          aria-pressed=${this.variant ? (added ? "true" : "false") : nothing}
          ?disabled=${busy.has("substitute") || (this.take && product.available === false)}
          @click=${() => (added ? this.takeBack(product) : this.choose(product))}
        >
          ${icon(added ? mdiCheck : mdiPlus, 22)}
        </button>
      </div>
    `;
  };

  private async choose(product: Product) {
    const { api, close, open, run } = this.ctx;
    const id = this.item.product_id;

    if (this.variant) {
      // The window stays open: the next one is a touch away.
      await run("substitute", () => api.addVariant(id, product.id));
      return;
    }

    const done = await run("substitute", async () => {
      await api.addSubstitute(id, product.id);

      if (this.take) {
        await api.takeSubstitute(id, product.id);
      }
    });

    if (!done) {
      return;
    }

    if (this.take) {
      close();
    } else {
      open({ kind: "item", id });
    }
  }

  private takeBack(product: Product) {
    const { api, run } = this.ctx;

    void run("substitute", () => api.removeVariant(this.item.product_id, product.id));
  }

  private submit = (event: SubmitEvent) => {
    event.preventDefault();

    const input = this.renderRoot.querySelector("input")!;
    const term = input.value.trim();

    if (this.ctx.busy.has("substitutes")) {
      return;
    }

    // Puts the phone's keyboard away: the results are under it.
    input.blur();

    if (!term) {
      this.found = undefined;
      this.showAll = false;

      return;
    }

    void this.ctx.run("substitutes", async () => {
      this.found = await this.ctx.api.search(term);
      this.showAll = false;
    });
  };
}

declare global {
  interface HTMLElementTagNameMap {
    "ph-substitute-dialog": PhSubstituteDialog;
  }
}
