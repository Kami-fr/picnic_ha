import type { PicnicApi } from "./services/api";
import type { Formatter } from "./services/format";
import type { Asked } from "./services/list";
import type { Localizer } from "./services/localize";
import type { Item, Product, State } from "./types";

export type Dialog =
  | { kind: "item"; id: string }
  /** Any product of the catalogue, as the screen that opens it shows it. */
  | { kind: "product"; product: Product }
  | { kind: "equivalent"; id: string }
  /** `take`: buy the one chosen this time too; `variant`: choose a variant instead. */
  | { kind: "substitute"; id: string; take: boolean; variant?: boolean }
  | { kind: "slot" }
  /** The aisles, sections and words hidden. */
  | { kind: "hidden" };

/**
 * What every view needs, handed down by the panel.
 *
 * A new object each time something in it changes: that is what makes the views
 * draw again.
 */
export interface Context {
  api: PicnicApi;
  state: State;
  localize: Localizer;
  format: Formatter;
  /** What is waiting for Picnic, by product id or by name of the action. */
  busy: ReadonlySet<string>;
  /**
   * Do something, with its key in `busy` meanwhile.
   *
   * Says what went wrong if it did, and answers whether it worked. Does nothing
   * while the same key is busy: a double tap is one tap.
   */
  run(key: string, action: () => Promise<unknown>): Promise<boolean>;
  /** Tick an item or change its number: shown at once, taken back if it fails. */
  change(item: Item, changes: Partial<Asked>): Promise<void>;
  notify(message: string): void;
  open(dialog: Dialog): void;
  close(): void;
}
