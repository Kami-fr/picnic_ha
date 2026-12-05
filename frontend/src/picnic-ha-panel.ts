import { mdiChevronRight, mdiDotsVertical, mdiMagnify, mdiTruck, mdiTruckFast } from "@mdi/js";
import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { icon } from "./components/parts";
import type { Context, Dialog } from "./context";
import "./dialogs/ph-equivalent-dialog";
import "./dialogs/ph-hidden-dialog";
import "./dialogs/ph-item-dialog";
import "./dialogs/ph-product-dialog";
import "./dialogs/ph-slot-dialog";
import "./dialogs/ph-substitute-dialog";
import { PicnicApi } from "./services/api";
import { Formatter } from "./services/format";
import {
  buyableItems,
  chosenSlot,
  listTotal,
  selectedItems,
  selectedSlot,
  taken,
  withAsked,
  type Asked,
} from "./services/list";
import { counted, errorText, localizer, type Localizer } from "./services/localize";
import { sharedStyles } from "./styles";
import type { FillResult, HomeAssistant, Item, Line, Order, State } from "./types";
import "./views/ph-cart-view";
import "./views/ph-list-view";
import "./views/ph-new-view";
import "./views/ph-promotions-view";
import "./views/ph-search-view";

type View = "my_list" | "promotions" | "new_products" | "cart";

const VIEWS: View[] = ["my_list", "promotions", "new_products", "cart"];

/** Marks the step of the browser's history an open dialog borrows. */
const OVERLAY = "picnicHaOverlay";

/** Until the next try, while the account is not there. Home Assistant is asked, not Picnic. */
const RETRY_AFTER = 5000;

/**
 * Root of the panel. Home Assistant sets `hass` and `narrow` on it.
 *
 * The panel is a single step of the browser's history. A dialog or the search
 * borrows one more while it is open, so that the phone's back button closes it
 * instead of leaving the panel.
 */
@customElement("picnic-ha-panel")
export class PicnicHaPanel extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;

  @property({ type: Boolean }) public narrow = false;

  @state() private data?: State;

  @state() private error?: unknown;

  @state() private view: View = "my_list";

  @state() private searching = false;

  @state() private dialog?: Dialog;

  @state() private menu = false;

  @state() private busy: ReadonlySet<string> = new Set();

  /** What was asked of the items and not answered yet, by product id. */
  @state() private asked: ReadonlyMap<string, Asked> = new Map();

  private readonly api = new PicnicApi(() => this.hass);

  private localize: Localizer = localizer("en");

  private format = new Formatter("en", "UTC");

  private ctx?: Context;

  private unsubscribe?: Promise<() => Promise<void>>;

  /** Hears the current subscription; what an older one still says is ignored. */
  private hear?: (data: State | null) => void;

  private retry?: ReturnType<typeof setTimeout>;

  public static styles = [
    sharedStyles,
    css`
      :host {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
        min-height: 100dvh;
        color: var(--primary-text-color);
        background: var(--primary-background-color, #fafafa);
        font-family: var(--ha-font-family-body, Roboto, sans-serif);
        font-size: 16px;
        line-height: 1.3;
      }

      .toolbar {
        position: sticky;
        top: 0;
        z-index: 3;
        display: flex;
        align-items: center;
        gap: 4px;
        min-height: var(--header-height, 56px);
        padding: 4px 8px;
        color: var(--app-header-text-color, var(--text-primary-color, #fff));
        background: var(--app-header-background-color, var(--primary-color, #03a9f4));
      }

      h1 {
        flex: 1;
        min-width: 0;
        margin: 0 0 0 8px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 18px;
        font-weight: 500;
      }

      .tool {
        width: 48px;
        height: 48px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: none;
        border-radius: 50%;
        background: none;
      }

      .scrim {
        position: fixed;
        inset: 0;
        z-index: 3;
      }

      .menu {
        position: absolute;
        top: 100%;
        right: 8px;
        z-index: 4;
        width: min(300px, calc(100% - 16px));
        padding: 6px;
        border: 1px solid var(--ph-divider);
        border-radius: 10px;
        color: var(--primary-text-color);
        background: var(--card-background-color, #fff);
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
      }

      .menu button {
        width: 100%;
        min-height: 48px;
        padding: 6px 12px;
        border: none;
        border-radius: 6px;
        background: none;
        font-size: 15px;
        text-align: left;
      }

      .menu button:hover {
        background: var(--ph-ground);
      }

      .menu .muted {
        font-size: 13px;
      }

      .menu .option {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .version {
        margin-top: 6px;
        padding: 10px 12px 4px;
        border-top: 1px solid var(--ph-divider);
        font-size: 12px;
        color: var(--ph-muted);
      }

      .menu .version button {
        min-height: 40px;
        padding: 0;
        font-size: 13px;
        color: var(--ph-primary);
      }

      main {
        flex: 1;
        width: 100%;
        max-width: 720px;
        margin: 0 auto;
        padding: 16px;
      }

      .delivery {
        width: 100%;
        padding-left: 16px;
        border: none;
        font-size: inherit;
        text-align: left;
      }

      .delivery svg {
        color: var(--ph-muted);
      }

      /* One row, not a list: no line between the icon and the words. */
      div.card.order > * + * {
        border-top: none;
      }

      .order {
        margin-bottom: 8px;
      }

      .views {
        display: flex;
        gap: 2px;
        margin-top: 16px;
        padding: 3px;
        border-radius: 12px;
        background: var(--ph-divider);
      }

      .views button {
        flex: 1;
        min-width: 0;
        min-height: 42px;
        padding: 6px 4px;
        border: none;
        border-radius: 9px;
        font-size: 14px;
        font-weight: 700;
        color: var(--ph-muted);
        background: none;
      }

      .views button[aria-pressed="true"] {
        color: var(--ph-on-primary);
        background: var(--ph-primary);
      }

      footer {
        position: sticky;
        bottom: 0;
        z-index: 2;
        border-top: 1px solid var(--ph-divider);
        background: var(--card-background-color, #fff);
      }

      footer > div {
        display: flex;
        align-items: center;
        gap: 12px;
        max-width: 720px;
        min-height: 64px;
        margin: 0 auto;
        padding: 10px 16px calc(10px + var(--safe-area-inset-bottom, 0px));
      }
    `,
  ];

  // Life

  public connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener("popstate", this.onPop);

    // Home Assistant keeps the element and puts it back on the next visit.
    if (this.hasUpdated) {
      this.enter();
    }
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener("popstate", this.onPop);
    this.hass.connection.removeEventListener("ready", this.restart);
    this.stop();
    this.clearOverlay();
  }

  protected firstUpdated(): void {
    this.enter();
  }

  private enter() {
    this.hass.connection.addEventListener("ready", this.restart);
    this.start();
  }

  private start() {
    const hear = (data: State | null) => {
      if (this.hear !== hear) {
        return;
      }

      if (data) {
        this.data = data;
        this.error = undefined;
      } else {
        this.restart();
      }
    };

    this.hear = hear;
    this.unsubscribe = this.api.subscribe(hear);
    this.unsubscribe.then(
      () => {
        // The cart moves in the Picnic app too: read it again at every visit.
        if (this.hear === hear) {
          void this.run("cart", this.api.readCart);
        }
      },
      (error: unknown) => {
        if (this.hear === hear) {
          this.error = error;
          this.retry = setTimeout(this.restart, RETRY_AFTER);
        }
      },
    );
  }

  private stop() {
    clearTimeout(this.retry);
    this.hear = undefined;
    // It may never have started, or have gone with its connection.
    this.unsubscribe?.then((stop) => stop()).catch(() => undefined);
    this.unsubscribe = undefined;
  }

  /** The connection is back, or the account was loaded again. */
  private restart = () => {
    this.stop();
    this.start();
  };

  protected willUpdate(changed: PropertyValues): void {
    const language = this.hass.locale?.language ?? this.hass.language;
    const timeZone = this.hass.config.time_zone;

    if (language !== this.format.language || timeZone !== this.format.timeZone) {
      this.localize = localizer(language);
      this.format = new Formatter(language, timeZone);
      this.ctx = undefined;
    }

    if (
      this.data &&
      (!this.ctx || changed.has("data") || changed.has("busy") || changed.has("asked"))
    ) {
      this.ctx = {
        api: this.api,
        state: { ...this.data, items: withAsked(this.data.items, this.asked) },
        localize: this.localize,
        format: this.format,
        busy: this.busy,
        run: this.run,
        change: this.change,
        notify: this.notify,
        open: this.open,
        close: this.close,
      };
    }
  }

  // What the views ask for

  private run = async (key: string, action: () => Promise<unknown>): Promise<boolean> => {
    if (this.busy.has(key)) {
      return false;
    }

    this.busy = new Set([...this.busy, key]);

    try {
      await action();

      return true;
    } catch (error) {
      this.notify(errorText(this.localize, error));

      return false;
    } finally {
      this.busy = new Set([...this.busy].filter((other) => other !== key));
    }
  };

  private change = async (item: Item, changes: Partial<Asked>): Promise<void> => {
    const id = item.product_id;
    const asked = { selected: item.selected, quantity: taken(item).quantity, ...changes };

    this.asked = new Map(this.asked).set(id, asked);

    try {
      await this.api.update(id, changes);
    } catch (error) {
      this.notify(errorText(this.localize, error));
    } finally {
      // The new state came before the answer. A later press has its own to wait for.
      if (this.asked.get(id) === asked) {
        this.asked = new Map([...this.asked].filter(([other]) => other !== id));
      }
    }
  };

  /** Through Home Assistant's own toast. */
  private notify = (message: string) => {
    this.dispatchEvent(
      new CustomEvent("hass-notification", {
        detail: { message },
        bubbles: true,
        composed: true,
      }),
    );
  };

  private open = (dialog: Dialog) => {
    if (this.searching && this.dialog === undefined) {
      // A sheet over the search: its own step, so that back leaves the search open.
      history.pushState({ ...history.state, [OVERLAY]: true }, "");
    } else {
      this.borrowStep();
    }
    this.dialog = dialog;
  };

  private openSearch = () => {
    this.borrowStep();
    this.searching = true;
  };

  private borrowStep() {
    if (history.state?.[OVERLAY] !== true) {
      history.pushState({ ...history.state, [OVERLAY]: true }, "");
    }
  }

  /** Close what is open, and give its step of the history back. */
  private close = () => {
    if (this.searching && this.dialog !== undefined) {
      history.back();
      return;
    }

    const opened = this.dialog !== undefined || this.searching;

    this.clearOverlay();

    // Only once: going back takes a moment, and twice would leave the panel.
    if (opened && history.state?.[OVERLAY] === true) {
      history.back();
    }
  };

  /** Back was pressed: the browser took the step already. */
  private onPop = () => {
    if (this.searching && this.dialog !== undefined) {
      this.dialog = undefined;
    } else {
      this.clearOverlay();
    }
  };

  private clearOverlay() {
    this.dialog = undefined;
    this.searching = false;
    this.menu = false;
  }

  private show(view: View) {
    this.view = view;
    window.scrollTo({ top: 0 });
  }

  private fill = async () => {
    let result: FillResult | undefined;

    if (
      !(await this.run("fill", async () => {
        result = await this.api.fillCart();
      })) ||
      !result
    ) {
      return;
    }

    const names = (lines: Line[]) => lines.map((line) => line.name).join(", ");
    const missing = [
      result.not_added.length &&
        this.localize("fill_missing", { names: names(result.not_added) }),
      result.out_of_stock.length &&
        this.localize("fill_out_of_stock", { names: names(result.out_of_stock) }),
    ].filter(Boolean);

    if (missing.length) {
      this.notify(missing.join(" · "));
    } else if (result.added.length) {
      this.notify(
        counted(this.localize, this.format.language, "fill_added", result.added.length),
      );
    } else {
      this.notify(this.localize("fill_nothing"));
    }
  };

  private refresh = () => {
    this.menu = false;
    void this.run("refresh", this.api.refresh);
  };

  // Drawing

  protected render() {
    if (this.searching && this.ctx) {
      return html`<ph-search-view .ctx=${this.ctx}></ph-search-view>${this.renderDialog()}`;
    }

    return html`
      ${this.renderToolbar()}
      <main>${this.renderPage()}</main>
      ${this.renderFooter()} ${this.renderDialog()}
    `;
  }

  private renderToolbar() {
    return html`
      ${this.menu
        ? html`<div class="scrim" @click=${() => (this.menu = false)}></div>`
        : nothing}
      <div class="toolbar">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <h1>Picnic HA</h1>
        ${this.ctx
          ? html`
              <button class="tool" aria-label=${this.localize("search")} @click=${this.openSearch}>
                ${icon(mdiMagnify)}
              </button>
              <button
                class="tool"
                aria-label=${this.localize("more")}
                aria-expanded=${this.menu ? "true" : "false"}
                @click=${() => (this.menu = !this.menu)}
              >
                ${icon(mdiDotsVertical)}
              </button>
            `
          : nothing}
        ${this.menu ? this.renderMenu() : nothing}
      </div>
    `;
  }

  private renderMenu() {
    const { refreshed_at: refreshedAt, refreshing, vegetarian } = this.data!;

    return html`
      <div class="menu">
        <button ?disabled=${refreshing} @click=${this.refresh}>
          ${this.localize(refreshing ? "refreshing" : "refresh_prices")}
          <div class="muted">
            ${refreshedAt
              ? this.localize("refreshed", { when: this.format.dayAndTime(refreshedAt) })
              : this.localize("never_refreshed")}
          </div>
        </button>
        ${vegetarian === null
          ? nothing
          : html`<button
              class="option"
              role="switch"
              aria-checked=${vegetarian ? "true" : "false"}
              @click=${() => this.run("vegetarian", () => this.api.setVegetarian(!vegetarian))}
            >
              <div class="grow">
                ${this.localize("vegetarian")}
                <div class="muted">${this.localize("vegetarian_for")}</div>
              </div>
              <span class="switch"></span>
            </button>`}
        <button @click=${this.openHidden}>
          ${this.localize("hidden_aisles")}
          <div class="muted one-line">${this.hiddenSummary()}</div>
        </button>
        ${this.renderVersion()}
      </div>
    `;
  }

  /** The panel's version; when it is older than the integration, the page wants a reload. */
  private renderVersion() {
    const installed = this.data!.version;

    return html`<div class="version">
      Picnic HA ${__VERSION__}
      ${installed && installed !== __VERSION__
        ? html`<button @click=${() => location.reload()}>
            ${this.localize("reload", { version: installed })}
          </button>`
        : nothing}
    </div>`;
  }

  /** "Vins, bières & apéritif, Bébé, Tic Tac" */
  private hiddenSummary(): string {
    const { aisles, hiding } = this.data!;
    const names = [
      ...aisles.filter((aisle) => hiding.aisles.includes(aisle.id)).map((aisle) => aisle.name),
      ...hiding.sections.map((section) => section.name),
      ...hiding.words,
    ];

    return names.length ? names.join(", ") : this.localize("hidden_none");
  }

  private openHidden = () => {
    this.menu = false;
    this.open({ kind: "hidden" });
  };

  private renderPage() {
    if (this.error) {
      return html`<div class="empty">${errorText(this.localize, this.error)}</div>`;
    }

    if (!this.ctx) {
      return html`<div class="empty">${this.localize("loading")}</div>`;
    }

    return html`
      ${this.renderDelivery()}
      <div class="views">
        ${VIEWS.map(
          (view) => html`<button
            aria-pressed=${view === this.view ? "true" : "false"}
            @click=${() => this.show(view)}
          >
            ${this.localize(view)}
          </button>`,
        )}
      </div>
      ${this.view === "my_list"
        ? html`<ph-list-view .ctx=${this.ctx}></ph-list-view>`
        : this.view === "promotions"
          ? html`<ph-promotions-view .ctx=${this.ctx}></ph-promotions-view>`
          : this.view === "new_products"
            ? html`<ph-new-view .ctx=${this.ctx}></ph-new-view>`
            : html`<ph-cart-view .ctx=${this.ctx}></ph-cart-view>`}
    `;
  }

  /** A delivery ordered already: when it comes, and how far along it is. */
  private renderOrder(order: Order) {
    const start = order.arrival_start ?? order.start;
    const end = order.arrival_end ?? order.end;
    const step = order.on_the_way
      ? "order_on_the_way"
      : order.arrival_start
        ? "order_announced"
        : "order_placed";

    return html`
      <div class="card row delivery order">
        ${icon(mdiTruckFast, 26)}
        <div class="grow">
          <div class="name">${this.format.day(start)} · ${this.format.window({ start, end })}</div>
          <div class="muted one-line">${this.localize(step)}</div>
        </div>
      </div>
    `;
  }

  private renderDelivery() {
    const slot = chosenSlot(this.data!);
    const cutOff = slot?.cut_off;

    return html`
      ${this.data!.orders.map((order) => this.renderOrder(order))}
      <button
        class="card row delivery"
        ?disabled=${!this.data!.cart}
        @click=${() => this.open({ kind: "slot" })}
      >
        ${icon(mdiTruck, 26)}
        <div class="grow">
          <div class="name">
            ${slot
              ? `${this.format.day(slot.start)} · ${this.format.window(slot)}`
              : this.localize(this.data!.cart ? "no_slot" : "loading")}
          </div>
          ${cutOff
            ? html`<div class="muted one-line">
                ${Date.parse(cutOff) < Date.now()
                  ? this.localize("cut_off_passed")
                  : this.localize("order_before", { when: this.format.weekdayAndTime(cutOff) })}
              </div>`
            : nothing}
        </div>
        ${icon(mdiChevronRight)}
      </button>
    `;
  }

  private renderFooter() {
    if (!this.ctx) {
      return nothing;
    }

    return html`<footer>
      <div>${this.view === "cart" ? this.renderCartTotal() : this.renderListTotal()}</div>
    </footer>`;
  }

  private renderListTotal() {
    const { items } = this.ctx!.state;
    const ticked = selectedItems(items).length;
    const count = buyableItems(items).length;
    const missing = ticked - count;
    const minimum = selectedSlot(this.data!)?.minimum;
    const filling = this.busy.has("fill");

    return html`
      <div class="grow">
        <div class="name">
          ${counted(this.localize, this.format.language, "products", count)} ·
          ${this.format.money(listTotal(items))}
        </div>
        ${missing || minimum
          ? html`<div class="muted one-line">
              ${missing
                ? counted(this.localize, this.format.language, "missing", missing)
                : this.localize("minimum", { amount: this.format.round(minimum!) })}
            </div>`
          : nothing}
      </div>
      <button class="button" ?disabled=${ticked === 0 || filling} @click=${this.fill}>
        ${this.localize(filling ? "filling" : "fill")}
      </button>
    `;
  }

  private renderCartTotal() {
    const { cart } = this.data!;
    const total = cart?.total_price ?? null;
    const left = (selectedSlot(this.data!)?.minimum ?? 0) - (total ?? 0);

    return html`
      <div class="grow">
        <div class="name">
          ${this.format.money(total)}
          ${cart?.total_savings
            ? html`<span class="chip">
                ${this.localize("cart_savings", { amount: this.format.money(cart.total_savings) })}
              </span>`
            : nothing}
        </div>
        <div class="muted">
          ${left > 0 && total !== null
            ? this.localize("minimum_left", { amount: this.format.money(left) })
            : this.localize("cart_app")}
        </div>
      </div>
    `;
  }

  private renderDialog() {
    const { ctx, dialog } = this;

    if (!ctx || !dialog) {
      return nothing;
    }

    if (dialog.kind === "slot") {
      return html`<ph-slot-dialog .ctx=${ctx} @dialog-closed=${this.close}></ph-slot-dialog>`;
    }

    if (dialog.kind === "hidden") {
      return html`<ph-hidden-dialog .ctx=${ctx} @dialog-closed=${this.close}></ph-hidden-dialog>`;
    }

    if (dialog.kind === "product") {
      return html`<ph-product-dialog
        .ctx=${ctx}
        .product=${dialog.product}
        @dialog-closed=${this.close}
      ></ph-product-dialog>`;
    }

    const item = ctx.state.items.find((found) => found.product_id === dialog.id);

    if (!item) {
      return nothing;
    }

    if (dialog.kind === "substitute") {
      return html`<ph-substitute-dialog
        .ctx=${ctx}
        .item=${item}
        .take=${dialog.take}
        .variant=${dialog.variant ?? false}
        @dialog-closed=${dialog.variant ? () => this.open({ kind: "item", id: item.product_id }) : this.close}
      ></ph-substitute-dialog>`;
    }

    return dialog.kind === "item"
      ? html`<ph-item-dialog
          .ctx=${ctx}
          .item=${item}
          @dialog-closed=${this.close}
        ></ph-item-dialog>`
      : html`<ph-equivalent-dialog
          .ctx=${ctx}
          .item=${item}
          @dialog-closed=${this.close}
        ></ph-equivalent-dialog>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "picnic-ha-panel": PicnicHaPanel;
  }
}
