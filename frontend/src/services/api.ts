import type {
  Aisle,
  Choice,
  FillResult,
  Hiding,
  HomeAssistant,
  NewProducts,
  Product,
  ProductSheet,
  State,
} from "../types";

/** Typed client for the integration's WebSocket commands. */
export class PicnicApi {
  public constructor(private readonly hass: () => HomeAssistant) {}

  /**
   * Hear the whole state now, then after every change; `null` once the account is
   * unloaded. Whoever subscribes does it again after a lost connection: Home
   * Assistant can be back before the integration is.
   */
  public subscribe(callback: (state: State | null) => void): Promise<() => Promise<void>> {
    return this.hass().connection.subscribeMessage<State | null>(
      callback,
      { type: "picnic_ha/subscribe" },
      { resubscribe: false },
    );
  }

  public refresh = () => this.send<void>("refresh");

  public setVegetarian = (vegetarian: boolean) => this.send<void>("vegetarian", { vegetarian });

  public setHiding = (hiding: Hiding) => this.send<void>("hiding", { ...hiding });

  /** Read from Picnic the first time only. */
  public sections = (aisle_id: string) => this.send<Aisle[]>("sections", { aisle_id });

  public readCart = () => this.send<void>("cart");

  public fillCart = () => this.send<FillResult>("cart/fill");

  public promotions = () => this.send<Product[]>("promotions");

  public newProducts = () => this.send<NewProducts>("new");

  public search = (term: string) => this.send<Product[]>("search", { term });

  /** One request to Picnic, unless the sheet was opened a few minutes ago. */
  public sheet = (product_id: string) => this.send<ProductSheet>("product", { product_id });

  public add = (product_id: string) => this.send<void>("list/add", { product_id });

  public remove = (product_id: string) => this.send<void>("list/remove", { product_id });

  public update = (
    product_id: string,
    changes: { name?: string; quantity?: number; selected?: boolean },
  ) => this.send<void>("list/update", { product_id, ...changes });

  public choose = (product_id: string, equivalent_id: string, choice: Choice) =>
    this.send<void>("equivalent/choose", { product_id, equivalent_id, choice });

  public undo = (product_id: string) => this.send<void>("equivalent/undo", { product_id });

  /** The closest products of its family. */
  public candidates = (product_id: string) =>
    this.send<Product[]>("substitute/candidates", { product_id });

  public addSubstitute = (product_id: string, other_id: string) =>
    this.send<void>("substitute/add", { product_id, other_id });

  public removeSubstitute = (product_id: string, other_id: string) =>
    this.send<void>("substitute/remove", { product_id, other_id });

  public takeSubstitute = (product_id: string, other_id: string) =>
    this.send<void>("substitute/take", { product_id, other_id });

  public addVariant = (product_id: string, other_id: string) =>
    this.send<void>("variant/add", { product_id, other_id });

  public removeVariant = (product_id: string, other_id: string) =>
    this.send<void>("variant/remove", { product_id, other_id });

  /** Bought instead of the product from now on; the product becomes a variant. */
  public chooseVariant = (product_id: string, other_id: string) =>
    this.send<void>("variant/choose", { product_id, other_id });

  public changeCart = (product_id: string, change: number) =>
    this.send<void>("cart/change", { product_id, change });

  public chooseSlot = (slot_id: string) => this.send<void>("slot", { slot_id });

  private send<T>(command: string, fields: Record<string, unknown> = {}): Promise<T> {
    return this.hass().connection.sendMessagePromise<T>({
      type: `picnic_ha/${command}`,
      ...fields,
    });
  }
}
