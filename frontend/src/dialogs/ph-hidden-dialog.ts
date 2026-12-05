import { mdiChevronDown, mdiChevronRight, mdiClose } from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { icon } from "../components/parts";
import "../components/ph-dialog";
import type { Context } from "../context";
import { withWord } from "../services/list";
import { fieldStyles, sharedStyles } from "../styles";
import type { Aisle, Hiding } from "../types";

/** The aisles, sections and words nobody in the house wants to see. */
@customElement("ph-hidden-dialog")
export class PhHiddenDialog extends LitElement {
  @property({ attribute: false }) public ctx!: Context;

  /** The aisle opened on its sections. */
  @state() private opened?: string;

  @state() private sections: Record<string, Aisle[]> = {};

  public static styles = [
    sharedStyles,
    fieldStyles,
    css`
      .intro {
        margin: 4px 4px 0;
        font-size: 14px;
      }

      .option {
        min-height: 52px;
        gap: 4px;
        padding: 0 4px 0 14px;
        font-size: 15px;
      }

      .expand,
      .toggle,
      button.sub {
        border: none;
        font: inherit;
        color: inherit;
        background: none;
      }

      .expand {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 48px;
        padding: 0;
        text-align: left;
      }

      .expand svg {
        color: var(--ph-muted);
      }

      .toggle {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 56px;
        min-height: 48px;
        padding: 0;
      }

      button.sub {
        width: 100%;
        min-height: 48px;
        padding: 0 12px 0 30px;
        font-size: 14px;
        text-align: left;
      }

      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        padding: 12px 12px 0;
      }

      .word {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        min-height: 36px;
        padding: 0 4px 0 14px;
        border-radius: 18px;
        font-size: 14px;
        background: var(--ph-ground);
      }

      .word .round {
        width: 32px;
        height: 32px;
        color: var(--ph-muted);
        background: none;
      }

      form {
        display: flex;
        gap: 8px;
        padding: 12px;
      }

      .empty {
        padding: 12px 30px;
      }

      .actions {
        display: flex;
        justify-content: flex-end;
      }

      .actions .button {
        min-height: 48px;
        border-radius: 24px;
      }
    `,
  ];

  protected render() {
    const { localize, state } = this.ctx;
    const { words } = state.hiding;

    return html`
      <ph-dialog .heading=${localize("hidden_aisles")} .closeLabel=${localize("close")}>
        <div class="muted intro">${localize("hidden_intro")}</div>
        <div class="section">${localize("hidden_words")}</div>
        <div class="card">
          ${words.length
            ? html`<div class="chips">
                ${words.map(
                  (word) => html`<span class="word">
                    ${word}
                    <button
                      class="round"
                      aria-label=${localize("word_unhide", { word })}
                      @click=${() => this.save({ words: words.filter((one) => one !== word) })}
                    >
                      ${icon(mdiClose, 18)}
                    </button>
                  </span>`,
                )}
              </div>`
            : nothing}
          <form @submit=${this.addWord}>
            <div class="field">
              <input
                maxlength="100"
                autocomplete="off"
                aria-label=${localize("hidden_word_add")}
                placeholder=${localize("hidden_word_add")}
              />
            </div>
            <button class="button soft">${localize("add")}</button>
          </form>
        </div>
        <div class="section">${localize("aisles")}</div>
        <div class="card">${state.aisles.map((aisle) => this.renderAisle(aisle))}</div>
        <div slot="actions" class="actions">
          <button class="button" @click=${this.close}>${localize("close")}</button>
        </div>
      </ph-dialog>
    `;
  }

  private renderAisle(aisle: Aisle) {
    const { localize, state } = this.ctx;
    const { aisles, sections } = state.hiding;
    const hidden = aisles.includes(aisle.id);
    const opened = this.opened === aisle.id;
    const known = this.sections[aisle.id];

    return html`
      <div class="row option">
        <button
          class="grow expand"
          aria-expanded=${opened ? "true" : "false"}
          aria-label=${localize("aisle_open", { name: aisle.name })}
          @click=${() => this.open(aisle.id)}
        >
          <span class="grow">${aisle.name}</span>
          ${icon(opened ? mdiChevronDown : mdiChevronRight, 20)}
        </button>
        <button
          class="toggle"
          role="switch"
          aria-checked=${hidden ? "true" : "false"}
          aria-label=${aisle.name}
          @click=${() =>
            this.save({
              aisles: hidden ? aisles.filter((one) => one !== aisle.id) : [...aisles, aisle.id],
            })}
        >
          <span class="switch"></span>
        </button>
      </div>
      ${opened
        ? known
          ? known.map((section) => {
              const on = hidden || sections.some((one) => one.id === section.id);

              return html`<button
                class="row sub"
                role="switch"
                aria-checked=${on ? "true" : "false"}
                ?disabled=${hidden}
                @click=${() =>
                  this.save({
                    sections: on
                      ? sections.filter((one) => one.id !== section.id)
                      : [...sections, { ...section, aisle_id: aisle.id }],
                  })}
              >
                <span class="grow">${section.name}</span>
                <span class="switch"></span>
              </button>`;
            })
          : html`<div class="muted empty">${localize("loading")}</div>`
        : nothing}
    `;
  }

  private async open(aisleId: string) {
    this.opened = this.opened === aisleId ? undefined : aisleId;

    if (this.opened === undefined || this.sections[aisleId]) {
      return;
    }

    await this.ctx.run(`sections ${aisleId}`, async () => {
      this.sections = { ...this.sections, [aisleId]: await this.ctx.api.sections(aisleId) };
    });
  }

  private save(changes: Partial<Hiding>) {
    const { api, run, state } = this.ctx;

    void run("hiding", () => api.setHiding({ ...state.hiding, ...changes }));
  }

  private addWord = (event: SubmitEvent) => {
    event.preventDefault();

    const input = this.renderRoot.querySelector<HTMLInputElement>("form input")!;

    this.save(withWord(this.ctx.state.hiding, input.value));
    input.value = "";
  };

  private close = () => {
    this.dispatchEvent(new CustomEvent("dialog-closed", { bubbles: true, composed: true }));
  };
}

declare global {
  interface HTMLElementTagNameMap {
    "ph-hidden-dialog": PhHiddenDialog;
  }
}
