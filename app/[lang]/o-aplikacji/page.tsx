import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import BlueprintCard from "@/components/BlueprintCard";
import { getDictionary, hasLocale } from "../dictionaries";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/o-aplikacji">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: dict.metadata.aboutTitle };
}

const portfolioImages = ["portfolio-1", "portfolio-2", "portfolio-3", "portfolio-4"];
const certImages = ["cert-1", "cert-2", "cert-3", "cert-4"];
const stepImages = ["/screens/step-1.png", "/screens/step-2.png", "/screens/step-3.jpeg"];

export default async function OAplikacji({
  params,
}: PageProps<"/[lang]/o-aplikacji">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.about;
  const c = dict.common;

  return (
    <>
      {/* HERO */}
      <section>
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-20 md:pt-32 md:pb-28">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.2em] text-[#4b4b4b] mb-6">
              {t.kicker}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="text-[40px] md:text-[64px] leading-[0.95] font-bold tracking-tight max-w-5xl">
              {t.h1Line1}<br />
              {t.h1Line2}<br />
              {t.h1Line3}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-2xl text-lg md:text-xl text-[#4b4b4b] leading-relaxed">
              {t.intro}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <Link
              href={`/${lang}/pobierz-app`}
              className="mt-10 inline-flex items-center justify-center h-14 px-8 rounded-full bg-black text-white font-semibold hover:bg-black/85 transition-colors"
            >
              {c.downloadCta}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section className="bg-[#f7f7f7]">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight max-w-3xl">
              {t.techHeading}
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-6 text-lg text-[#4b4b4b] max-w-3xl">
              {t.techIntro}
            </p>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {t.features.map((f, i) => (
              <BlueprintCard
                key={f.n}
                n={f.n}
                title={f.title}
                body={f.body}
                delay={(i % 3) * 0.15}
              />
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-black text-white">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="grid gap-12 md:grid-cols-4">
            {t.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06}>
                <div>
                  <div className="text-5xl md:text-6xl font-bold tracking-tight">
                    {s.value}
                  </div>
                  <div className="mt-3 text-white/60 text-base md:text-lg">
                    {s.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section>
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              {t.portfolioHeading}
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-6 text-lg text-[#4b4b4b] max-w-3xl leading-relaxed">
              {t.portfolioIntro}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 max-w-3xl">
              {portfolioImages.map((src, i) => (
                <div
                  key={src}
                  className="relative aspect-[9/19] rounded-2xl overflow-hidden bg-[#efefef] shadow-subtle"
                  style={{ transform: `translateY(${i % 2 === 1 ? "1rem" : "0"})` }}
                >
                  <Image
                    src={`/screens/${src}.png`}
                    alt={`${t.portfolioImageAlt} ${i + 1}`}
                    fill
                    sizes="(max-width: 768px) 40vw, 160px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CERTIFICATES */}
      <section className="bg-[#f7f7f7]">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              {t.certsHeading}
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-6 text-lg text-[#4b4b4b] max-w-3xl leading-relaxed">
              {t.certsIntro}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 max-w-3xl">
              {certImages.map((src, i) => (
                <div
                  key={src}
                  className="relative aspect-[9/19] rounded-2xl overflow-hidden bg-white shadow-subtle"
                  style={{ transform: `translateY(${i % 2 === 1 ? "1rem" : "0"})` }}
                >
                  <Image
                    src={`/screens/${src}.png`}
                    alt={`${t.certImageAlt} ${i + 1}`}
                    fill
                    sizes="(max-width: 768px) 40vw, 160px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3 STEPS */}
      <section>
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight max-w-3xl">
              {t.stepsHeading}
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-6 text-lg text-[#4b4b4b] max-w-3xl leading-relaxed">
              {t.stepsIntro}
            </p>
          </Reveal>

          <ol className="mt-16 grid gap-6 md:grid-cols-3">
            {t.steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <li className="bg-[#f7f7f7] rounded-3xl p-6 h-full flex flex-col">
                  <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center font-bold">
                    {s.n}
                  </div>
                  <p className="mt-6 text-lg font-semibold leading-snug">
                    {s.title}
                  </p>
                  <div className="mt-6 relative aspect-[9/19] rounded-2xl overflow-hidden bg-white shadow-subtle">
                    <Image
                      src={stepImages[i]}
                      alt={`${t.stepImageAlt} ${s.n}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
