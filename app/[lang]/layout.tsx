import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getDictionary, hasLocale } from "./dictionaries";
import { locales, defaultLocale, rtlLocales, type Locale } from "./i18n-config";
import { buildAlternates } from "./route-map";

const SITE_URL = "https://flexwelder.com";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin", "latin-ext"],
  display: "swap",
  axes: ["opsz", "SOFT"],
  style: ["normal", "italic"],
});

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang as Locale);

  return {
    title: {
      default: dict.metadata.siteTitle,
      template: dict.metadata.siteTitleTemplate,
    },
    description: dict.metadata.siteDescription,
    metadataBase: new URL(SITE_URL),
    alternates: buildAlternates(lang, { kind: "home" }),
    openGraph: {
      type: "website",
      siteName: "FlexWelder Passport",
      title: dict.metadata.siteTitle,
      description: dict.metadata.siteDescription,
      url: `${SITE_URL}/${lang}`,
      locale: lang.replace("-", "_"),
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "FlexWelder Passport",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.metadata.siteTitle,
      description: dict.metadata.siteDescription,
      images: ["/opengraph-image"],
    },
    icons: {
      icon: "/favicon.ico",
    },
  };
}

function OrganizationJsonLd({ lang }: { lang: Locale }) {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "FlexWelder Hub Sp. z o.o.",
        alternateName: "FlexWelder",
        url: SITE_URL,
        logo: `${SITE_URL}/logo/flexwelder.avif`,
        sameAs: ["https://heatup.pro", "https://cwi.flexwelder.com"],
      },
      {
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#localbusiness`,
        name: "FlexWelder Hub Sp. z o.o.",
        url: SITE_URL,
        image: `${SITE_URL}/logo/flexwelder.avif`,
        address: {
          "@type": "PostalAddress",
          streetAddress: "ul. Bojkowska 35A",
          postalCode: "44-100",
          addressLocality: "Gliwice",
          addressCountry: "PL",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 50.2945,
          longitude: 18.6714,
        },
        areaServed: ["PL", "DE", "CZ", "SK", "UA", "EU"],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "FlexWelder Passport",
        inLanguage: lang,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default async function LangLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const dir = rtlLocales.has(lang) ? "rtl" : "ltr";

  return (
    <html
      lang={lang}
      dir={dir}
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <OrganizationJsonLd lang={lang} />
        <Navbar lang={lang} dict={dict} />
        <main className="flex-1">{children}</main>
        <Footer lang={lang} dict={dict} />
      </body>
    </html>
  );
}
