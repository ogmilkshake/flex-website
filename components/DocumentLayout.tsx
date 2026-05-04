import Link from "next/link";
import Reveal from "@/components/Reveal";
import type { Locale } from "@/app/[lang]/i18n-config";
import { localizedHref } from "@/app/[lang]/route-map";

type Props = {
  lang: Locale;
  kicker: string;
  title: string;
  backLabel: string;
  notice?: string;
  children: React.ReactNode;
};

export default function DocumentLayout({ lang, kicker, title, backLabel, notice, children }: Props) {
  return (
    <section>
      <div className="mx-auto max-w-3xl px-6 pt-20 pb-24 md:pt-28 md:pb-32">
        <Reveal>
          <Link
            href={localizedHref(lang, "documents")}
            className="inline-flex items-center gap-2 text-sm text-[#4b4b4b] hover:text-black mb-10"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="rtl:rotate-180">
              <path d="M13 7H1M6 12 1 7l5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {backLabel}
          </Link>
          <p className="text-xs uppercase tracking-[0.2em] text-[#4b4b4b] mb-6">{kicker}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="text-[34px] md:text-[56px] leading-[1.05] font-bold tracking-tight">
            {title}
          </h1>
        </Reveal>
        {notice && (
          <Reveal delay={0.08}>
            <p className="mt-8 inline-block bg-[#f7f7f7] border border-black/10 rounded-2xl px-5 py-3 text-sm text-[#4b4b4b] leading-relaxed">
              {notice}
            </p>
          </Reveal>
        )}
        <div className="mt-12 prose-doc text-[15px] leading-relaxed text-[#1a1a1a]">
          {children}
        </div>
      </div>
    </section>
  );
}
