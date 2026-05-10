import Link from "next/link";
import { notFound } from "next/navigation";
import AppStoreButtons from "@/components/AppStoreButtons";
import Reveal from "@/components/Reveal";
import BlueprintCard from "@/components/BlueprintCard";
import HeroPhone from "@/components/HeroPhone";
import AwsCwiBanner from "@/components/AwsCwiBanner";
import { getDictionary, hasLocale } from "./dictionaries";
import { localizedHref } from "./route-map";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.home;
  const c = dict.common;

  return (
    <>
      {/* AWS CWI MARQUEE — above hero, visible on load */}
      <AwsCwiBanner
        lang={lang}
        segments={dict.cwiBanner.segments}
        cta={dict.cwiBanner.cta}
      />

      {/* HERO */}
      <section className="relative">
        <div className="mx-auto max-w-7xl px-6 pt-8 pb-20 md:pt-14 md:pb-32 grid gap-12 lg:grid-cols-[1.8fr_1fr] items-center">
          <div>
            <Reveal>
              <p className="editorial-eyebrow text-base md:text-lg text-[#4b4b4b] mb-8">
                <span className="editorial-section-num text-black mr-3">— 01</span>
                {t.kicker}
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="font-display text-[44px] md:text-[76px] lg:text-[92px] leading-[0.92] font-medium tracking-[-0.025em]">
                {t.h1Line2}<br />
                <span className="font-display-italic font-light">{t.h1Line3}</span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="editorial-dropcap mt-10 max-w-2xl text-lg md:text-xl text-[#2a2a2a] leading-[1.65]">
                {t.intro}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Link
                  href={localizedHref(lang, "download")}
                  className="inline-flex items-center justify-center h-14 px-8 rounded-full bg-black text-white text-base font-semibold hover:bg-black/85 transition-colors"
                >
                  {c.downloadCta}
                </Link>
                <Link
                  href={localizedHref(lang, "aboutApp")}
                  className="inline-flex items-center justify-center h-14 px-8 rounded-full border border-black/15 text-base font-semibold hover:bg-[#f3f3f3] transition-colors"
                >
                  {c.learnMore}
                </Link>
              </div>
            </Reveal>
          </div>
          <div className="hidden lg:block">
            <HeroPhone alt={t.kicker} lang={lang} />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-[#f7f7f7] border-t border-black/10">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <Reveal>
            <p className="editorial-section-num text-2xl text-black/60 mb-6">— 02</p>
          </Reveal>
          <Reveal>
            <h2 className="font-display text-4xl md:text-6xl font-medium tracking-[-0.02em] max-w-3xl leading-[0.95]">
              {t.featuresHeading}
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-8 text-lg text-[#2a2a2a] max-w-2xl leading-[1.7]">
              {t.featuresIntro}
            </p>
          </Reveal>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {t.features.map((f, i) => (
              <BlueprintCard
                key={f.n}
                n={f.n}
                title={f.title}
                body={f.body}
                delay={i * 0.18}
              />
            ))}
          </div>
        </div>
      </section>

      {/* AI / VALUE */}
      <section className="border-t border-black/10">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 grid gap-16 md:grid-cols-2 items-start">
          <div>
            <Reveal>
              <p className="editorial-section-num text-2xl text-black/60 mb-6">— 03</p>
            </Reveal>
            <Reveal>
              <h2 className="font-display text-4xl md:text-6xl font-medium tracking-[-0.02em] leading-[0.95]">
                {t.valueHeading1}<br />
                <span className="font-display-italic font-light">{t.valueHeading2}</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="space-y-6 text-lg text-[#2a2a2a] leading-[1.7]">
              <p>{t.valueP1}</p>
              <p>{t.valueP2}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-black text-white">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <Reveal>
            <p className="editorial-eyebrow text-base md:text-lg text-white/70 mb-6">
              <span className="editorial-section-num text-white mr-3">— 04</span>
              {t.testimonialsKicker}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-4xl md:text-6xl font-medium tracking-[-0.02em] max-w-3xl leading-[0.95]">
              {t.testimonialsHeading}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 text-lg text-white/70 max-w-2xl leading-[1.7]">
              {t.testimonialsIntro}
            </p>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {t.testimonials.map((tm, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <figure className="h-full bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col">
                  <div className="text-yellow-400 text-lg" aria-label={c.rating}>
                    ★★★★★
                  </div>
                  <blockquote className="mt-6 text-lg leading-relaxed flex-1">
                    “{tm.text}”
                  </blockquote>
                  <figcaption className="mt-8">
                    <div className="font-semibold">{tm.author}</div>
                    <div className="text-sm text-white/60">{tm.role}</div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / DOWNLOAD */}
      <section className="border-t border-black/10">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 text-center">
          <Reveal>
            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-0.025em] max-w-4xl mx-auto leading-[0.92]">
              {t.ctaHeading}
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-8 text-lg md:text-xl text-[#2a2a2a] max-w-2xl mx-auto leading-[1.65]">
              {t.ctaSub}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 flex justify-center">
              <AppStoreButtons dict={c} />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
