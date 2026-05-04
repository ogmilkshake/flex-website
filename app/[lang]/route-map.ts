import { locales, defaultLocale, type Locale } from "./i18n-config";

export type RouteKey =
  | "aboutApp"
  | "download"
  | "aboutUs"
  | "companyData"
  | "events"
  | "faq"
  | "documents";

export type DocKey = "privacy" | "terms" | "cwi" | "training";

export const internalRoutes: Record<RouteKey, string> = {
  aboutApp: "o-aplikacji",
  download: "pobierz-app",
  aboutUs: "o-nas",
  companyData: "dane-firmy",
  events: "wydarzenia",
  faq: "faq",
  documents: "dokumenty",
};

export const internalDocs: Record<DocKey, string> = {
  privacy: "polityka-prywatnosci",
  terms: "regulamin-serwisu",
  cwi: "regulamin-aws-cwi",
  training: "regulamin-uslug-szkoleniowych",
};

export const routes: Record<Locale, Record<RouteKey, string>> = {
  pl: { ...internalRoutes },
  en: {
    aboutApp: "about-app",
    download: "download-app",
    aboutUs: "about-us",
    companyData: "company-data",
    events: "events",
    faq: "faq",
    documents: "documents",
  },
  de: {
    aboutApp: "ueber-die-app",
    download: "app-herunterladen",
    aboutUs: "ueber-uns",
    companyData: "firmendaten",
    events: "veranstaltungen",
    faq: "faq",
    documents: "dokumente",
  },
  fr: {
    aboutApp: "a-propos-de-l-app",
    download: "telecharger-l-app",
    aboutUs: "a-propos-de-nous",
    companyData: "donnees-de-l-entreprise",
    events: "evenements",
    faq: "faq",
    documents: "documents",
  },
  es: {
    aboutApp: "sobre-la-app",
    download: "descargar-la-app",
    aboutUs: "sobre-nosotros",
    companyData: "datos-de-la-empresa",
    events: "eventos",
    faq: "faq",
    documents: "documentos",
  },
  it: {
    aboutApp: "informazioni-app",
    download: "scarica-app",
    aboutUs: "chi-siamo",
    companyData: "dati-azienda",
    events: "eventi",
    faq: "faq",
    documents: "documenti",
  },
  pt: {
    aboutApp: "sobre-o-app",
    download: "baixar-o-app",
    aboutUs: "sobre-nos",
    companyData: "dados-da-empresa",
    events: "eventos",
    faq: "faq",
    documents: "documentos",
  },
  nl: {
    aboutApp: "over-de-app",
    download: "app-downloaden",
    aboutUs: "over-ons",
    companyData: "bedrijfsgegevens",
    events: "evenementen",
    faq: "faq",
    documents: "documenten",
  },
  sv: {
    aboutApp: "om-appen",
    download: "ladda-ner-appen",
    aboutUs: "om-oss",
    companyData: "foretagsuppgifter",
    events: "evenemang",
    faq: "faq",
    documents: "dokument",
  },
  cs: {
    aboutApp: "o-aplikaci",
    download: "stahnout-aplikaci",
    aboutUs: "o-nas",
    companyData: "udaje-firmy",
    events: "akce",
    faq: "faq",
    documents: "dokumenty",
  },
  hu: {
    aboutApp: "az-alkalmazasrol",
    download: "alkalmazas-letoltese",
    aboutUs: "rolunk",
    companyData: "ceges-adatok",
    events: "esemenyek",
    faq: "gyik",
    documents: "dokumentumok",
  },
  uk: {
    aboutApp: "pro-dodatok",
    download: "zavantazhyty-dodatok",
    aboutUs: "pro-nas",
    companyData: "dani-kompaniyi",
    events: "podiyi",
    faq: "faq",
    documents: "dokumenty",
  },
  ru: {
    aboutApp: "o-prilozhenii",
    download: "skachat-prilozhenie",
    aboutUs: "o-nas",
    companyData: "dannye-kompanii",
    events: "sobytiya",
    faq: "faq",
    documents: "dokumenty",
  },
  tr: {
    aboutApp: "uygulama-hakkinda",
    download: "uygulamayi-indir",
    aboutUs: "hakkimizda",
    companyData: "sirket-bilgileri",
    events: "etkinlikler",
    faq: "sss",
    documents: "belgeler",
  },
  ar: {
    aboutApp: "about-app",
    download: "download-app",
    aboutUs: "about-us",
    companyData: "company-data",
    events: "events",
    faq: "faq",
    documents: "documents",
  },
  zh: {
    aboutApp: "about-app",
    download: "download-app",
    aboutUs: "about-us",
    companyData: "company-data",
    events: "events",
    faq: "faq",
    documents: "documents",
  },
  hi: {
    aboutApp: "about-app",
    download: "download-app",
    aboutUs: "about-us",
    companyData: "company-data",
    events: "events",
    faq: "faq",
    documents: "documents",
  },
  ne: {
    aboutApp: "about-app",
    download: "download-app",
    aboutUs: "about-us",
    companyData: "company-data",
    events: "events",
    faq: "faq",
    documents: "documents",
  },
  fil: {
    aboutApp: "tungkol-sa-app",
    download: "i-download-ang-app",
    aboutUs: "tungkol-sa-amin",
    companyData: "datos-ng-kumpanya",
    events: "mga-kaganapan",
    faq: "faq",
    documents: "mga-dokumento",
  },
  sl: {
    aboutApp: "o-aplikaciji",
    download: "prenesi-aplikacijo",
    aboutUs: "o-nas",
    companyData: "podatki-podjetja",
    events: "dogodki",
    faq: "pogosta-vprasanja",
    documents: "dokumenti",
  },
};

export const docs: Record<Locale, Record<DocKey, string>> = {
  pl: { ...internalDocs },
  en: {
    privacy: "privacy-policy",
    terms: "terms-of-service",
    cwi: "aws-cwi-terms",
    training: "training-services-terms",
  },
  de: {
    privacy: "datenschutzerklaerung",
    terms: "nutzungsbedingungen",
    cwi: "aws-cwi-bedingungen",
    training: "schulungs-bedingungen",
  },
  fr: {
    privacy: "politique-de-confidentialite",
    terms: "conditions-d-utilisation",
    cwi: "conditions-aws-cwi",
    training: "conditions-services-de-formation",
  },
  es: {
    privacy: "politica-de-privacidad",
    terms: "terminos-del-servicio",
    cwi: "terminos-aws-cwi",
    training: "terminos-servicios-de-formacion",
  },
  it: {
    privacy: "informativa-privacy",
    terms: "termini-di-servizio",
    cwi: "termini-aws-cwi",
    training: "termini-servizi-di-formazione",
  },
  pt: {
    privacy: "politica-de-privacidade",
    terms: "termos-de-servico",
    cwi: "termos-aws-cwi",
    training: "termos-servicos-de-formacao",
  },
  nl: {
    privacy: "privacybeleid",
    terms: "gebruiksvoorwaarden",
    cwi: "aws-cwi-voorwaarden",
    training: "opleidingsvoorwaarden",
  },
  sv: {
    privacy: "integritetspolicy",
    terms: "anvandarvillkor",
    cwi: "aws-cwi-villkor",
    training: "utbildningsvillkor",
  },
  cs: {
    privacy: "zasady-ochrany-soukromi",
    terms: "podminky-sluzby",
    cwi: "podminky-aws-cwi",
    training: "podminky-skolicich-sluzeb",
  },
  hu: {
    privacy: "adatvedelmi-iranyelvek",
    terms: "szolgaltatasi-feltetelek",
    cwi: "aws-cwi-feltetelek",
    training: "kepzesi-szolgaltatasok-feltetelei",
  },
  uk: {
    privacy: "polityka-konfidentsiynosti",
    terms: "umovy-korystuvannya",
    cwi: "umovy-aws-cwi",
    training: "umovy-poslug-navchannya",
  },
  ru: {
    privacy: "politika-konfidentsialnosti",
    terms: "usloviya-ispolzovaniya",
    cwi: "usloviya-aws-cwi",
    training: "usloviya-uslug-obucheniya",
  },
  tr: {
    privacy: "gizlilik-politikasi",
    terms: "kullanim-sartlari",
    cwi: "aws-cwi-sartlari",
    training: "egitim-hizmetleri-sartlari",
  },
  ar: {
    privacy: "privacy-policy",
    terms: "terms-of-service",
    cwi: "aws-cwi-terms",
    training: "training-services-terms",
  },
  zh: {
    privacy: "privacy-policy",
    terms: "terms-of-service",
    cwi: "aws-cwi-terms",
    training: "training-services-terms",
  },
  hi: {
    privacy: "privacy-policy",
    terms: "terms-of-service",
    cwi: "aws-cwi-terms",
    training: "training-services-terms",
  },
  ne: {
    privacy: "privacy-policy",
    terms: "terms-of-service",
    cwi: "aws-cwi-terms",
    training: "training-services-terms",
  },
  fil: {
    privacy: "patakaran-sa-privacy",
    terms: "tuntunin-ng-serbisyo",
    cwi: "tuntunin-aws-cwi",
    training: "tuntunin-ng-pagsasanay",
  },
  sl: {
    privacy: "politika-zasebnosti",
    terms: "pogoji-uporabe",
    cwi: "pogoji-aws-cwi",
    training: "pogoji-storitev-usposabljanja",
  },
};

export const polishDocSlugToDocKey: Record<string, DocKey> = {
  "polityka-prywatnosci": "privacy",
  "regulamin-serwisu": "terms",
  "regulamin-aws-cwi": "cwi",
  "regulamin-uslug-szkoleniowych": "training",
};

export function localizedHref(
  lang: Locale,
  key: RouteKey,
  ...rest: string[]
): string {
  const slug = routes[lang][key];
  const tail = rest.filter(Boolean).join("/");
  return tail ? `/${lang}/${slug}/${tail}` : `/${lang}/${slug}`;
}

export function localizedDocHref(lang: Locale, doc: DocKey): string {
  return `/${lang}/${routes[lang].documents}/${docs[lang][doc]}`;
}

export type AlternatesInput =
  | { kind: "home" }
  | { kind: "route"; key: RouteKey }
  | { kind: "doc"; key: DocKey };

function urlForLang(lang: Locale, target: AlternatesInput): string {
  if (target.kind === "home") return `/${lang}`;
  if (target.kind === "route") return localizedHref(lang, target.key);
  return localizedDocHref(lang, target.key);
}

export function buildAlternates(
  lang: Locale,
  target: AlternatesInput,
): { canonical: string; languages: Record<string, string> } {
  const languages = Object.fromEntries(
    locales.map((l) => [l, urlForLang(l, target)]),
  ) as Record<string, string>;
  languages["x-default"] = urlForLang(defaultLocale, target);
  return {
    canonical: urlForLang(lang, target),
    languages,
  };
}

type ResolveResult =
  | { kind: "passthrough" }
  | { kind: "rewrite"; segments: string[] }
  | { kind: "redirect"; segments: string[] };

function findRouteKey(
  lang: Locale,
  slug: string,
): { key: RouteKey; isLocalized: boolean } | undefined {
  for (const k of Object.keys(routes[lang]) as RouteKey[]) {
    if (routes[lang][k] === slug) return { key: k, isLocalized: true };
  }
  for (const k of Object.keys(internalRoutes) as RouteKey[]) {
    if (internalRoutes[k] === slug) return { key: k, isLocalized: false };
  }
  return undefined;
}

function findDocKey(
  lang: Locale,
  slug: string,
): { key: DocKey; isLocalized: boolean } | undefined {
  for (const k of Object.keys(docs[lang]) as DocKey[]) {
    if (docs[lang][k] === slug) return { key: k, isLocalized: true };
  }
  for (const k of Object.keys(internalDocs) as DocKey[]) {
    if (internalDocs[k] === slug) return { key: k, isLocalized: false };
  }
  return undefined;
}

export function resolvePath(lang: Locale, segments: string[]): ResolveResult {
  if (segments.length === 0) return { kind: "passthrough" };

  const [first, ...rest] = segments;
  const route = findRouteKey(lang, first);
  if (!route) return { kind: "passthrough" };

  const localizedRoot = routes[lang][route.key];
  const internalRoot = internalRoutes[route.key];

  if (route.key === "documents" && rest.length > 0) {
    const [docFirst, ...docRest] = rest;
    const doc = findDocKey(lang, docFirst);
    if (!doc) {
      // Unknown doc slug — still canonicalize the documents segment.
      if (route.isLocalized) {
        if (localizedRoot === internalRoot) return { kind: "passthrough" };
        return { kind: "rewrite", segments: [internalRoot, docFirst, ...docRest] };
      }
      return { kind: "redirect", segments: [localizedRoot, docFirst, ...docRest] };
    }

    const localizedDoc = docs[lang][doc.key];
    const internalDoc = internalDocs[doc.key];
    const localized = [localizedRoot, localizedDoc, ...docRest];
    const internal = [internalRoot, internalDoc, ...docRest];

    if (route.isLocalized && doc.isLocalized) {
      if (localized.join("/") === internal.join("/")) return { kind: "passthrough" };
      return { kind: "rewrite", segments: internal };
    }
    return { kind: "redirect", segments: localized };
  }

  if (route.isLocalized) {
    if (localizedRoot === internalRoot) return { kind: "passthrough" };
    return { kind: "rewrite", segments: [internalRoot, ...rest] };
  }
  return { kind: "redirect", segments: [localizedRoot, ...rest] };
}
