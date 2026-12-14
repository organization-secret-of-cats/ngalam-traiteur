import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "./src/i18n/config";

// French (default) lives at "/" with no prefix; other locales are prefixed.
// "/fr/..." redirects to the unprefixed URL so each page has one address.
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === `/${defaultLocale}` || pathname.startsWith(`/${defaultLocale}/`)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }

  const hasLocale = locales.some(
    (l) => l !== defaultLocale && (pathname === `/${l}` || pathname.startsWith(`/${l}/`)),
  );
  if (hasLocale) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip API routes, Next internals and any path with a file extension.
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
