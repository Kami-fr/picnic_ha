import { mdiChevronDown } from "@mdi/js";
import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import type { Context } from "../context";
import { hiddenBy, kindOf } from "../services/list";
import { pieces } from "../services/sheet";
import { sharedStyles } from "../styles";
import type { ProductSheet, SheetSection } from "../types";
import { icon } from "./parts";
import "./ph-product-row";

/** Picnic's `**bold**` and line breaks, as written. */
function rich(text: string) {
  return pieces(text).map((piece) => (piece.bold ? html`<b>${piece.text}</b>` : piece.text));
}

/**
 * What Picnic tells of a product: highlights and allergens in sight, the rest
 * folded, the alternatives below. Read when it is shown.
 */
@customElement("ph-product-sheet")
export class PhProductSheet extends LitElement {
  @property({ attribute: false }) public ctx!: Context;

  @property({ attribute: false }) public productId!: string;

  /** Without Picnic's alternatives: in the window of a product of the list, they are seldom alike. */
  @property({ type: Boolean }) public noAlternatives = false;

  /** Undefined while it is read, null if Picnic did not give it. */
  @state() private sheet?: ProductSheet | null;

  @state() private unfolded: ReadonlySet<string> = new Set();

  private asked?: string;

  public static styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }

      .points {
        margin: 12px 0 0;
        padding-left: 20px;
        font-size: 14px;
        line-height: 1.5;
      }

      .points li {
        margin: 2px 0;
      }

      .text {
        margin: 0 4px;
        font-size: 14px;
        line-height: 1.45;
      }

      /* Picnic's line breaks: "Pays d'origine", then the country. */
      .folded .text {
        white-space: pre-line;
      }

      .text + .text {
        margin-top: 6px;
      }

      .note {
        margin: 12px 4px 0;
      }

      .fold {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        min-height: 48px;
        padding: 0 12px 0 14px;
        border: none;
        font: inherit;
        font-size: 15px;
        text-align: left;
        color: inherit;
        background: none;
      }

      .fold svg {
        color: var(--ph-muted);
        transition: transform 0.2s;
      }

      .fold[aria-expanded="true"] svg {
        transform: rotate(180deg);
      }

      div.card > .folded {
        border-top: none;
        padding: 0 10px 12px;
      }

      table {
        width: 100%;
        margin-top: 6px;
        border-collapse: collapse;
        font-size: 14px;
      }

      td {
        padding: 5px 4px;
        border-top: 1px solid var(--ph-divider);
      }

      td:last-child {
        text-align: right;
        white-space: nowrap;
      }

      tr.part td:first-child {
        padding-left: 16px;
        color: var(--ph-muted);
      }
    `,
  ];

  protected willUpdate(changed: PropertyValues<this>) {
    if (changed.has("productId") && this.productId !== this.asked) {
      this.asked = this.productId;
      this.sheet = undefined;
      this.unfolded = new Set();
      void this.read(this.productId);
    }
  }

  private async read(productId: string) {
    let sheet: ProductSheet | null = null;

    try {
      sheet = await this.ctx.api.sheet(productId);
    } catch {
      // Said in the sheet's place: nothing else depends on it.
    }

    if (productId === this.asked) {
      this.sheet = sheet;
    }
  }

  protected render() {
    const { localize } = this.ctx;
    const sheet = this.sheet;

    if (sheet === undefined) {
      return html`<div class="muted note">${localize("sheet_loading")}</div>`;
    }

    if (sheet === null) {
      return html`<div class="muted note">${localize("sheet_unavailable")}</div>`;
    }

    return html`
      ${
        sheet.highlights.length
          ? html`<ul class="points">
              ${sheet.highlights.map((text) => html`<li>${rich(text)}</li>`)}
            </ul>`
          : nothing
      }
      ${this.renderAllergens(sheet)} ${this.renderFolds(sheet)}
      ${this.noAlternatives ? nothing : this.renderAlternatives(sheet)}
    `;
  }

  private renderAllergens({ contains, may_contain }: ProductSheet) {
    const { localize } = this.ctx;

    if (!contains.length && !may_contain.length) {
      return nothing;
    }

    return html`
      <div class="section">${localize("allergens")}</div>
      ${
        contains.length
          ? html`<div class="text">${localize("contains", { list: contains.join(", ") })}</div>`
          : nothing
      }
      ${
        may_contain.length
          ? html`<div class="text muted">
              ${localize("may_contain", { list: may_contain.join(", ") })}
            </div>`
          : nothing
      }
    `;
  }

  private renderFolds(sheet: ProductSheet) {
    const { localize } = this.ctx;
    const sections: SheetSection[] = [...sheet.sections];

    if (sheet.description) {
      sections.push({
        title: localize("description"),
        paragraphs: [sheet.description],
        rows: [],
      });
    }

    if (!sections.length) {
      return nothing;
    }

    return html`
      <div class="section">${localize("more_information")}</div>
      <div class="card">${sections.map((section) => this.renderFold(section))}</div>
    `;
  }

  private renderFold(section: SheetSection) {
    const open = this.unfolded.has(section.title);

    return html`
      <button
        class="fold"
        aria-expanded=${open ? "true" : "false"}
        @click=${() => this.toggle(section.title)}
      >
        <span class="grow">${section.title}</span>${icon(mdiChevronDown, 22)}
      </button>
      ${
        open
          ? html`<div class="folded">
              ${section.paragraphs.map((text) => html`<div class="text">${rich(text)}</div>`)}
              ${
                section.rows.length
                  ? html`<table>
                      ${section.rows.map(
                        (row) =>
                          html`<tr class=${row.part ? "part" : ""}>
                            <td>${row.name}</td>
                            <td>${row.value}</td>
                          </tr>`,
                      )}
                    </table>`
                  : nothing
              }
            </div>`
          : nothing
      }
    `;
  }

  private renderAlternatives(sheet: ProductSheet) {
    const { ctx } = this;
    // As in a search, the vegetarian mode and the hidden aisles leave them out.
    const shown = sheet.alternatives.filter(
      (product) => kindOf(product, ctx.state) === null && hiddenBy(product, ctx.state) === null,
    );

    if (!shown.length) {
      return nothing;
    }

    return html`
      <div class="section">${ctx.localize("alternatives")}</div>
      <div class="card">
        ${shown.map((product) => html`<ph-product-row .ctx=${ctx} .product=${product}></ph-product-row>`)}
      </div>
    `;
  }

  private toggle(title: string) {
    const unfolded = new Set(this.unfolded);

    if (!unfolded.delete(title)) {
      unfolded.add(title);
    }

    this.unfolded = unfolded;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "ph-product-sheet": PhProductSheet;
  }
}
