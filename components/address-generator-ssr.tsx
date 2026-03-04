"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Sparkles } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StateSelector } from "@/components/state-selector";
import { AddressCard } from "@/components/address-card";
import {
  TAX_FREE_STATES,
  type GeneratedAddress,
  type AddressMode,
} from "@/lib/address-data";
import type { VirtualIdentity } from "@/lib/identity-data";

function buildGenerateUrl(
  locale: string,
  state: string,
  mode: AddressMode,
  taxFreeOnly: boolean
): string {
  const params = new URLSearchParams();
  if (mode === "real") params.set("mode", "real");
  if (taxFreeOnly) params.set("taxFree", "1");
  if (state === "any") params.set("t", Date.now().toString());

  const path = state === "any" ? "" : `/${state.toLowerCase()}`;
  const base =
    locale === "zh" ? path || "/" : `/${locale}${path}`;
  const query = params.toString();
  return query ? `${base}?${query}` : base;
}

interface AddressGeneratorSsrProps {
  locale: string;
  initialAddressVirtual: GeneratedAddress;
  initialAddressReal: GeneratedAddress;
  initialIdentity: VirtualIdentity;
  initialState: string;
  initialMode: AddressMode;
  initialTaxFree: boolean;
  onModeChange?: (mode: AddressMode) => void;
}

export function AddressGeneratorSsr({
  locale,
  initialAddressVirtual,
  initialAddressReal,
  initialIdentity,
  initialState,
  initialMode,
  initialTaxFree,
  onModeChange,
}: AddressGeneratorSsrProps) {
  const [mode, setMode] = useState<AddressMode>(initialMode);
  const [taxFreeOnly, setTaxFreeOnly] = useState(initialTaxFree);
  const normalizedInitial =
    initialState === "any" ? "any" : initialState.toUpperCase();
  const validInitialState =
    taxFreeOnly && normalizedInitial !== "any" && !TAX_FREE_STATES.includes(normalizedInitial as (typeof TAX_FREE_STATES)[number])
      ? "any"
      : normalizedInitial;
  const [selectedState, setSelectedState] = useState(validInitialState);

  const displayAddress = mode === "virtual" ? initialAddressVirtual : initialAddressReal;

  const handleTaxFreeToggle = (checked: boolean | "indeterminate") => {
    const isChecked = checked === true;
    setTaxFreeOnly(isChecked);
    if (
      isChecked &&
      selectedState !== "any" &&
      !TAX_FREE_STATES.includes(selectedState.toUpperCase() as any)
    ) {
      setSelectedState("any");
    }
  };

  const t = useTranslations("generator");

  const handleGenerate = () => {
    const stateForUrl =
      selectedState === "any" ? "any" : selectedState.toLowerCase();
    const url = buildGenerateUrl(locale, stateForUrl, mode, taxFreeOnly);
    window.location.href = url;
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="transition-all duration-300 opacity-100 translate-y-0">
        <AddressCard
          address={displayAddress}
          identity={initialIdentity}
          locale={locale}
        />
      </div>

      <div className="flex flex-col gap-4 border-t border-border pt-6">
        <div className="flex flex-col gap-2">
          <Tabs
            value={mode}
            onValueChange={(v) => {
              const m = v as AddressMode;
              setMode(m);
              onModeChange?.(m);
            }}
            className="w-full"
          >
            <TabsList className="w-full grid grid-cols-2 h-12 bg-muted">
              <TabsTrigger value="virtual" className="text-base">
                {t("virtual")}
              </TabsTrigger>
              <TabsTrigger value="real" className="text-base">
                {t("real")}
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <p className="text-xs text-muted-foreground">
            {mode === "virtual" ? t("virtualDesc") : t("realDesc")}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
          <StateSelector
            value={selectedState}
            onChange={setSelectedState}
            taxFreeOnly={taxFreeOnly}
            locale={locale}
          />
          <div className="flex items-center gap-2 sm:pl-4 sm:border-l sm:border-border">
            <Checkbox
              id="tax-free"
              checked={taxFreeOnly}
              onCheckedChange={handleTaxFreeToggle}
            />
            <label
              htmlFor="tax-free"
              className="text-sm font-medium leading-none cursor-pointer text-foreground"
            >
              {t("taxFreeLabel")}
            </label>
          </div>
        </div>

        <Button
          type="button"
          onClick={handleGenerate}
          size="lg"
          variant="default"
          className="w-full h-14 text-lg font-semibold tracking-wide transition-all duration-200 active:scale-[0.98]"
        >
          <Sparkles className="size-5 mr-1" />
          {mode === "virtual" ? t("generateVirtual") : t("generateReal")}
        </Button>
      </div>
    </div>
  );
}
