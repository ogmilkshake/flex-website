import type { MetadataRoute } from "next";
import { locales, defaultLocale } from "./[lang]/i18n-config";
import {
  localizedHref,
  localizedDocHref,
  type DocKey,
  type RouteKey,
} from "./[lang]/route-map";

const SITE = "https://flexwelder.com";

type Entry =
  | { kind: "home" }
  | { kind: "route"; key: RouteKey }
  | { kind: "doc"; key: DocKey };

const ENTRIES: Entry[] = [
  { kind: "home" },
  { kind: "route", key: "aboutUs" },
  { kind: "route", key: "aboutApp" },
  { kind: "route", key: "download" },
  { kind: "route", key: "faq" },
  { kind: "route", key: "events" },
  { kind: "route", key: "companyData" },
  { kind: "route", key: "documents" },
  { kind: "doc", key: "privacy" },
  { kind: "doc", key: "terms" },
  { kind: "doc", key: "cwi" },
  { kind: "doc", key: "training" },
];

function urlFor(lang: (typeof locales)[number], entry: Entry): string {
  if (entry.kind === "home") return `${SITE}/${lang}`;
  if (entry.kind === "route") return `${SITE}${localizedHref(lang, entry.key)}`;
  return `${SITE}${localizedDocHref(lang, entry.key)}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return ENTRIES.map((entry) => {
    const languages = Object.fromEntries(
      locales.map((l) => [l, urlFor(l, entry)]),
    );
    languages["x-default"] = urlFor(defaultLocale, entry);

    return {
      url: urlFor(defaultLocale, entry),
      lastModified: now,
      changeFrequency: entry.kind === "home" ? "weekly" : "monthly",
      priority: entry.kind === "home" ? 1 : entry.kind === "doc" ? 0.3 : 0.7,
      alternates: { languages },
    };
  });
}
