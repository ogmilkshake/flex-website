import { NextResponse, type NextRequest } from "next/server";
import { locales, defaultLocale, type Locale } from "./app/[lang]/i18n-config";
import { resolvePath } from "./app/[lang]/route-map";

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const segments = url.pathname.split("/").filter(Boolean);
  const first = segments[0];

  if (!first || !(locales as readonly string[]).includes(first)) {
    url.pathname = `/${defaultLocale}${url.pathname === "/" ? "" : url.pathname}`;
    return NextResponse.redirect(url, 308);
  }

  const lang = first as Locale;
  const result = resolvePath(lang, segments.slice(1));

  if (result.kind === "redirect") {
    url.pathname = `/${lang}/${result.segments.join("/")}`;
    return NextResponse.redirect(url, 308);
  }
  if (result.kind === "rewrite") {
    url.pathname = `/${lang}/${result.segments.join("/")}`;
    return NextResponse.rewrite(url);
  }
  return;
}

export const config = {
  matcher: [
    "/((?!_next|api|favicon.ico|logo|screens|robots.txt|sitemap.xml|opengraph-image|twitter-image|icon|apple-icon|manifest|.*\\..*).*)",
  ],
};
