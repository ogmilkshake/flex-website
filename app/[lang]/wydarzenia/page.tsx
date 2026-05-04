import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { getDictionary, hasLocale } from "../dictionaries";
import { buildAlternates } from "../route-map";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/wydarzenia">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.metadata.eventsTitle,
    alternates: buildAlternates(lang, { kind: "route", key: "events" }),
  };
}

export default async function Wydarzenia({
  params,
}: PageProps<"/[lang]/wydarzenia">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.events;

  return (
    <section>
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-12 md:pt-32 md:pb-16">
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
          {t.items.map((event, i) => (
            <Reveal key={event.title} delay={i * 0.08}>
              <a
                href={event.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group h-full bg-white border border-black/10 rounded-3xl p-8 flex flex-col hover:border-black/30 transition-colors"
              >
                <div className="text-xs uppercase tracking-[0.18em] text-[#9a9a9a] mb-6">
                  {event.tag}
                </div>
                <h2 className="text-2xl md:text-3xl font-bold leading-tight">
                  {event.title}
                </h2>
                <p className="mt-2 text-[15px] font-medium text-[#4b4b4b]">
                  {event.subtitle}
                </p>
                <p className="mt-6 text-[#4b4b4b] leading-relaxed flex-1">
                  {event.description}
                </p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">
                  {t.ctaLearnMore}
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="transition-transform group-hover:translate-x-1">
                    <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
