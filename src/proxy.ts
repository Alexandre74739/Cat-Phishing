import { NextResponse, type NextRequest } from "next/server";
import {
  defaultLocale,
  hasLocale,
  localeCookie,
  localizePath,
  matchLocale,
  stripLocale,
} from "@/lib/i18n/config";

// English lives at the root (rewritten to /en), other languages keep their prefix in the URL.
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const prefix = url.pathname.split("/")[1];

  if (prefix === defaultLocale) {
    url.pathname = stripLocale(url.pathname);
    return NextResponse.redirect(url);
  }
  if (hasLocale(prefix)) return NextResponse.next();

  const saved = request.cookies.get(localeCookie)?.value;
  const lang = hasLocale(saved)
    ? saved
    : matchLocale(request.headers.get("accept-language"));
  if (lang !== defaultLocale) {
    url.pathname = localizePath(url.pathname, lang);
    return NextResponse.redirect(url);
  }
  url.pathname = `/${defaultLocale}${url.pathname === "/" ? "" : url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!api|_next|icons|sw\\.js|apple-icon|.*\\..*).*)"],
};
