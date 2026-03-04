"use client";

import { useTranslations } from "next-intl";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { US_STATES, TAX_FREE_STATES } from "@/lib/address-data";

interface StateSelectorProps {
  value: string;
  onChange: (value: string) => void;
  taxFreeOnly?: boolean;
  locale?: string;
}

export function StateSelector({
  value,
  onChange,
  taxFreeOnly,
  locale = "zh",
}: StateSelectorProps) {
  const t = useTranslations("stateSelector");
  const filteredStates = taxFreeOnly
    ? US_STATES.filter((s) => TAX_FREE_STATES.includes(s.value))
    : [...US_STATES];

  const optionValues = ["any", ...filteredStates.map((s) => s.value)];
  const safeValue = optionValues.includes(value) ? value : "any";
  const anyStateLabel = taxFreeOnly
    ? t("anyTaxFreeState")
    : t("anyState");

  return (
    <div className="flex items-center gap-3">
      <label
        htmlFor="state-selector"
        className="text-sm font-medium text-foreground shrink-0"
      >
        {t("label")}
      </label>
      <Select value={safeValue} onValueChange={onChange}>
        <SelectTrigger
          id="state-selector"
          className="flex-1 min-w-0 h-12 text-base bg-card border-border"
        >
          <SelectValue placeholder={anyStateLabel} />
        </SelectTrigger>
        <SelectContent className="max-h-60 overflow-y-auto">
          <SelectItem value="any">{anyStateLabel}</SelectItem>
          {filteredStates.map((state) => (
            <SelectItem key={state.value} value={state.value}>
              {locale === "zh"
                ? `${state.labelZh}（${state.label}）`
                : state.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
