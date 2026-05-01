import type { Locale } from "@/app/[lang]/i18n-config";

export const SCREEN_GROUPS = ["pl", "en"] as const;
export type ScreenGroup = (typeof SCREEN_GROUPS)[number];

const LOCALE_TO_GROUP: Partial<Record<Locale, ScreenGroup>> = {
  pl: "pl",
};

export function screensGroup(locale: Locale): ScreenGroup {
  return LOCALE_TO_GROUP[locale] ?? "en";
}

export function screenSrc(locale: Locale, file: string): string {
  return `/screens/${screensGroup(locale)}/${file}`;
}
