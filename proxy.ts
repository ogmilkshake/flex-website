import { NextResponse, type NextRequest } from "next/server";
import { locales, defaultLocale } from "./app/[lang]/i18n-config";

const LOCALE_SET = new Set<string>(locales);

function detectLocale(request: NextRequest): string {
  const header = request.headers.get("accept-language") ?? "";
  const candidates = header
    .split(",")
    .map((part) => part.trim().split(";")[0].toLowerCase());

  for (const cand of candidates) {
    if (!cand) continue;
    if (LOCALE_SET.has(cand)) return cand;
    const base = cand.split("-")[0];
    if (LOCALE_SET.has(base)) return base;
  }
  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasLocale) return;

  const locale = detectLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico|logo|screens|.*\\..*).*)"],
};
