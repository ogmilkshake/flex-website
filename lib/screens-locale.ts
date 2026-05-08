import type { Locale } from "@/app/[lang]/i18n-config";

export const SCREEN_GROUPS = ["pl", "en"] as const;
export type ScreenGroup = (typeof SCREEN_GROUPS)[number];

const LOCALE_TO_GROUP: Partial<Record<Locale, ScreenGroup>> = {
  pl: "pl",
};

const GROUP_EXT_OVERRIDES: Record<ScreenGroup, Record<string, string>> = {
  pl: {},
  en: {
    "portfolio-1": ".jpeg",
    "portfolio-2": ".jpeg",
    "portfolio-3": ".jpeg",
    "portfolio-4": ".jpeg",
    "cert-1": ".jpeg",
    "cert-2": ".jpeg",
    "cert-3": ".jpeg",
    "cert-4": ".jpeg",
  },
};

export function screensGroup(locale: Locale): ScreenGroup {
  return LOCALE_TO_GROUP[locale] ?? "en";
}

export function screenSrc(locale: Locale, file: string): string {
  const group = screensGroup(locale);
  const match = file.match(/^(.+?)(\.[^.]+)$/);
  if (match) {
    const [, base] = match;
    const override = GROUP_EXT_OVERRIDES[group][base];
    if (override) return `/screens/${group}/${base}${override}`;
  }
  return `/screens/${group}/${file}`;
}
