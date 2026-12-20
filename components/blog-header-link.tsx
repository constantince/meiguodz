"use client";

import { useLocale, useTranslations } from "next-intl";
import { BookOpen } from "lucide-react";
import { usePathname } from "@/i18n/navigation";
import { getBlogRedirectHref } from "@/lib/blog-nav";

export const BlogHeaderLink = () => {
  const t = useTranslations("common");
  const locale = useLocale();
  const pathname = usePathname();
  const isActive =
    pathname === "/blog" || pathname.startsWith("/blog/");

  return (
    <a
      href={getBlogRedirectHref(locale)}
      className={`inline-flex items-center gap-1 rounded-md px-2 py-1 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
        isActive
          ? "bg-muted text-primary font-medium"
          : "text-muted-foreground hover:bg-muted hover:text-foreground"
      }`}
      aria-current={isActive ? "page" : undefined}
    >
      <BookOpen className="size-4 shrink-0" aria-hidden />
      <span className="text-xs hidden sm:inline whitespace-nowrap">{t("blog")}</span>
    </a>
  );
};