import { notFound } from "next/navigation";
import type { Metadata } from "next";
import FaqAccordion from "@/components/FaqAccordion";
import Reveal from "@/components/Reveal";
import { getDictionary, hasLocale } from "../dictionaries";
import { buildAlternates } from "../route-map";
import type { FaqGroup } from "@/components/FaqAccordion";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/faq">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.metadata.faqTitle,
    alternates: buildAlternates(lang, { kind: "route", key: "faq" }),
  };
}

function stripHtml(s: string): string {
  return s.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

function FaqJsonLd({ groups }: { groups: FaqGroup[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: groups.flatMap((g) =>
      g.items.map((it) => ({
        "@type": "Question",
        name: it.q,
        acceptedAnswer: { "@type": "Answer", text: stripHtml(it.a) },
      })),
    ),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default async function Faq({ params }: PageProps<"/[lang]/faq">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.faq;

  return (
    <section>
      <FaqJsonLd groups={t.groups} />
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

        <div className="mt-16">
          <FaqAccordion groups={t.groups} />
        </div>
      </div>
    </section>
  );
}
