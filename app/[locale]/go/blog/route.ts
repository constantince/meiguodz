import { NextResponse } from "next/server";
import { routing } from "@/i18n/routing";

type Context = {
  params: Promise<{ locale: string }>;
};

export const dynamic = "force-dynamic";

export const GET = async (request: Request, context: Context) => {
  const { locale } = await context.params;
  const url = new URL(request.url);
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  url.pathname = `${prefix}/blog`;
  return NextResponse.redirect(url, 307);
};