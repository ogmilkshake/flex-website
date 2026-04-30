import { notFound } from "next/navigation";
import type { Metadata } from "next";
import FaqAccordion from "@/components/FaqAccordion";
import Reveal from "@/components/Reveal";
import { getDictionary, hasLocale } from "../dictionaries";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/faq">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: dict.metadata.faqTitle };
}

export default async function Faq({ params }: PageProps<"/[lang]/faq">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.faq;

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

        <div className="mt-16">
          <FaqAccordion groups={t.groups} />
        </div>
      </div>
    </section>
  );
}
