"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { Link } from "@/i18n/navigation";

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

  return (
    <div className="flex items-center justify-between w-full">
      {brandingBlock}
      <div className="flex items-center gap-1">
        <LocaleSwitcher />
        <ThemeToggle />
      </div>
    </div>
  );
}
