import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";
import { US_STATES } from "@/lib/address-data";

const intlMiddleware = createMiddleware(routing);

const STATE_SLUGS = new Set(
  US_STATES.map((s) => s.value.toLowerCase())
);

export default function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 1 && STATE_SLUGS.has(segments[0])) {
    const url = request.nextUrl.clone();
    url.pathname = `/us/${segments[0]}`;
    return NextResponse.redirect(url, 308);
  }

  if (
    segments.length === 2 &&
    segments[0] === "en" &&
    STATE_SLUGS.has(segments[1])
  ) {
    const url = request.nextUrl.clone();
    url.pathname = `/en/us/${segments[1]}`;
    return NextResponse.redirect(url, 308);
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
