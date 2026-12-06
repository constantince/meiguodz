"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { AddressRegion } from "@/lib/address-data";
import { RegionFlag } from "@/components/region-flag";
import {
  FOOTER_COUNTRY_LINK_GRID,
  getRegionMeta,
  getRegionRouteSlug,
  getRegionShortLabel,
} from "@/lib/address-regions";

type CountryAddressLinksProps = {
  locale: string;
  variant?: "sidebar" | "footer";
  currentRegion?: AddressRegion;
};

const buildCountryHref = (region: AddressRegion): string => {
  const slug = getRegionRouteSlug(region);
  if (!slug) return "/";
  return `/${slug}`;
};

export const CountryAddressLinks = ({
  locale,
  variant = "sidebar",
  currentRegion,
}: CountryAddressLinksProps) => {
  const t = useTranslations("footer");
  const isSidebar = variant === "sidebar";

  const linkClass = (active: boolean) =>
    isSidebar
      ? `flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs leading-tight transition-colors ${
          active
            ? "bg-primary text-primary-foreground font-medium shadow-sm"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/70"
        }`
      : "text-primary/90 hover:text-primary hover:underline underline-offset-2 transition-colors";

  return (
    <nav
      className={
        isSidebar
          ? "rounded-xl border border-border/70 bg-card/95 p-3 shadow-sm backdrop-blur-sm"
          : "mt-6 border-t border-border/60 pt-6"
      }
      aria-label={t("countryLinksAria")}
    >
      <p
        className={`text-[11px] font-semibold uppercase tracking-wider text-muted-foreground ${
          isSidebar ? "mb-2.5 px-1" : "mb-3"
        }`}
      >
        {t("countryLinksTitle")}
      </p>
      <ul
        className={
          isSidebar
            ? "grid grid-cols-2 gap-1 max-h-[min(calc(100vh-8rem),36rem)] overflow-y-auto overscroll-contain pr-0.5"
            : "grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-2 text-sm text-left max-w-3xl mx-auto"
        }
      >
        {FOOTER_COUNTRY_LINK_GRID.flat().map((cell, index) => {
          if (!cell) return null;

          if (cell === "home") {
            const active = currentRegion === "us";
            return (
              <li key={`home-${index}`} className="col-span-2">
                <Link href="/" className={linkClass(active)}>
                  <span className="text-base leading-none" aria-hidden>
                    🏠
                  </span>
                  <span className="truncate">{t("homeLink")}</span>
                </Link>
              </li>
            );
          }

          const meta = getRegionMeta(cell);
          if (!meta) return null;
          const shortName = getRegionShortLabel(cell, locale);
          const active = currentRegion === cell;
          return (
            <li key={cell}>
              <Link
                href={buildCountryHref(cell)}
                className={linkClass(active)}
                aria-current={active ? "page" : undefined}
                title={t("countryAddressLink", { country: shortName })}
              >
                {isSidebar ? (
                  <>
                    <RegionFlag region={cell} height={20} alt="" />
                    <span className="truncate">{shortName}</span>
                  </>
                ) : (
                  t("countryAddressLink", { country: shortName })
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};