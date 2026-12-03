import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import "../components/ph-dialog";
import type { Context } from "../context";
import { chosenSlot, selectedSlot, slotDays } from "../services/list";
import { sharedStyles } from "../styles";
import type { Slot } from "../types";

/** The delivery slots, one day at a time. */
@customElement("ph-slot-dialog")
export class PhSlotDialog extends LitElement {
  @property({ attribute: false }) public ctx!: Context;

  /** The day looked at; the one of the cart's slot to begin with. */
  @state() private day?: string;

  public static styles = [
    sharedStyles,
    css`
      .days {
        display: flex;
        gap: 8px;
        margin: 0 -16px;
        padding: 12px 16px;
        overflow-x: auto;
        touch-action: pan-x;
        scrollbar-width: none;
      }

      .day {
        flex: 1 0 52px;
        padding: 9px 0;
        border: none;
        border-radius: 14px;
        font-size: 13px;
        color: var(--ph-muted);
        background: var(--ph-ground);
      }

      .day b {
        display: block;
        font-size: 19px;
        font-weight: 500;
        color: var(--primary-text-color);
      }

      .day[aria-pressed="true"],
      .day[aria-pressed="true"] b {
        color: var(--ph-on-primary);
      }

      .day[aria-pressed="true"] {
        background: var(--ph-primary);
      }

      .slots {
        margin-top: 8px;
      }

      .slot {
        width: 100%;
        min-height: 60px;
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 0;
        border: none;
        border-top: 1px solid var(--ph-divider);
        background: none;
        font-size: inherit;
        text-align: left;
      }

      .radio {
        width: 22px;
        height: 22px;
        flex: none;
        padding: 3px;
        border: 2px solid var(--ph-muted);
        border-radius: 50%;
        background-clip: content-box;
      }

      [aria-checked="true"] .radio {
        border-color: var(--ph-primary);
        background-color: var(--ph-primary);
      }
    `,
  ];

  protected render() {
    const { format, localize, state } = this.ctx;
    const chosen = chosenSlot(state);
    const current = selectedSlot(state);
    const days = slotDays(state.cart?.slots ?? [], format);
    const shown =
      days.find((day) => day.key === this.day) ??
      days.find((day) => day.slots.some((slot) => slot.id === current?.id)) ??
      days[0];

    return html`
      <ph-dialog .heading=${localize("slot_title")} .closeLabel=${localize("close")}>
        ${shown
          ? html`
              <div class="days">
                ${days.map(
                  (day) => html`<button
                    class="day"
                    aria-pressed=${day === shown ? "true" : "false"}
                    @click=${() => (this.day = day.key)}
                  >
                    ${format.weekday(day.slots[0].start)}<b
                      >${format.dayNumber(day.slots[0].start)}</b
                    >
                  </button>`,
                )}
              </div>
              ${shown.slots[0].cut_off
                ? html`<div class="muted">
                    ${localize("order_before", {
                      when: format.weekdayAndTime(shown.slots[0].cut_off),
                    })}
                  </div>`
                : nothing}
              <div class="slots" role="radiogroup" aria-label=${localize("slot_title")}>
                ${shown.slots.map((slot) => this.renderSlot(slot, slot.id === chosen?.id))}
              </div>
            `
          : html`<div class="empty">${localize("slot_none")}</div>`}
        <div slot="actions" class="muted">${localize("slot_app")}</div>
      </ph-dialog>
    `;
  }

  protected async firstUpdated(): Promise<void> {
    // The days have no place on the screen before the dialog around them does.
    await this.renderRoot.querySelector("ph-dialog")?.updateComplete;
    this.renderRoot
      .querySelector('.day[aria-pressed="true"]')
      ?.scrollIntoView({ inline: "center", block: "nearest" });
  }

  private renderSlot(slot: Slot, chosen: boolean) {
    const { busy, format, localize } = this.ctx;

    return html`
      <button
        class="slot"
        role="radio"
        aria-checked=${chosen ? "true" : "false"}
        ?disabled=${!slot.available || busy.has("slot")}
        @click=${() => this.choose(slot, chosen)}
      >
        <span class="radio"></span>
        <span class="grow">${format.window(slot)}</span>
        <span class="muted">${slot.available ? format.duration(slot) : localize("slot_full")}</span>
      </button>
    `;
  }

  private async choose(slot: Slot, chosen: boolean) {
    const { api, close, run } = this.ctx;

    if (chosen || (await run("slot", () => api.chooseSlot(slot.id)))) {
      close();
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "ph-slot-dialog": PhSlotDialog;
  }
}
