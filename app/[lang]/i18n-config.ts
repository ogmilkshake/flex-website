export const locales = [
  "pl",
  "en",
  "de",
  "fr",
  "es",
  "it",
  "pt",
  "nl",
  "sv",
  "cs",
  "hu",
  "uk",
  "ru",
  "tr",
  "ar",
  "zh",
  "hi",
  "ne",
  "fil",
  "sl",
] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pl";

export const localeLabels: Record<Locale, string> = {
  pl: "Polski",
  en: "English",
  de: "Deutsch",
  fr: "Français",
  es: "Español",
  it: "Italiano",
  pt: "Português",
  nl: "Nederlands",
  sv: "Svenska",
  cs: "Čeština",
  hu: "Magyar",
  uk: "Українська",
  ru: "Русский",
  tr: "Türkçe",
  ar: "العربية",
  zh: "简体中文",
  hi: "हिन्दी",
  ne: "नेपाली",
  fil: "Filipino",
  sl: "Slovenščina",
};

export const rtlLocales: ReadonlySet<Locale> = new Set(["ar"]);
