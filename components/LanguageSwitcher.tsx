"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { locales, localeLabels, type Locale } from "@/app/[lang]/i18n-config";
import {
  routes,
  docs,
  internalRoutes,
  internalDocs,
  type RouteKey,
  type DocKey,
} from "@/app/[lang]/route-map";

function findRouteKey(lang: Locale, slug: string): RouteKey | undefined {
  for (const k of Object.keys(routes[lang]) as RouteKey[]) {
    if (routes[lang][k] === slug) return k;
  }
  for (const k of Object.keys(internalRoutes) as RouteKey[]) {
    if (internalRoutes[k] === slug) return k;
  }
  return undefined;
}

function findDocKey(lang: Locale, slug: string): DocKey | undefined {
  for (const k of Object.keys(docs[lang]) as DocKey[]) {
    if (docs[lang][k] === slug) return k;
  }
  for (const k of Object.keys(internalDocs) as DocKey[]) {
    if (internalDocs[k] === slug) return k;
  }
  return undefined;
}

function translatePath(
  pathname: string,
  fromLang: Locale,
  toLang: Locale,
): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0 || segments[0] !== fromLang) {
    return `/${toLang}`;
  }
  const rest = segments.slice(1);
  if (rest.length === 0) return `/${toLang}`;

  const routeKey = findRouteKey(fromLang, rest[0]);
  if (!routeKey) return `/${toLang}/${rest.join("/")}`;

  const newFirst = routes[toLang][routeKey];

  if (routeKey === "documents" && rest.length > 1) {
    const docKey = findDocKey(fromLang, rest[1]);
    if (docKey) {
      const newSecond = docs[toLang][docKey];
      const tail = rest.slice(2);
      return `/${toLang}/${[newFirst, newSecond, ...tail].join("/")}`;
    }
  }

  return `/${toLang}/${[newFirst, ...rest.slice(1)].join("/")}`;
}

export default function LanguageSwitcher({
  lang,
  ariaLabel,
}: {
  lang: Locale;
  ariaLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  function switchTo(target: Locale) {
    router.push(translatePath(pathname, lang, target));
    setOpen(false);
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="inline-flex items-center gap-1 h-9 px-3 rounded-full border border-black/10 text-sm font-medium hover:bg-[#f3f3f3] transition-colors"
      >
        <span className="uppercase">{lang}</span>
        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden>
          <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute right-0 mt-2 w-56 max-h-80 overflow-y-auto bg-white border border-black/10 rounded-2xl shadow-lg p-1 z-50"
        >
          {locales.map((l) => (
            <li key={l}>
              <button
                type="button"
                role="option"
                aria-selected={l === lang}
                onClick={() => switchTo(l)}
                className={`w-full text-left px-3 py-2 rounded-xl text-sm hover:bg-[#f3f3f3] flex items-center justify-between ${l === lang ? "font-semibold" : ""}`}
              >
                <span>{localeLabels[l]}</span>
                <span className="uppercase text-xs text-[#9a9a9a]">{l}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
