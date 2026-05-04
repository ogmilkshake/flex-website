import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import CentralEuropeMap from "@/components/CentralEuropeMap";
import { getDictionary, hasLocale } from "../dictionaries";
import { buildAlternates } from "../route-map";
import { aboutContent } from "./_content";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/o-nas">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.metadata.aboutCompanyTitle,
    alternates: buildAlternates(lang, { kind: "route", key: "aboutUs" }),
  };
}

export default async function ONas({ params }: PageProps<"/[lang]/o-nas">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = aboutContent[lang] ?? aboutContent.pl!;
  const isFallback = !aboutContent[lang] && lang !== "pl";

  return (
    <>
      {/* HERO */}
      <section>
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-16 md:pt-32 md:pb-20">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.2em] text-[#4b4b4b] mb-6">
              {t.kicker}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="text-[40px] md:text-[64px] leading-[0.95] font-bold tracking-tight max-w-4xl">
              {t.h1}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 text-lg md:text-xl text-[#4b4b4b] max-w-3xl leading-relaxed">
              {t.lead}
            </p>
          </Reveal>
          {isFallback && (
            <Reveal delay={0.12}>
              <p className="mt-6 inline-block bg-[#f7f7f7] border border-black/10 rounded-2xl px-5 py-3 text-sm text-[#4b4b4b]">
                {dict.common.polishVersionNotice}
              </p>
            </Reveal>
          )}
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="bg-[#f7f7f7]">
        <div className="mx-auto max-w-5xl px-6 py-20 md:py-28 grid gap-8 md:grid-cols-[1fr_2fr] items-start">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              {t.whoTitle}
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-lg text-[#2a2a2a] leading-relaxed">{t.whoBody}</p>
          </Reveal>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section>
        <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              {t.whatTitle}
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {t.whatItems.map((it, i) => (
              <Reveal key={it.title} delay={i * 0.08} className="h-full">
                <div className="h-full bg-white border border-black/10 rounded-3xl p-7 flex flex-col">
                  <h3 className="text-xl font-bold leading-tight">{it.title}</h3>
                  <p className="mt-4 text-[15px] text-[#4b4b4b] leading-relaxed flex-1">
                    {it.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FOR WHOM */}
      <section className="bg-black text-white">
        <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              {t.forTitle}
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {t.forItems.map((it, i) => (
              <Reveal key={it.title} delay={i * 0.08} className="h-full">
                <div className="h-full bg-white/5 border border-white/10 rounded-3xl p-7 flex flex-col">
                  <h3 className="text-xl font-bold leading-tight">{it.title}</h3>
                  <p className="mt-4 text-[15px] text-white/70 leading-relaxed flex-1">
                    {it.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section>
        <div className="mx-auto max-w-5xl px-6 py-20 md:py-28 grid gap-8 md:grid-cols-[1fr_2fr] items-start">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              {t.approachTitle}
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-lg text-[#2a2a2a] leading-relaxed">
              {t.approachBody}
            </p>
          </Reveal>
        </div>
      </section>

      {/* DIRECTION */}
      <section className="bg-[#f7f7f7]">
        <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              {t.directionTitle}
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-6 text-lg text-[#2a2a2a]">{t.directionLead}</p>
          </Reveal>
          <ul className="mt-8 grid gap-3 md:grid-cols-3">
            {t.directionItems.map((label, i) => (
              <Reveal key={label} delay={0.1 + i * 0.06} className="h-full">
                <li className="h-full bg-white border border-black/10 rounded-2xl px-5 py-4 text-[15px] font-medium flex items-center">
                  {label}
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.3}>
            <p className="mt-10 text-lg text-[#2a2a2a] leading-relaxed max-w-3xl">
              {t.directionTagline}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ACTIVITIES */}
      <section>
        <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              {t.activitiesTitle}
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-6 text-lg text-[#2a2a2a] max-w-3xl leading-relaxed">
              {t.activitiesLead}
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {t.activitiesItems.map((label, i) => (
              <Reveal key={label} delay={0.1 + i * 0.06} className="h-full">
                <li className="h-full flex items-center gap-4 bg-[#f7f7f7] border border-black/10 rounded-2xl p-5">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-black text-white text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <span className="text-[15px] leading-relaxed">{label}</span>
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.4}>
            <p className="mt-10 text-base text-[#4b4b4b] leading-relaxed max-w-3xl">
              {t.activitiesNote}
            </p>
          </Reveal>
        </div>
      </section>

      {/* MAP — REACH */}
      <section className="bg-[#f7f7f7]">
        <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              {t.mapTitle ?? "Nasz zasięg"}
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-6 text-lg text-[#2a2a2a] max-w-3xl leading-relaxed">
              {t.mapLead ??
                "Nasze Centrum Szkoleniowe w Żorach — z dostępem do kluczowych ośrodków i połączeń lotniczych w Europie Środkowej."}
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <CentralEuropeMap className="mt-12" lang={lang} />
          </Reveal>
        </div>
      </section>

      {/* COLLABORATION */}
      <section className="bg-[#f7f7f7]">
        <div className="mx-auto max-w-5xl px-6 py-20 md:py-28 grid gap-8 md:grid-cols-[1fr_2fr] items-start">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              {t.collabTitle}
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-lg text-[#2a2a2a] leading-relaxed">{t.collabBody}</p>
          </Reveal>
        </div>
      </section>

      {/* SUMMARY */}
      <section>
        <div className="mx-auto max-w-5xl px-6 py-20 md:py-32">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              {t.summaryTitle}
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-8 text-xl md:text-2xl text-[#2a2a2a] leading-relaxed max-w-3xl">
              {t.summaryBody}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
