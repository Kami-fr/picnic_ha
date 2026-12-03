import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";

/** As in `const.py`. */
const MAX_QUANTITY = 99;

/**
 * A number between a minus and a plus. Fires `step` with −1 or 1 and keeps
 * nothing: the number shown is the one it is given back.
 */
@customElement("ph-stepper")
export class PhStepper extends LitElement {
  @property({ type: Number }) public value = 1;

  /** Under this, the minus is dead. */
  @property({ type: Number }) public min = 1;

  @property({ type: Boolean }) public disabled = false;

  @property({ type: String }) public lessLabel = "";

  @property({ type: String }) public moreLabel = "";

  public static styles = css`
    :host {
      flex: none;
      display: flex;
      align-items: center;
      height: 40px;
      border-radius: 20px;
      background: color-mix(in srgb, var(--primary-text-color, #212121) 10%, transparent);
    }

    button {
      position: relative;
      width: 40px;
      height: 40px;
      padding: 0;
      border: none;
      border-radius: 50%;
      font-family: inherit;
      font-size: 22px;
      line-height: 1;
      color: var(--primary-color, #03a9f4);
      background: none;
      cursor: pointer;
      touch-action: manipulation;
    }

    button::after {
      content: "";
      position: absolute;
      inset: -4px 0;
    }

    button:disabled {
      opacity: 0.4;
      cursor: default;
    }

    button:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
    }

    span {
      min-width: 18px;
      text-align: center;
      font-weight: 500;
      font-variant-numeric: tabular-nums;
    }
  `;

  protected render() {
    return html`
      <button
        aria-label=${this.lessLabel}
        ?disabled=${this.disabled || this.value <= this.min}
        @click=${() => this.step(-1)}
      >
        −
      </button>
      <span>${this.value}</span>
      <button
        aria-label=${this.moreLabel}
        ?disabled=${this.disabled || this.value >= MAX_QUANTITY}
        @click=${() => this.step(1)}
      >
        +
      </button>
    `;
  }

  private step(change: number) {
    this.dispatchEvent(new CustomEvent("step", { detail: change }));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "ph-stepper": PhStepper;
  }
}
