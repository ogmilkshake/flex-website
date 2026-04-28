import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import AppStoreButtons from "@/components/AppStoreButtons";
import Reveal from "@/components/Reveal";
import { getDictionary, hasLocale } from "../dictionaries";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/pobierz-app">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: dict.metadata.downloadTitle };
}

export default async function PobierzApp({
  params,
}: PageProps<"/[lang]/pobierz-app">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.download;
  const c = dict.common;

  return (
    <>
      {/* HERO */}
      <section>
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-20 md:pt-32 md:pb-28">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <Reveal>
                <h1 className="text-[40px] md:text-[64px] leading-[1.0] font-bold tracking-tight">
                  {t.h1}
                </h1>
              </Reveal>
              <Reveal delay={0.05}>
                <p className="mt-8 text-lg md:text-xl text-[#4b4b4b] leading-relaxed">
                  {t.p1}
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-lg text-[#4b4b4b] leading-relaxed">
                  {t.p2}
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-10">
                  <AppStoreButtons dict={c} />
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.2}>
              <div className="relative grid grid-cols-3 gap-3 md:gap-5">
                <div className="relative aspect-[472/1024] rounded-[2rem] overflow-hidden shadow-medium translate-y-6">
                  <Image
                    src="/screens/portfolio-1.png"
                    alt={t.screenAlts.portfolio}
                    fill
                    sizes="(max-width: 768px) 33vw, 200px"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[472/1024] rounded-[2rem] overflow-hidden shadow-medium">
                  <Image
                    src="/screens/cert-1.png"
                    alt={t.screenAlts.cert}
                    fill
                    sizes="(max-width: 768px) 33vw, 200px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="relative aspect-[472/1024] rounded-[2rem] overflow-hidden shadow-medium translate-y-6">
                  <Image
                    src="/screens/step-1.png"
                    alt={t.screenAlts.profile}
                    fill
                    sizes="(max-width: 768px) 33vw, 200px"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-[#f7f7f7]">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight max-w-3xl">
              {t.testimonialsHeading}
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-6 text-lg text-[#4b4b4b] max-w-3xl leading-relaxed">
              {t.testimonialsIntro}
            </p>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {t.testimonials.map((tm, i) => (
              <Reveal key={i} delay={(i % 3) * 0.06}>
                <figure className="h-full bg-white border border-black/5 rounded-3xl p-8 flex flex-col">
                  <div className="text-yellow-500 text-lg" aria-label={c.rating}>
                    ★★★★★
                  </div>
                  <blockquote className="mt-6 text-base md:text-lg leading-relaxed flex-1 text-[#1a1a1a]">
                    “{tm.text}”
                  </blockquote>
                  <figcaption className="mt-8">
                    <div className="font-semibold">{tm.author}</div>
                    <div className="text-sm text-[#4b4b4b]">{tm.role}</div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
