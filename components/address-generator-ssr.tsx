"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Sparkles } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StateSelector } from "@/components/state-selector";
import { AddressCard } from "@/components/address-card";
import {
  TAX_FREE_STATES,
  US_STATES,
  type GeneratedAddress,
  type AddressMode,
} from "@/lib/address-data";

const LABELS = {
  virtual: "虚拟地址",
  real: "真实地址",
  virtualDesc:
    "随机生成的虚构地址，不对应真实地点",
  realDesc:
    "来自住宅、公共建筑、地标等的真实地址",
  taxFreeLabel: "仅限免税州",
  taxFreeDescVirtual: "只从免税州生成虚拟地址（AK、DE、MT、NH、OR）",
  taxFreeDescReal: "只从免税州生成真实地址（AK、DE、MT、NH、OR）",
  generateVirtual: "生成虚拟地址",
  generateReal: "生成真实地址",
};

function buildGenerateUrl(
  state: string,
  mode: AddressMode,
  taxFreeOnly: boolean
): string {
  const params = new URLSearchParams();
  if (mode === "real") params.set("mode", "real");
  if (taxFreeOnly) params.set("taxFree", "1");
  if (state === "any") params.set("t", Date.now().toString());

  const path = state === "any" ? "/" : `/${state.toLowerCase()}`;
  const query = params.toString();
  return query ? `${path}?${query}` : path;
}

interface AddressGeneratorSsrProps {
  initialAddressVirtual: GeneratedAddress;
  initialAddressReal: GeneratedAddress;
  initialState: string;
  initialMode: AddressMode;
  initialTaxFree: boolean;
  onModeChange?: (mode: AddressMode) => void;
}

export function AddressGeneratorSsr({
  initialAddressVirtual,
  initialAddressReal,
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

  const handleGenerate = () => {
    const stateForUrl =
      selectedState === "any" ? "any" : selectedState.toLowerCase();
    const url = buildGenerateUrl(stateForUrl, mode, taxFreeOnly);
    window.location.href = url;
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-4">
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
                {LABELS.virtual}
              </TabsTrigger>
              <TabsTrigger value="real" className="text-base">
                {LABELS.real}
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <p className="text-xs text-muted-foreground">
            {mode === "virtual" ? LABELS.virtualDesc : LABELS.realDesc}
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3">
          <Checkbox
            id="tax-free"
            checked={taxFreeOnly}
            onCheckedChange={handleTaxFreeToggle}
          />
          <div className="flex flex-col gap-0.5">
            <label
              htmlFor="tax-free"
              className="text-sm font-medium leading-none cursor-pointer text-foreground"
            >
              {LABELS.taxFreeLabel}
            </label>
            <p className="text-xs text-muted-foreground">
              {mode === "virtual" ? LABELS.taxFreeDescVirtual : LABELS.taxFreeDescReal}
            </p>
          </div>
        </div>

        <StateSelector
          value={selectedState}
          onChange={setSelectedState}
          taxFreeOnly={taxFreeOnly}
        />

        <Button
          type="button"
          onClick={handleGenerate}
          size="lg"
          variant="default"
          className="w-full h-14 text-lg font-semibold tracking-wide transition-all duration-200 active:scale-[0.98]"
        >
          <Sparkles className="size-5 mr-1" />
          {mode === "virtual" ? LABELS.generateVirtual : LABELS.generateReal}
        </Button>
      </div>

      <div className="transition-all duration-300 opacity-100 translate-y-0">
        <AddressCard address={displayAddress} />
      </div>
    </div>
  );
}
