import { en } from "./en";
import { zh } from "./zh";
import type { MessageKey, Messages } from "./en";

export { en, zh };
export type { MessageKey, Messages };

/** Locales the site ships. */
export type Locale = "en" | "zh";

/** All dictionaries, keyed by locale. */
export const dictionaries: Record<Locale, Messages> = { en, zh };

/** The locale rendered into the HTML at build time. */
export const defaultLocale: Locale = "en";

/** The html lang attribute value for a locale. */
export function htmlLang(locale: Locale): string {
  return locale === "zh" ? "zh-CN" : "en";
}

/** Narrow an arbitrary string to a supported locale. */
export function isLocale(value: string | null | undefined): value is Locale {
  return value === "en" || value === "zh";
}
