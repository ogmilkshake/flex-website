"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import LanguageSwitcher from "./LanguageSwitcher";
import type { Locale } from "@/app/[lang]/i18n-config";
import { localizedHref } from "@/app/[lang]/route-map";

type NavDict = {
  nav: {
    logoAria: string;
    menuAria: string;
    about: string;
    events: string;
    faq: string;
    languageAria: string;
  };
  common: { downloadCta: string };
};

export default function Navbar({ lang, dict }: { lang: Locale; dict: NavDict }) {
  const [open, setOpen] = useState(false);
  const n = dict.nav;
  const navLinks = [
    { href: localizedHref(lang, "aboutApp"), label: n.about },
    { href: localizedHref(lang, "events"), label: n.events },
    { href: localizedHref(lang, "faq"), label: n.faq },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-black/10">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link
          href={`/${lang}`}
          className="flex items-center"
          onClick={() => setOpen(false)}
          aria-label={n.logoAria}
        >
          <Image
            src="/logo/flexwelder.avif"
            alt="FlexWelder"
            width={140}
            height={40}
            priority
            className="h-8 w-auto -ms-2"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-[15px] font-medium hover:text-black/60 transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href={localizedHref(lang, "download")}
            className="inline-flex items-center px-5 h-10 rounded-full bg-black text-white text-[15px] font-medium hover:bg-black/85 transition-colors"
          >
            {dict.common.downloadCta}
          </Link>
          <LanguageSwitcher lang={lang} ariaLabel={n.languageAria} />
        </nav>

        <div className="md:hidden flex items-center gap-2">
          <LanguageSwitcher lang={lang} ariaLabel={n.languageAria} />
          <button
            aria-label={n.menuAria}
            className="w-10 h-10 inline-flex items-center justify-center rounded-full hover:bg-[#f3f3f3]"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block w-5 h-3">
              <span
                className={`absolute left-0 top-0 w-5 h-0.5 bg-black transition-transform ${open ? "translate-y-1.5 rotate-45" : ""}`}
              />
              <span
                className={`absolute left-0 bottom-0 w-5 h-0.5 bg-black transition-transform ${open ? "-translate-y-1 -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-black/10 bg-white">
          <nav className="px-6 py-4 flex flex-col gap-4">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-base font-medium"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href={localizedHref(lang, "download")}
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center px-5 h-11 rounded-full bg-black text-white font-medium"
            >
              {dict.common.downloadCta}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
