"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { Link } from "@/i18n/navigation";
import { ExtensionLinks } from "@/components/extension-links";
import type { AddressRegion } from "@/lib/address-data";
import { REGION_FLAG_EMOJI } from "@/lib/address-regions";

const isHomePage = (pathname: string) =>
  pathname === "/" || pathname === "" || pathname === "/en";

export function HeaderBranding({
  title,
  subtitle,
  region,
}: {
  title?: string;
  subtitle?: string;
  /** 有值时在标题右侧显示对应国旗 */
  region?: AddressRegion;
} = {}) {
  const pathname = usePathname();
  const t = useTranslations("common");
  const tGen = useTranslations("generator");
  const displayTitle = title ?? t("siteName");
  const displaySubtitle = subtitle ?? t("subtitle");
  const isHome = isHomePage(pathname);
  const flagEmoji = region ? REGION_FLAG_EMOJI[region] : undefined;
  const flagAriaLabel = region
    ? tGen(
        `regionOption.${region}` as
          | "regionOption.us"
          | "regionOption.gb"
          | "regionOption.ca"
          | "regionOption.au"
          | "regionOption.de"
          | "regionOption.fr"
          | "regionOption.nl"
          | "regionOption.es"
      )
    : undefined;

  const content = (
    <>
      <Image
        src="/logo.png"
        alt=""
        width={34}
        height={34}
        className="rounded-md shrink-0"
      />
      <div className="min-w-0">
        <div className="flex items-center gap-1.5 flex-wrap">
          <h1 className="text-lg sm:text-xl font-bold text-foreground tracking-tight text-balance leading-tight">
            {displayTitle}
          </h1>
          {flagEmoji ? (
            <span
              className="text-xl sm:text-2xl leading-none select-none shrink-0"
              role="img"
              aria-label={flagAriaLabel}
            >
              {flagEmoji}
            </span>
          ) : null}
        </div>
        <p className="hidden sm:block text-xs text-muted-foreground line-clamp-1">
          {displaySubtitle}
        </p>
      </div>
    </>
  );

  const brandingBlock = isHome ? (
    <div className="flex items-center gap-2.5 cursor-default">
      {content}
    </div>
  ) : (
    <Link
      href="/"
      className="flex items-center gap-2.5 hover:opacity-80 transition-opacity min-w-0"
      aria-label={t("backHome")}
    >
      {content}
    </Link>
  );

  return (
    <div className="flex items-center justify-between w-full gap-2">
      <div className="min-w-0 flex-1">{brandingBlock}</div>
      <div className="flex items-center gap-1 shrink-0">
        <ExtensionLinks variant="header" />
        <LocaleSwitcher />
        <ThemeToggle />
      </div>
    </div>
  );
}
