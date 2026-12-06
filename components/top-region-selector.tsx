"use client";

import { useCallback } from "react";
import { useTranslations } from "next-intl";
import { ADDRESS_REGIONS, getRegionDisplayLabel } from "@/lib/address-regions";
import { buildHomeAddressReloadUrl } from "@/lib/home-address-url";
import type { AddressMode, AddressRegion } from "@/lib/address-data";
import { RegionFlag } from "@/components/region-flag";
import { GENERATION_HISTORY_MAX } from "@/lib/generation-history";
import { Info } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type TopRegionSelectorProps = {
  locale: string;
  currentRegion: AddressRegion;
  currentMode: AddressMode;
};

export const TopRegionSelector = ({
  locale,
  currentRegion,
  currentMode,
}: TopRegionSelectorProps) => {
  const t = useTranslations("generator");

  const labelFor = useCallback(
    (id: AddressRegion) => getRegionDisplayLabel(id, locale),
    [locale]
  );

  const currentRegionLabel = labelFor(currentRegion);

  const handleScrollToCountryIntro = useCallback(() => {
    document.getElementById("country-intro")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, []);

  const handleRegionChange = useCallback(
    (value: string) => {
      const region = value as AddressRegion;
      const params = new URLSearchParams(window.location.search);
      const taxFree = params.get("taxFree") === "1";
      const preserveUsQuery = region === "us" && currentRegion === "us";

      const href = buildHomeAddressReloadUrl({
        locale,
        targetRegion: region,
        preserveUsQuery,
        currentMode,
        currentTaxFree: taxFree,
      });
      window.location.href = href;
    },
    [currentMode, currentRegion, locale]
  );

  return (
    <div className="flex items-center gap-2 sm:gap-3 w-full min-w-0">
      <label
        htmlFor="top-region-select"
        className="sr-only"
      >
        {t("regionLabel")}
      </label>
      <div className="min-w-0 shrink-0 w-[9.5rem] sm:w-44">
        <Select value={currentRegion} onValueChange={handleRegionChange}>
          <SelectTrigger
            id="top-region-select"
            size="default"
            className="h-9 w-full min-w-0 overflow-hidden bg-background text-sm gap-1.5 [&_[data-slot=select-value]]:min-w-0 [&_[data-slot=select-value]]:flex-1 [&_[data-slot=select-value]]:truncate [&_svg]:shrink-0"
            aria-label={`${t("regionLabel")}: ${currentRegionLabel}`}
          >
            <SelectValue className="min-w-0 flex-1 truncate text-left">
              {currentRegionLabel}
            </SelectValue>
          </SelectTrigger>
          <SelectContent position="popper" className="max-h-[min(24rem,var(--radix-select-content-available-height))]">
            {ADDRESS_REGIONS.map((r) => {
              const label = labelFor(r.id);
              return (
                <SelectItem
                  key={r.id}
                  value={r.id}
                  textValue={label}
                  className="text-sm py-2 cursor-pointer"
                >
                  <span className="flex items-center gap-2 w-full min-w-0">
                    <RegionFlag region={r.id} height={24} className="h-[18px]" />
                    <span className="truncate">{label}</span>
                  </span>
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
      </div>

      <div className="flex min-h-9 min-w-0 flex-1 items-center gap-1.5 px-2 text-xs leading-snug text-muted-foreground">
        <Info className="size-3.5 shrink-0 opacity-80" aria-hidden />
        <p className="min-w-0 flex-1 line-clamp-2 sm:line-clamp-1 sm:truncate">
          {t("toolbarLocalStorageHint", {
            historyMax: GENERATION_HISTORY_MAX,
          })}
        </p>
        <button
          type="button"
          onClick={handleScrollToCountryIntro}
          className="shrink-0 rounded-sm p-0.5 hover:bg-muted/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          aria-label={t("countryIntroScrollAria")}
        >
          <RegionFlag
            region={currentRegion}
            height={20}
            alt=""
            className="h-3.5 w-auto pointer-events-none"
          />
        </button>
      </div>
    </div>
  );
};
