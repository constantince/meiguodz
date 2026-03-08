"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { Link } from "@/i18n/navigation";
import { ExternalLink } from "lucide-react";

const isHomePage = (pathname: string) => pathname === "/" || pathname === "";

export function HeaderBranding({
  title,
  subtitle,
}: {
  title?: string;
  subtitle?: string;
} = {}) {
  const pathname = usePathname();
  const t = useTranslations("common");
  const displayTitle = title ?? t("siteName");
  const displaySubtitle = subtitle ?? t("subtitle");
  const isHome = isHomePage(pathname);

  const content = (
    <>
      <Image
        src="/apple-touch-icon.png"
        alt=""
        width={40}
        height={40}
        className="rounded-lg shrink-0"
      />
      <div>
        <h1 className="text-xl font-bold text-foreground tracking-tight text-balance">
          {displayTitle}
        </h1>
        <p className="text-sm text-muted-foreground">{displaySubtitle}</p>
      </div>
    </>
  );

  const brandingBlock = isHome ? (
    <div className="flex items-center gap-3 cursor-default" aria-hidden="true">
      {content}
    </div>
  ) : (
    <Link
      href="/"
      className="flex items-center gap-3 hover:opacity-80 transition-opacity"
      aria-label={t("backHome")}
    >
      {content}
    </Link>
  );

  const CHROME_EXTENSION_URL = "https://chromewebstore.google.com/detail/%E7%BE%8E%E5%9B%BD%E5%9C%B0%E5%9D%80%E7%94%9F%E6%88%90%E5%99%A8/jnjplppoebjchnioelgfpjomdlchaonc";

  return (
    <div className="flex items-center justify-between w-full">
      {brandingBlock}
      <div className="flex items-center gap-1">
        <a
          href={CHROME_EXTENSION_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 px-2 py-1 rounded-md hover:bg-muted transition-colors"
          aria-label={t("chromeExtension")}
          title={t("chromeExtension")}
        >
          <ExternalLink className="size-4 text-muted-foreground" />
          <span className="text-xs text-muted-foreground hidden sm:inline">
            {t("chromeExtension")}
          </span>
        </a>
        <LocaleSwitcher />
        <ThemeToggle />
      </div>
    </div>
  );
}
