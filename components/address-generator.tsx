"use client";

import { useState, useCallback, useEffect } from "react";
import { useLocale } from "next-intl";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Sparkles } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StateSelector } from "@/components/state-selector";
import { AddressCard } from "@/components/address-card";
import {
  generateAddress,
  TAX_FREE_STATES,
  US_STATES,
  type GeneratedAddress,
  type AddressMode,
} from "@/lib/address-data";

const LABELS = {
  addressType: "\u5730\u5740\u7C7B\u578B",
  virtual: "\u865A\u62DF\u5730\u5740",
  real: "\u771F\u5B9E\u5730\u5740",
  virtualDesc:
    "\u968F\u673A\u751F\u6210\u7684\u865A\u6784\u5730\u5740\uFF0C\u4E0D\u5BF9\u5E94\u771F\u5B9E\u5730\u70B9",
  realDesc:
    "\u6765\u81EA\u4F4F\u5B85\u3001\u516C\u5171\u5EFA\u7B51\u3001\u5730\u6807\u7B49\u7684\u771F\u5B9E\u5730\u5740",
  taxFreeLabel: "仅限免税州",
  taxFreeDescVirtual: "只从免税州生成虚拟地址（AK、DE、MT、NH、OR）",
  taxFreeDescReal: "只从免税州生成真实地址（AK、DE、MT、NH、OR）",
  generateVirtual: "\u751F\u6210\u865A\u62DF\u5730\u5740",
  generateReal: "\u751F\u6210\u771F\u5B9E\u5730\u5740",
};

interface AddressGeneratorProps {
  onModeChange?: (mode: AddressMode) => void;
}

export function AddressGenerator({ onModeChange }: AddressGeneratorProps) {
  const locale = useLocale();
  const [mode, setMode] = useState<AddressMode>("virtual");
  const [selectedState, setSelectedState] = useState("any");
  const [taxFreeOnly, setTaxFreeOnly] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [addressVirtual, setAddressVirtual] = useState<GeneratedAddress | null>(null);
  const [addressReal, setAddressReal] = useState<GeneratedAddress | null>(null);

  const displayAddress = mode === "virtual" ? addressVirtual : addressReal;

  const handleTaxFreeToggle = useCallback(
    (checked: boolean | "indeterminate") => {
      const isChecked = checked === true;
      setTaxFreeOnly(isChecked);
      if (
        isChecked &&
        selectedState !== "any" &&
        !TAX_FREE_STATES.includes(selectedState as any)
      ) {
        setSelectedState("any");
      }
    },
    [selectedState],
  );

  const generateForMode = useCallback(
    async (targetMode: AddressMode): Promise<GeneratedAddress | null> => {
      const stateCode = selectedState === "any" ? undefined : selectedState;
      let newAddress: GeneratedAddress | null = null;

      if (targetMode === "virtual") {
      try {
        let attempts = 0;
        const maxAttempts = 10; // Try up to 10 times to find a matching state
        let found = false;

        while (attempts < maxAttempts && !found) {
          attempts++;
          // Fetch a batch of results to increase chances of finding the right state
          const resultsCount = stateCode ? 50 : 1;
          const response = await fetch(`https://randomuser.me/api/?nat=us&results=${resultsCount}`);
          
          if (response.ok) {
            const data = await response.json();
            const results = data.results;
            
            // Find a result that matches the selected state
            let result = null;
            
            if (stateCode) {
              // Look for a matching state in the batch
              const targetStateLabel = US_STATES.find(s => s.value === stateCode)?.label.toLowerCase();
              if (targetStateLabel) {
                result = results.find((r: any) => r.location.state.toLowerCase() === targetStateLabel);
              }
            } else if (taxFreeOnly) {
               // Look for any tax-free state
               result = results.find((r: any) => {
                 const stateName = r.location.state.toLowerCase();
                 const stateObj = US_STATES.find(s => s.label.toLowerCase() === stateName);
                 return stateObj && TAX_FREE_STATES.includes(stateObj.value);
               });
            } else {
              // Any result is fine
              result = results[0];
            }

            if (result) {
              const location = result.location;
              const stateName = location.state;
              const stateObj = US_STATES.find(
                (s) => s.label.toLowerCase() === stateName.toLowerCase(),
              );
              const finalStateCode = stateObj ? stateObj.value : "CA";

              newAddress = {
                street: `${location.street.number} ${location.street.name}`,
                city: location.city,
                state: stateName,
                stateCode: finalStateCode,
                zipCode: String(location.postcode),
                fullAddress: `${location.street.number} ${location.street.name}, ${location.city}, ${stateName} ${location.postcode}, United States`,
                isReal: false,
              };
              found = true;
            }
          }
        }

        if (!found) {
          console.warn("Could not find address with specified criteria from API, falling back to local generator");
          newAddress = generateAddress(targetMode, stateCode, taxFreeOnly);
        }
      } catch (error) {
        console.error("Error fetching virtual address:", error);
        newAddress = generateAddress(targetMode, stateCode, taxFreeOnly);
      }
    } else {
      // Real address mode
      try {
        let targetState = stateCode;

        // Safeguard: If taxFreeOnly is checked but selected state is not tax-free,
        // force random selection from tax-free states.
        if (
          taxFreeOnly &&
          targetState &&
          !TAX_FREE_STATES.includes(targetState as any)
        ) {
          targetState = undefined;
        }

        // If no specific state selected, pick one based on taxFreeOnly setting
        if (!targetState) {
          if (taxFreeOnly) {
            targetState =
              TAX_FREE_STATES[
                Math.floor(Math.random() * TAX_FREE_STATES.length)
              ];
          } else {
            targetState =
              US_STATES[Math.floor(Math.random() * US_STATES.length)].value;
          }
        }

        // Use query API to get addresses from DB
        // Fetch 1 random address
        const response = await fetch(
          `/api/generate/query?state=${targetState}&limit=1&random=true`,
        );
        let data = null;

        if (response.ok) {
          const result = await response.json();
          if (result.success && result.data && result.data.length > 0) {
            data = result.data[0];
          }
        }

        if (data) {
          // Extract zip from address string if possible
          const zipMatch = data.address.match(/\b\d{5}(?:-\d{4})?\b/);
          const zipCode = zipMatch ? zipMatch[0] : "";

          const stateObj = US_STATES.find((s) => s.value === data.state);
          const stateName = stateObj ? stateObj.label : data.state;

          newAddress = {
            street: data.street,
            city: data.city,
            state: stateName,
            stateCode: data.state,
            zipCode: zipCode,
            fullAddress: data.address,
            isReal: true,
          };
        } else {
          console.warn(
            "No real address found in DB via query, using local fallback",
          );
          // Use targetState here to ensure we generate for the same state we tried to query
          newAddress = generateAddress(targetMode, targetState, taxFreeOnly);
        }
      } catch (error) {
        console.error("Error querying real address:", error);
        newAddress = generateAddress(targetMode, stateCode, taxFreeOnly);
      }
    }

      return newAddress;
    },
    [selectedState, taxFreeOnly],
  );

  const handleGenerate = useCallback(async () => {
    setIsLoading(true);
    setIsAnimating(true);
    const newAddress = await generateForMode(mode);
    if (mode === "virtual") {
      setAddressVirtual(newAddress);
    } else {
      setAddressReal(newAddress);
    }
    setIsLoading(false);
    setTimeout(() => setIsAnimating(false), 300);
  }, [mode, generateForMode]);

  useEffect(() => {
    const runInitial = async () => {
      const [virtualAddr, realAddr] = await Promise.all([
        generateForMode("virtual"),
        generateForMode("real"),
      ]);
      setAddressVirtual(virtualAddr);
      setAddressReal(realAddr);
    };
    runInitial();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
          onClick={handleGenerate}
          size="lg"
          disabled={isLoading}
          variant="default"
          className="w-full h-14 text-lg font-semibold tracking-wide transition-all duration-200 active:scale-[0.98]"
        >
          {isLoading ? (
            <span className="inline-block size-5 mr-2 border-2 border-current border-t-transparent rounded-full animate-spin" />
          ) : (
            <Sparkles className="size-5 mr-1" />
          )}
          {isLoading ? "生成中..." : (mode === "virtual" ? LABELS.generateVirtual : LABELS.generateReal)}
        </Button>
      </div>

      <div
        className={`transition-all duration-300 ${
          isAnimating ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
        }`}
      >
        <AddressCard address={displayAddress} locale={locale} />
      </div>
    </div>
  );
}
