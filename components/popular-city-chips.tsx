"use client";

import { type KeyboardEvent } from "react";
import { useTranslations } from "next-intl";
import type { AddressMode, AddressRegion } from "@/lib/address-data";
import { getPopularCitiesForRegion } from "@/lib/popular-cities";
import { buildGenerateUrl } from "@/lib/home-address-url";

type PopularCityChipsProps = {
  locale: string;
  region: AddressRegion;
  selectedState: string;
  mode: AddressMode;
  taxFreeOnly: boolean;
  activeCityId?: string;
};

export const PopularCityChips = ({
  locale,
  region,
  selectedState,
  mode,
  taxFreeOnly,
  activeCityId,
}: PopularCityChipsProps) => {
  const t = useTranslations("generator");
  const cities = getPopularCitiesForRegion(region);

  if (cities.length === 0) return null;

  const handleCityClick = (cityId: string) => {
    const url = buildGenerateUrl(
      locale,
      selectedState,
      mode,
      taxFreeOnly,
      region,
      cityId
    );
    window.location.href = url;
  };

  const handleCityKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    cityId: string
  ) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    handleCityClick(cityId);
  };

  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
        {t("popularCitiesTitle")}
      </p>
      <div className="flex flex-wrap gap-2">
        {cities.map((preset) => {
          const isActive = activeCityId === preset.id;
          const label = locale === "zh" ? preset.labelZh : preset.labelEn;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleCityClick(preset.id)}
              onKeyDown={(event) => handleCityKeyDown(event, preset.id)}
              aria-pressed={isActive}
              className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-muted/50 text-foreground hover:bg-muted"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
};