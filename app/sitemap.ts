import type { MetadataRoute } from "next";
import { locales, defaultLocale } from "./[lang]/i18n-config";

const SITE = "https://flexwelder.com";

const ROUTES = [
  "",
  "/o-nas",
  "/o-aplikacji",
  "/pobierz-app",
  "/faq",
  "/wydarzenia",
  "/dane-firmy",
  "/dokumenty",
  "/dokumenty/polityka-prywatnosci",
  "/dokumenty/regulamin-serwisu",
  "/dokumenty/regulamin-aws-cwi",
  "/dokumenty/regulamin-uslug-szkoleniowych",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return ROUTES.map((route) => {
    const languages = Object.fromEntries(
      locales.map((l) => [l, `${SITE}/${l}${route}`]),
    );
    languages["x-default"] = `${SITE}/${defaultLocale}${route}`;

    return {
      url: `${SITE}/${defaultLocale}${route}`,
      lastModified: now,
      changeFrequency: route === "" ? "weekly" : "monthly",
      priority: route === "" ? 1 : route.startsWith("/dokumenty/") ? 0.3 : 0.7,
      alternates: { languages },
    };
  });
}
