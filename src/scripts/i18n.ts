import { dictionaries, htmlLang, isLocale, type Locale } from "../i18n";

const STORAGE_KEY = "lang";

type Dictionary = (typeof dictionaries)[Locale];

function lookup(dictionary: Dictionary, key: string | undefined): string | undefined {
  if (!key) return undefined;
  return (dictionary as Record<string, string | undefined>)[key];
}

/**
 * Apply a locale to every translated node in the document.
 *
 * Markup opts in through data attributes:
 *   data-i18n            -> textContent
 *   data-i18n-html       -> innerHTML (for copy that carries markup)
 *   data-i18n-attr-title -> the data-title attribute (card thumbnails)
 *   data-i18n-title      -> the title attribute
 *   data-i18n-attr-alt   -> the alt attribute
 */
function applyLang(locale: Locale): void {
  const dictionary = dictionaries[locale];

  document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
    const value = lookup(dictionary, el.dataset.i18n);
    if (value != null) el.textContent = value;
  });

  document.querySelectorAll<HTMLElement>("[data-i18n-html]").forEach((el) => {
    const value = lookup(dictionary, el.dataset.i18nHtml);
    if (value != null) el.innerHTML = value;
  });

  document.querySelectorAll<HTMLElement>("[data-i18n-attr-title]").forEach((el) => {
    const value = lookup(dictionary, el.dataset.i18nAttrTitle);
    if (value != null) el.setAttribute("data-title", value);
  });

  document.querySelectorAll<HTMLElement>("[data-i18n-title]").forEach((el) => {
    const value = lookup(dictionary, el.dataset.i18nTitle);
    if (value != null) el.setAttribute("title", value);
  });

  document.querySelectorAll<HTMLElement>("[data-i18n-attr-alt]").forEach((el) => {
    const value = lookup(dictionary, el.dataset.i18nAttrAlt);
    if (value != null) el.setAttribute("alt", value);
  });

  document.documentElement.lang = htmlLang(locale);

  const toggle = document.getElementById("langToggle");
  if (toggle) toggle.textContent = locale === "zh" ? "EN" : "中文";

  try {
    localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    /* private mode — the choice simply does not persist */
  }
}

function initialLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLocale(saved)) return saved;
  } catch {
    /* storage unavailable — fall back to the browser language */
  }
  return navigator.language?.toLowerCase().startsWith("zh") ? "zh" : "en";
}

applyLang(initialLocale());

document.getElementById("langToggle")?.addEventListener("click", () => {
  applyLang(document.documentElement.lang === "zh-CN" ? "en" : "zh");
});
