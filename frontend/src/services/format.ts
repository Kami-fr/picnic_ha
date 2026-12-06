import type { Product, Slot } from "../types";

/** Numbers, prices and dates, in the language and the time zone of the house. */
export class Formatter {
  private readonly euros: Intl.NumberFormat;

  public constructor(
    public readonly language: string,
    public readonly timeZone: string,
  ) {
    this.euros = new Intl.NumberFormat(language, { style: "currency", currency: "EUR" });
  }

  public money(cents: number | null): string {
    return cents === null ? "" : this.euros.format(cents / 100);
  }

  /** "50 €": a threshold, not a price. */
  public round(cents: number): string {
    return new Intl.NumberFormat(this.language, {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
    }).format(cents / 100);
  }

  /** "17,16 €/kg" */
  public unitPrice(product: Product): string {
    return product.unit_price === null || product.unit === null
      ? ""
      : `${this.euros.format(product.unit_price)}/${product.unit}`;
  }

  /** "+0,94 €/kg": how much dearer per unit. */
  public unitDifference(euros: number, unit: string): string {
    return `+${this.euros.format(euros)}/${unit}`;
  }

  /** "−0,87 €", with a real minus sign. */
  public less(cents: number): string {
    return `−${this.money(Math.abs(cents))}`;
  }

  public percentLess(percent: number): string {
    return `−${new Intl.NumberFormat(this.language, { style: "percent" }).format(percent / 100)}`;
  }

  /**
   * What to write about a promotion: how much lower the price is when Picnic
   * says what it was, its own words otherwise ("2+1 offert").
   */
  public promotion(product: Product): string | null {
    if (product.price !== null && product.old_price !== null && product.old_price > product.price) {
      return this.percentLess(Math.round((1 - product.price / product.old_price) * 100));
    }

    return product.promotion;
  }

  /** "mar. 8 déc." */
  public day(iso: string): string {
    return this.date(iso, { weekday: "short", day: "numeric", month: "short" });
  }

  public weekday(iso: string, length: "short" | "long" = "short"): string {
    return this.date(iso, { weekday: length });
  }

  public dayNumber(iso: string): string {
    // Not through `day: "numeric"` in every language: German writes "8.".
    return this.date(iso, { day: "numeric" }).replace(/\D/g, "");
  }

  public time(iso: string): string {
    return this.date(iso, { hour: "numeric", minute: "2-digit" });
  }

  /** "lundi 23:00" */
  public weekdayAndTime(iso: string): string {
    return `${this.weekday(iso, "long")} ${this.time(iso)}`;
  }

  /** "8 déc. 07:12" */
  public dayAndTime(iso: string): string {
    return `${this.date(iso, { day: "numeric", month: "short" })} ${this.time(iso)}`;
  }

  public window(slot: Pick<Slot, "start" | "end">): string {
    return `${this.time(slot.start)} – ${this.time(slot.end)}`;
  }

  /** "1 h 50" */
  public duration(slot: Slot): string {
    const minutes = Math.round((Date.parse(slot.end) - Date.parse(slot.start)) / 60000);
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;

    if (hours === 0) {
      return `${rest} min`;
    }

    return rest === 0 ? `${hours} h` : `${hours} h ${String(rest).padStart(2, "0")}`;
  }

  /** "20 nov." */
  public shortDate(iso: string): string {
    return this.date(iso, { day: "numeric", month: "short" });
  }

  /** How many days, at home, from a moment to now: 0 on the same day. */
  public daysSince(iso: string, now: number = Date.now()): number {
    const day = (key: string) => Date.parse(`${key}T00:00:00Z`);

    return Math.round(
      (day(this.dayKey(new Date(now).toISOString())) - day(this.dayKey(iso))) / 86400000,
    );
  }

  /** The calendar day a moment falls on at home, to group by. */
  public dayKey(iso: string): string {
    return new Intl.DateTimeFormat("en-CA", { timeZone: this.timeZone }).format(new Date(iso));
  }

  private date(iso: string, options: Intl.DateTimeFormatOptions): string {
    return new Intl.DateTimeFormat(this.language, { timeZone: this.timeZone, ...options }).format(
      new Date(iso),
    );
  }
}
