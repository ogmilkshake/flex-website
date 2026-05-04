import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { getDictionary, hasLocale } from "../dictionaries";
import {
  buildAlternates,
  localizedDocHref,
  polishDocSlugToDocKey,
} from "../route-map";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/dokumenty">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.metadata.documentsTitle,
    alternates: buildAlternates(lang, { kind: "route", key: "documents" }),
  };
}

export default async function Dokumenty({
  params,
}: PageProps<"/[lang]/dokumenty">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.documents;

  return (
    <section>
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-24 md:pt-32 md:pb-32">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-[#4b4b4b] mb-6">
            {t.kicker}
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="text-[40px] md:text-[64px] leading-[0.95] font-bold tracking-tight">
            {t.h1}
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-8 text-lg text-[#4b4b4b] max-w-2xl leading-relaxed">
            {t.intro}
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {t.items.map((doc, i) => (
            <Reveal key={doc.slug} delay={i * 0.08} className="h-full">
              <Link
                href={localizedDocHref(lang, polishDocSlugToDocKey[doc.slug]!)}
                className="group h-full bg-white border border-black/10 rounded-3xl p-8 flex flex-col hover:border-black/30 transition-colors"
              >
                <h2 className="text-2xl md:text-3xl font-bold leading-tight">
                  {doc.title}
                </h2>
                <p className="mt-3 text-[15px] font-medium text-[#4b4b4b] flex-1">
                  {doc.subtitle}
                </p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">
                  {t.cta}
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="transition-transform group-hover:translate-x-1">
                    <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
