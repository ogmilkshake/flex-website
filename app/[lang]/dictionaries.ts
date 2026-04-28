import "server-only";
import type plDict from "./dictionaries/pl.json";
import type { Locale } from "./i18n-config";
import { locales } from "./i18n-config";

export type Dictionary = typeof plDict;

const dictionaries = {
  pl: () => import("./dictionaries/pl.json").then((m) => m.default),
  en: () => import("./dictionaries/en.json").then((m) => m.default),
  de: () => import("./dictionaries/de.json").then((m) => m.default),
  fr: () => import("./dictionaries/fr.json").then((m) => m.default),
  es: () => import("./dictionaries/es.json").then((m) => m.default),
  it: () => import("./dictionaries/it.json").then((m) => m.default),
  pt: () => import("./dictionaries/pt.json").then((m) => m.default),
  nl: () => import("./dictionaries/nl.json").then((m) => m.default),
  sv: () => import("./dictionaries/sv.json").then((m) => m.default),
  cs: () => import("./dictionaries/cs.json").then((m) => m.default),
  hu: () => import("./dictionaries/hu.json").then((m) => m.default),
  uk: () => import("./dictionaries/uk.json").then((m) => m.default),
  ru: () => import("./dictionaries/ru.json").then((m) => m.default),
  tr: () => import("./dictionaries/tr.json").then((m) => m.default),
  ar: () => import("./dictionaries/ar.json").then((m) => m.default),
  zh: () => import("./dictionaries/zh.json").then((m) => m.default),
  hi: () => import("./dictionaries/hi.json").then((m) => m.default),
  ne: () => import("./dictionaries/ne.json").then((m) => m.default),
  fil: () => import("./dictionaries/fil.json").then((m) => m.default),
  sl: () => import("./dictionaries/sl.json").then((m) => m.default),
} satisfies Record<Locale, () => Promise<Dictionary>>;

export const hasLocale = (lang: string): lang is Locale =>
  (locales as readonly string[]).includes(lang);

export const getDictionary = async (lang: Locale): Promise<Dictionary> =>
  dictionaries[lang]() as Promise<Dictionary>;
