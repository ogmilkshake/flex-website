import { NextResponse, type NextRequest } from "next/server";
import { locales, defaultLocale } from "./app/[lang]/i18n-config";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasLocale) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    "/((?!_next|api|favicon.ico|logo|screens|robots.txt|sitemap.xml|opengraph-image|twitter-image|icon|apple-icon|manifest|.*\\..*).*)",
  ],
};
