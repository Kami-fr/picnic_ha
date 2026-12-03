import type { PicnicApi } from "./services/api";
import type { Formatter } from "./services/format";
import type { Localizer } from "./services/localize";
import type { State } from "./types";

export type Dialog =
  | { kind: "item"; id: string }
  | { kind: "equivalent"; id: string }
  /** `take`: buy the one chosen this time too. */
  | { kind: "substitute"; id: string; take: boolean }
  | { kind: "slot" };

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
   * Says what went wrong if it did, and answers whether it worked.
   */
  run(key: string, action: () => Promise<unknown>): Promise<boolean>;
  notify(message: string): void;
  open(dialog: Dialog): void;
  close(): void;
}
