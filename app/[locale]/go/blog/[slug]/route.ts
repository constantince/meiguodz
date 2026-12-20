import { NextResponse } from "next/server";
import { routing } from "@/i18n/routing";
import { getBlogPostBySlug } from "@/lib/blog";

type Context = {
  params: Promise<{ locale: string; slug: string }>;
};

export const dynamic = "force-dynamic";

export const GET = async (request: Request, context: Context) => {
  const { locale, slug } = await context.params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const url = new URL(request.url);
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  url.pathname = `${prefix}/blog/${slug}`;
  return NextResponse.redirect(url, 307);
};