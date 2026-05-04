import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import CentralEuropeMap from "@/components/CentralEuropeMap";
import { getDictionary, hasLocale } from "../dictionaries";
import { buildAlternates } from "../route-map";
import type { Locale } from "../i18n-config";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/dane-firmy">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.metadata.companyDataTitle,
    alternates: buildAlternates(lang, { kind: "route", key: "companyData" }),
  };
}

const addressLabels: Partial<Record<Locale, string>> = {
  pl: "Adres",
  en: "Address",
  de: "Adresse",
  fr: "Adresse",
  es: "Dirección",
  it: "Indirizzo",
  pt: "Endereço",
  nl: "Adres",
  sv: "Adress",
  cs: "Adresa",
  hu: "Cím",
  uk: "Адреса",
  ru: "Адрес",
  tr: "Adres",
  ar: "العنوان",
  zh: "地址",
  hi: "पता",
  ne: "ठेगाना",
  fil: "Address",
  sl: "Naslov",
};

export default async function DaneFirmy({ params }: PageProps<"/[lang]/dane-firmy">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const addressLabel = addressLabels[lang] ?? "Address";

  const rows: { label: string; value: React.ReactNode }[] = [
    {
      label: addressLabel,
      value: (
        <>
          ul. Bojkowska 35A
          <br />
          44-100 Gliwice, Polska
        </>
      ),
    },
    { label: "NIP", value: "PL9662195817" },
    { label: "KRS", value: "0001120028" },
    {
      label: "E-mail",
      value: (
        <a
          href="mailto:office@flexwelder.com"
          className="underline underline-offset-2 hover:text-black/70"
        >
          office@flexwelder.com
        </a>
      ),
    },
    {
      label: "www",
      value: (
        <a
          href="https://www.flexwelder.com"
          className="underline underline-offset-2 hover:text-black/70"
        >
          www.flexwelder.com
        </a>
      ),
    },
  ];

  return (
    <section>
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-24 md:pt-28 md:pb-32">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-[#4b4b4b] mb-6">
            {dict.footer.companyTitle}
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="text-[40px] md:text-[64px] leading-[0.95] font-bold tracking-tight">
            {dict.footer.companyData}
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-10 md:mt-12 grid gap-6 md:grid-cols-2 items-stretch">
            <div className="bg-[#f7f7f7] border border-black/10 rounded-3xl p-6 md:p-8">
              <h2 className="text-xl md:text-2xl font-bold tracking-tight">
                FlexWelder HUB Sp. z o.o.
              </h2>
              <ul className="mt-6 md:mt-8 divide-y divide-black/10">
                {rows.map((r) => (
                  <li
                    key={r.label}
                    className="py-3 md:py-4 grid grid-cols-[80px_1fr] sm:grid-cols-[110px_1fr] gap-4 items-baseline text-[15px]"
                  >
                    <span className="text-sm text-[#4b4b4b]">{r.label}</span>
                    <span className="break-words">{r.value}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-[#f7f7f7] border border-black/10 rounded-3xl p-6 md:p-8 flex items-center justify-center">
              <CentralEuropeMap className="w-full" lang={lang} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
