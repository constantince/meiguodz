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
    <div className="flex min-w-0 flex-1 items-center gap-2">
      <label
        htmlFor="state-selector"
        className="shrink-0 text-sm font-medium text-foreground"
      >
        {t("label")}
      </label>
      <Select value={safeValue} onValueChange={onChange}>
        <SelectTrigger
          id="state-selector"
          className="h-10 min-w-0 flex-1 bg-card text-sm border-border"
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
