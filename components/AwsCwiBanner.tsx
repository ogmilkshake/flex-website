"use client";

import Link from "next/link";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import type { Locale } from "@/app/[lang]/i18n-config";

type Props = {
  lang: Locale;
  segments: string[];
  cta: string;
};

function Logo() {
  return (
    <Image
      src="/logo/aws.png"
      alt="AWS"
      width={28}
      height={28}
      className="h-6 w-6 md:h-7 md:w-7 inline-block align-middle bg-white rounded-sm p-0.5"
      aria-hidden
    />
  );
}

export default function AwsCwiBanner({ lang, segments, cta }: Props) {
  const reduce = useReducedMotion();

  // segments[0] = "AWS CWI" (with logo prefix)
  // segments[1..] = facts
  // last item rendered = CTA with arrow
  const items = [...segments, cta];

  if (reduce) {
    return (
      <Link
        href={`/${lang}/wydarzenia`}
        className="block bg-black text-white py-4 group"
        aria-label={`AWS CWI — ${segments.join(" · ")}`}
      >
        <div className="mx-auto max-w-7xl px-6 flex items-center gap-3 text-sm md:text-[15px] tracking-wide uppercase">
          <Logo />
          <span className="font-semibold">{segments[0]}</span>
          <span className="text-white/40">·</span>
          <span className="truncate">{segments[1]}</span>
          <span className="ms-auto inline-flex items-center gap-1 font-semibold group-hover:underline">
            {cta}
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
              <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </Link>
    );
  }

  // Duplicate items for seamless marquee loop
  const loop = [...items, ...items];

  return (
    <Link
      href={`/${lang}/wydarzenia`}
      className="group block bg-black text-white overflow-hidden hover:bg-[#0a0a0a] transition-colors"
      aria-label={`AWS CWI — ${segments.join(" · ")}`}
    >
      <div className="flex whitespace-nowrap items-center py-4 text-sm md:text-[15px] tracking-[0.12em] uppercase will-change-transform animate-marquee group-hover:[animation-play-state:paused]">
        {loop.map((text, i) => {
          const idx = i % items.length;
          const isCta = idx === items.length - 1;
          const isBrand = idx === 0;
          return (
            <span key={i} className="flex items-center">
              {isBrand && (
                <span className="me-3 inline-flex">
                  <Logo />
                </span>
              )}
              <span
                className={
                  isCta
                    ? "inline-flex items-center gap-2 font-semibold"
                    : isBrand
                      ? "font-semibold"
                      : "text-white/85"
                }
              >
                {text}
                {isCta && (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    <path
                      d="M1 7h12M8 2l5 5-5 5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
              <span className="mx-6 text-white/30 select-none" aria-hidden>
                •
              </span>
            </span>
          );
        })}
      </div>
    </Link>
  );
}
