import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { BlogShell } from "@/components/blog-shell";
import { getAllBlogPosts } from "@/lib/blog";
import { getBlogRedirectHref } from "@/lib/blog-nav";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "blog" });
  return {
    title: t("title"),
    description: t("metaDescription"),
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

export default async function BlogIndexPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations("blog");
  const posts = getAllBlogPosts();

  return (
    <BlogShell>
      <div className="rounded-lg border border-border bg-card shadow-md overflow-hidden">
        <div className="h-1.5 bg-primary w-full" />
        <div>
          <header className="px-6 pt-6 pb-2">
            <h1 className="text-2xl font-bold text-foreground tracking-tight">
              {t("title")}
            </h1>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
              {t("intro")}
            </p>
          </header>

          <ul className="px-6 pb-6 divide-y divide-border">
            {posts.map((post) => (
              <li key={post.slug} className="py-5 first:pt-4">
                <article>
                  <time
                    dateTime={post.date}
                    className="text-xs text-muted-foreground"
                  >
                    {formatDate(post.date, locale)}
                  </time>
                  <h2 className="mt-1 text-lg font-semibold">
                    <a
                      href={getBlogRedirectHref(locale, post.slug)}
                      className="text-foreground hover:text-primary transition-colors"
                    >
                      {post.title}
                    </a>
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {post.description}
                  </p>
                  {post.tags.length > 0 ? (
                    <ul className="mt-3 flex flex-wrap gap-2" aria-label={t("tags")}>
                      {post.tags.map((tag) => (
                        <li
                          key={tag}
                          className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </BlogShell>
  );
}