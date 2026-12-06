"use client";

import { useId } from "react";
import { useTranslations } from "next-intl";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { StateSelector } from "@/components/state-selector";
import { PopularCityChips } from "@/components/popular-city-chips";
import { AddressModeTabs } from "@/components/address-mode-tabs";
import { isVirtualOnlyRegion } from "@/lib/address-regions";
import type { AddressMode, AddressRegion } from "@/lib/address-data";

type GeneratorOptionsPanelProps = {
  locale: string;
  addressRegion: AddressRegion;
  mode: AddressMode;
  selectedState: string;
  taxFreeOnly: boolean;
  hideRegionSelector: boolean;
  activeCityId?: string;
  generateLabel: string;
  onStateChange: (state: string) => void;
  onTaxFreeToggle: (checked: boolean | "indeterminate") => void;
  onModeChange: (mode: AddressMode) => void;
  onGenerate: () => void;
};

export const GeneratorOptionsPanel = ({
  locale,
  addressRegion,
  mode,
  selectedState,
  taxFreeOnly,
  hideRegionSelector,
  activeCityId,
  generateLabel,
  onStateChange,
  onTaxFreeToggle,
  onModeChange,
  onGenerate,
}: GeneratorOptionsPanelProps) => {
  const t = useTranslations("generator");
  const headingId = useId();
  const taxFreeInputId = useId();

  return (
    <section
      className="rounded-xl border border-border/70 bg-card shadow-sm p-3 sm:p-4 space-y-3.5"
      aria-labelledby={headingId}
    >
      <h2
        id={headingId}
        className="text-sm font-semibold text-foreground tracking-tight px-0.5"
      >
        {t("optionsPanelTitle")}
      </h2>

      {!isVirtualOnlyRegion(addressRegion) ? (
        <AddressModeTabs mode={mode} onModeChange={onModeChange} />
      ) : null}

      <PopularCityChips
        locale={locale}
        region={addressRegion}
        selectedState={selectedState}
        mode={mode}
        taxFreeOnly={taxFreeOnly}
        activeCityId={activeCityId}
      />

      {addressRegion === "us" ? (
        <div
          className={
            hideRegionSelector
              ? "flex flex-col gap-3"
              : "rounded-lg border border-border/60 bg-muted/25 dark:bg-muted/10 p-2.5 space-y-3"
          }
        >
          <StateSelector
            value={selectedState}
            onChange={onStateChange}
            taxFreeOnly={taxFreeOnly}
            locale={locale}
          />
          <div className="flex items-center gap-2">
            <Checkbox
              id={taxFreeInputId}
              checked={taxFreeOnly}
              onCheckedChange={onTaxFreeToggle}
            />
            <label
              htmlFor={taxFreeInputId}
              className="text-xs sm:text-sm font-medium leading-snug cursor-pointer text-foreground"
            >
              {t("taxFreeLabel")}
            </label>
          </div>
        </div>
      ) : null}

      <Button
        type="button"
        onClick={onGenerate}
        size="lg"
        variant="default"
        className="w-full h-11 text-sm font-semibold tracking-wide shadow-sm transition-all duration-200 active:scale-[0.99]"
      >
        <Sparkles className="size-4 mr-1.5 shrink-0" aria-hidden />
        <span className="truncate">{generateLabel}</span>
      </Button>
    </section>
  );
};