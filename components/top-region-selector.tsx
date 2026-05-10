"use client";

import { useCallback } from "react";
import { useTranslations } from "next-intl";
import {
  ADDRESS_REGIONS,
  REGION_FLAG_EMOJI,
  isVirtualOnlyRegion,
} from "@/lib/address-regions";
import { buildHomeAddressReloadUrl } from "@/lib/home-address-url";
import type { AddressMode, AddressRegion } from "@/lib/address-data";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin } from "lucide-react";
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
  onModeChange: (mode: AddressMode) => void;
};

export const TopRegionSelector = ({
  locale,
  currentRegion,
  currentMode,
  onModeChange,
}: TopRegionSelectorProps) => {
  const t = useTranslations("generator");
  const isVirtualOnly = isVirtualOnlyRegion(currentRegion);

  const labelFor = useCallback(
    (id: AddressRegion) =>
      t(
        `regionOption.${id}` as
          | "regionOption.us"
          | "regionOption.gb"
          | "regionOption.ca"
          | "regionOption.au"
          | "regionOption.de"
          | "regionOption.fr"
          | "regionOption.nl"
          | "regionOption.es"
      ),
    [t]
  );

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
    <div className="flex items-center gap-2 w-full max-w-full">
      <label
        htmlFor="top-region-select"
        className="sr-only"
      >
        {t("regionLabel")}
      </label>
      <div className="min-w-0 shrink-0 basis-[150px] sm:basis-[178px]">
        <Select value={currentRegion} onValueChange={handleRegionChange}>
          <SelectTrigger
            id="top-region-select"
            size="default"
            className="h-9 w-full min-w-0 overflow-hidden bg-background text-sm [&>span]:min-w-0 [&>span]:truncate [&_svg]:shrink-0"
            aria-label={`${t("regionLabel")}: ${labelFor(currentRegion)}`}
          >
            <SelectValue className="min-w-0 flex-1 truncate text-left [&>span]:flex [&>span]:min-w-0 [&>span]:items-center [&>span]:gap-1.5 [&>span]:truncate [&>span]:line-clamp-1" />
          </SelectTrigger>
          <SelectContent position="popper" className="max-h-[min(24rem,var(--radix-select-content-available-height))]">
            {ADDRESS_REGIONS.map((r) => {
              const flag = REGION_FLAG_EMOJI[r.id];
              const label = labelFor(r.id);
              return (
                <SelectItem
                  key={r.id}
                  value={r.id}
                  textValue={label}
                  className="text-sm py-2 cursor-pointer"
                >
                  <span className="flex items-center gap-2 w-full min-w-0">
                    <span className="text-lg leading-none shrink-0" aria-hidden>
                      {flag}
                    </span>
                    <span className="truncate">{label}</span>
                  </span>
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
      </div>

      {isVirtualOnly ? (
        <div className="flex h-9 min-w-0 flex-1 items-center gap-1.5 px-1 text-xs font-medium text-muted-foreground">
          <MapPin className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
          <span className="truncate">
            {t("virtualOnlyNotice", { country: labelFor(currentRegion) })}
          </span>
        </div>
      ) : (
        <Tabs
          value={currentMode}
          onValueChange={(value) => onModeChange(value as AddressMode)}
          className="min-w-0 flex-1"
        >
          <TabsList className="grid h-9 w-full grid-cols-2 border border-primary/25 bg-primary/10 p-0.5">
            <TabsTrigger
              value="virtual"
              className="px-2 text-sm font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              {t("virtual")}
            </TabsTrigger>
            <TabsTrigger
              value="real"
              className="px-2 text-sm font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              {t("real")}
            </TabsTrigger>
          </TabsList>
        </Tabs>
      )}
    </div>
  );
};
