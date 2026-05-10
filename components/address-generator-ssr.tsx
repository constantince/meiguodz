"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Sparkles } from "lucide-react";
import { StateSelector } from "@/components/state-selector";
import { AddressCard } from "@/components/address-card";
import { isVirtualOnlyRegion } from "@/lib/address-regions";
import { buildGenerateUrl } from "@/lib/home-address-url";
import {
  TAX_FREE_STATES,
  type AddressMode,
  type AddressRegion,
  type GeneratedAddress,
} from "@/lib/address-data";
import type { VirtualIdentity } from "@/lib/identity-data";
import type { VirtualCreditCard } from "@/lib/virtual-credit-card";

interface AddressGeneratorSsrProps {
  locale: string;
  initialAddressVirtual: GeneratedAddress;
  initialAddressReal: GeneratedAddress;
  initialIdentity: VirtualIdentity;
  initialVirtualCreditCard: VirtualCreditCard;
  initialState: string;
  initialTaxFree: boolean;
  initialAddressRegion?: AddressRegion;
  hideRegionSelector?: boolean;
  currentMode: AddressMode;
}

export function AddressGeneratorSsr({
  locale,
  initialAddressVirtual,
  initialAddressReal,
  initialIdentity,
  initialVirtualCreditCard,
  initialState,
  initialTaxFree,
  initialAddressRegion = "us",
  hideRegionSelector = false,
  currentMode,
}: AddressGeneratorSsrProps) {
  const addressRegion: AddressRegion = hideRegionSelector
    ? "us"
    : initialAddressRegion;

  const mode = isVirtualOnlyRegion(initialAddressRegion)
    ? "virtual"
    : currentMode;
  const [taxFreeOnly, setTaxFreeOnly] = useState(initialTaxFree);
  const normalizedInitial =
    initialState === "any" ? "any" : initialState.toUpperCase();
  const validInitialState =
    taxFreeOnly &&
    normalizedInitial !== "any" &&
    !TAX_FREE_STATES.includes(
      normalizedInitial as (typeof TAX_FREE_STATES)[number]
    )
      ? "any"
      : normalizedInitial;
  const [selectedState, setSelectedState] = useState(validInitialState);

  const displayAddress = isVirtualOnlyRegion(addressRegion)
    ? initialAddressVirtual
    : mode === "virtual"
      ? initialAddressVirtual
      : initialAddressReal;

  const handleTaxFreeToggle = (checked: boolean | "indeterminate") => {
    const isChecked = checked === true;
    setTaxFreeOnly(isChecked);
    if (
      isChecked &&
      selectedState !== "any" &&
      !TAX_FREE_STATES.includes(selectedState.toUpperCase() as never)
    ) {
      setSelectedState("any");
    }
  };

  const t = useTranslations("generator");

  const handleGenerate = () => {
    const stateForUrl =
      selectedState === "any" ? "any" : selectedState.toLowerCase();
    const url = buildGenerateUrl(
      locale,
      stateForUrl,
      mode,
      taxFreeOnly,
      addressRegion
    );
    window.location.href = url;
  };

  const generateLabel = (() => {
    if (isVirtualOnlyRegion(addressRegion)) {
      if (addressRegion === "gb") return t("generateUkVirtual");
      return t("generateVirtual");
    }
    return mode === "virtual" ? t("generateVirtual") : t("generateReal");
  })();

  const usOptionsInner = (
    <div className="min-w-0 flex-1">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <StateSelector
          value={selectedState}
          onChange={setSelectedState}
          taxFreeOnly={taxFreeOnly}
          locale={locale}
        />
        <div className="flex shrink-0 items-center gap-2 pl-2 border-l border-border sm:pl-3">
          <Checkbox
            id="tax-free-option"
            checked={taxFreeOnly}
            onCheckedChange={handleTaxFreeToggle}
          />
          <label
            htmlFor="tax-free-option"
            className="text-sm font-medium leading-none cursor-pointer text-foreground"
          >
            {t("taxFreeLabel")}
          </label>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="transition-all duration-300 opacity-100 translate-y-0">
        <AddressCard
          address={displayAddress}
          identity={initialIdentity}
          virtualCreditCard={initialVirtualCreditCard}
          locale={locale}
        />
      </div>

      <div className="flex flex-col gap-4 border-t border-border pt-6">
        {!hideRegionSelector && addressRegion === "us" ? (
          <div className="flex flex-col gap-2 rounded-xl border border-border bg-card/60 dark:bg-card/40 p-3 shadow-sm sm:flex-row sm:items-center sm:gap-3">
            <h2 className="shrink-0 text-sm font-semibold text-foreground tracking-tight">
              {t("optionsPanelTitle")}
            </h2>
            {usOptionsInner}
          </div>
        ) : null}

        {hideRegionSelector && addressRegion === "us" ? (
          <div className="flex flex-col gap-4">{usOptionsInner}</div>
        ) : null}

        <Button
          type="button"
          onClick={handleGenerate}
          size="lg"
          variant="default"
          className="w-full h-14 text-lg font-semibold tracking-wide transition-all duration-200 active:scale-[0.98]"
        >
          <Sparkles className="size-5 mr-1" />
          {generateLabel}
        </Button>
      </div>
    </div>
  );
}
