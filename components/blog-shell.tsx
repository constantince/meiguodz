import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { HeaderBranding } from "@/components/header-branding";
import { getBlogRedirectHref } from "@/lib/blog-nav";

const pageShellClassName = "mx-auto max-w-3xl w-full px-6";

type BlogShellProps = {
  children: ReactNode;
};

export const BlogShell = async ({ children }: BlogShellProps) => {
  const locale = await getLocale();
  const tCommon = await getTranslations("common");
  const tFooter = await getTranslations("footer");
  const tBlog = await getTranslations("blog");
  const blogRedirectHref = getBlogRedirectHref(locale);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className={`${pageShellClassName} py-3`}>
          <HeaderBranding />
        </div>
      </header>

      <main className={`${pageShellClassName} py-10 flex-1`}>{children}</main>

      <footer className="border-t border-border bg-card mt-auto">
        <div className={`${pageShellClassName} py-6 text-xs text-muted-foreground space-y-3`}>
          <p>{tFooter("disclaimerText")}</p>
          <nav className="flex flex-wrap gap-x-4 gap-y-2" aria-label={tBlog("footerNav")}>
            <Link href="/" className="hover:text-foreground transition-colors">
              {tFooter("homeLink")}
            </Link>
            <a href={blogRedirectHref} className="text-foreground font-medium transition-colors">
              {tBlog("title")}
            </a>
            <Link href="/about" className="hover:text-foreground transition-colors">
              {tCommon("about")}
            </Link>
            <Link href="/disclaimer" className="hover:text-foreground transition-colors">
              {tCommon("disclaimer")}
            </Link>
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              {tCommon("privacy")}
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
};