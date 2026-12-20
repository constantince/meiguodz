import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { BlogShell } from "@/components/blog-shell";
import { BlogMarkdown } from "@/components/blog-markdown";
import { getBlogPostBySlug } from "@/lib/blog";
import { getBlogRedirectHref } from "@/lib/blog-nav";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
  };
}

const formatDate = (iso: string, locale: string) => {
  try {
    return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "zh-CN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
};

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const t = await getTranslations("blog");

  return (
    <BlogShell>
      <article className="rounded-lg border border-border bg-card shadow-md overflow-hidden">
        <div className="h-1.5 bg-primary w-full" />
        <div className="px-6 pt-6 pb-6">
          <a
            href={getBlogRedirectHref(locale)}
            className="text-sm text-primary hover:opacity-90 underline underline-offset-2"
          >
            {t("backToList")}
          </a>
          <header className="mt-4 mb-6">
            <time
              dateTime={post.date}
              className="text-xs text-muted-foreground"
            >
              {formatDate(post.date, locale)}
            </time>
            <h1 className="mt-2 text-2xl font-bold text-foreground tracking-tight text-balance">
              {post.title}
            </h1>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              {post.description}
            </p>
          </header>
          <BlogMarkdown content={post.content} locale={locale} />
        </div>
      </article>
    </BlogShell>
  );
}