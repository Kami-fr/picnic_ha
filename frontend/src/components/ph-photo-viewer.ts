import { mdiChevronLeft, mdiChevronRight, mdiClose } from "@mdi/js";
import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import type { Context } from "../context";
import { sharedStyles } from "../styles";
import { icon } from "./parts";

/** A product's pictures, large, over everything: one touch outside closes them. */
@customElement("ph-photo-viewer")
export class PhPhotoViewer extends LitElement {
  @property({ attribute: false }) public ctx!: Context;

  @property({ attribute: false }) public productId!: string;

  /** The picture of the list, shown until the large ones come. */
  @property({ attribute: false }) public fallback: string | null = null;

  @state() private images: string[] = [];

  @state() private index = 0;

  /** Where a swipe started. */
  private startX: number | null = null;

  /** A swipe is not a touch outside the picture. */
  private swiped = false;

  public static styles = [
    sharedStyles,
    css`
      .viewer {
        position: fixed;
        inset: 0;
        z-index: 10;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #000;
        touch-action: pan-y;
      }

      img {
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        user-select: none;
      }

      .round {
        position: absolute;
        width: 48px;
        height: 48px;
        color: #fff;
        background: rgba(255, 255, 255, 0.14);
      }

      .close {
        top: calc(12px + var(--safe-area-inset-top, 0px));
        right: 12px;
      }

      .previous,
      .next {
        top: 50%;
        transform: translateY(-50%);
      }

      .previous {
        left: 12px;
      }

      .next {
        right: 12px;
      }

      .count {
        position: absolute;
        bottom: calc(16px + var(--safe-area-inset-bottom, 0px));
        padding: 4px 12px;
        border-radius: 12px;
        font-size: 14px;
        color: #fff;
        background: rgba(255, 255, 255, 0.14);
      }
    `,
  ];

  public connectedCallback(): void {
    super.connectedCallback();
    // Before the dialog under it: Escape closes the pictures only.
    window.addEventListener("keydown", this.onKey, true);
  }

  public disconnectedCallback(): void {
    window.removeEventListener("keydown", this.onKey, true);
    super.disconnectedCallback();
  }

  protected firstUpdated(_: PropertyValues<this>): void {
    this.renderRoot.querySelector<HTMLElement>(".close")?.focus();
    // The sheet is kept by the integration: no request to Picnic when it was just opened.
    void this.ctx.api
      .sheet(this.productId)
      .then((sheet) => {
        this.images = sheet.images;
      })
      .catch(() => undefined);
  }

  protected render() {
    const { localize } = this.ctx;
    const shown = this.images.length ? this.images : this.fallback ? [this.fallback] : [];
    const many = shown.length > 1;

    return html`
      <div
        class="viewer"
        role="dialog"
        aria-modal="true"
        aria-label=${localize("photos")}
        @click=${this.onClick}
        @pointerdown=${this.onDown}
        @pointerup=${this.onUp}
      >
        ${shown.length ? html`<img src=${shown[this.index % shown.length]} alt="" />` : nothing}
        <button class="round close" aria-label=${localize("close")} @click=${this.close}>
          ${icon(mdiClose, 24)}
        </button>
        ${many
          ? html`<button
                class="round previous"
                aria-label=${localize("photo_previous")}
                @click=${(event: Event) => this.step(event, -1)}
              >
                ${icon(mdiChevronLeft, 28)}
              </button>
              <button
                class="round next"
                aria-label=${localize("photo_next")}
                @click=${(event: Event) => this.step(event, 1)}
              >
                ${icon(mdiChevronRight, 28)}
              </button>
              <div class="count">${(this.index % shown.length) + 1} / ${shown.length}</div>`
          : nothing}
      </div>
    `;
  }

  private count(): number {
    return this.images.length || (this.fallback ? 1 : 0);
  }

  private step(event: Event | null, change: number) {
    event?.stopPropagation();

    const count = this.count();

    if (count > 1) {
      this.index = (this.index + change + count) % count;
    }
  }

  /** Outside the picture closes; on it, nothing. */
  private onClick = (event: MouseEvent) => {
    if (this.swiped) {
      this.swiped = false;
    } else if (!(event.target instanceof HTMLImageElement)) {
      this.close(event);
    }
  };

  private onDown = (event: PointerEvent) => {
    this.startX = event.clientX;
  };

  private onUp = (event: PointerEvent) => {
    const moved = this.startX === null ? 0 : event.clientX - this.startX;

    this.startX = null;
    this.swiped = Math.abs(moved) > 40;
    if (this.swiped) {
      this.step(null, moved < 0 ? 1 : -1);
    }
  };

  private onKey = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      this.close(event);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      this.step(null, event.key === "ArrowLeft" ? -1 : 1);
    }
  };

  private close = (event: Event) => {
    event.stopPropagation();
    this.dispatchEvent(new CustomEvent("viewer-closed"));
  };
}

declare global {
  interface HTMLElementTagNameMap {
    "ph-photo-viewer": PhPhotoViewer;
  }
}
