import { mdiClose } from "@mdi/js";
import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";

import { icon } from "./parts";

/**
 * A modal dialog: rises from the bottom of a phone, centred on a wider screen.
 *
 * Fires `dialog-closed` when dismissed; whoever opened it takes it away.
 */
@customElement("ph-dialog")
export class PhDialog extends LitElement {
  @property({ type: String }) public heading = "";

  @property({ type: String }) public closeLabel = "";

  /** The press the next click comes from started on the scrim itself. */
  private pressedOnScrim = false;

  public static styles = css`
    .scrim {
      position: fixed;
      inset: 0;
      z-index: 10;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      background: rgba(0, 0, 0, 0.5);
      /* A flick on it must not scroll the page behind. */
      touch-action: none;
    }

    .surface {
      width: 100%;
      min-width: 0;
      /* dvh: what is left of the screen once a keyboard is up. */
      max-height: 92dvh;
      display: flex;
      flex-direction: column;
      border-radius: 16px 16px 0 0;
      color: var(--primary-text-color);
      background: var(--card-background-color, #fff);
      outline: none;
    }

    header {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 8px 8px 16px;
      border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    }

    h2 {
      flex: 1;
      min-width: 0;
      margin: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 18px;
      font-weight: 500;
    }

    header button {
      width: 48px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: none;
      border-radius: 50%;
      color: var(--secondary-text-color);
      background: none;
      cursor: pointer;
    }

    header button:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
    }

    svg {
      fill: currentColor;
    }

    .content {
      flex: 1;
      padding: 4px 16px 16px;
      overflow-y: auto;
      overscroll-behavior: contain;
      touch-action: pan-y;
    }

    /* The companion app draws the page under the phone's navigation bar. */
    footer {
      padding: 12px 16px calc(12px + var(--safe-area-inset-bottom, 0px));
      border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    }

    @media (min-width: 600px) {
      .scrim {
        align-items: center;
      }

      .surface {
        max-width: 520px;
        border-radius: 16px;
      }
    }
  `;

  public connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener("keydown", this.onKey);
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener("keydown", this.onKey);
  }

  protected firstUpdated(): void {
    this.renderRoot.querySelector<HTMLElement>(".surface")?.focus();
  }

  protected render() {
    return html`
      <div class="scrim" @pointerdown=${this.onPress} @click=${this.onClick}>
        <div class="surface" role="dialog" aria-modal="true" aria-label=${this.heading} tabindex="-1">
          <header>
            <h2>${this.heading}</h2>
            <button aria-label=${this.closeLabel} @click=${this.close}>${icon(mdiClose)}</button>
          </header>
          <div class="content"><slot></slot></div>
          <footer><slot name="actions"></slot></footer>
        </div>
      </div>
    `;
  }

  private close = () => {
    this.dispatchEvent(new CustomEvent("dialog-closed", { bubbles: true, composed: true }));
  };

  private onKey = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      this.close();
    }
  };

  private onPress = (event: PointerEvent) => {
    this.pressedOnScrim = event.target === event.currentTarget;
  };

  /** Only for a press that stayed on the scrim, not a drag that ended there. */
  private onClick = (event: Event) => {
    if (this.pressedOnScrim && event.target === event.currentTarget) {
      this.close();
    }

    this.pressedOnScrim = false;
  };
}

declare global {
  interface HTMLElementTagNameMap {
    "ph-dialog": PhDialog;
  }
}
