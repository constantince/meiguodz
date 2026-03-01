"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { US_STATES, TAX_FREE_STATES } from "@/lib/address-data"

interface StateSelectorProps {
  value: string
  onChange: (value: string) => void
  taxFreeOnly?: boolean
}

export function StateSelector({ value, onChange, taxFreeOnly }: StateSelectorProps) {
  const filteredStates = taxFreeOnly
    ? US_STATES.filter((s) => TAX_FREE_STATES.includes(s.value))
    : [...US_STATES]

  const optionValues = ["any", ...filteredStates.map((s) => s.value)]
  const safeValue = optionValues.includes(value) ? value : "any"

  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor="state-selector"
        className="text-sm font-medium text-foreground"
      >
        {"选择州"}
      </label>
      <Select value={safeValue} onValueChange={onChange}>
        <SelectTrigger
          id="state-selector"
          className="w-full h-12 text-base bg-card border-border"
        >
          <SelectValue placeholder="任意州（随机）" />
        </SelectTrigger>
        <SelectContent className="max-h-60 overflow-y-auto">
          <SelectItem value="any">{"任意州（随机）"}</SelectItem>
          {filteredStates.map((state) => (
            <SelectItem key={state.value} value={state.value}>
              {state.labelZh}（{state.label}）
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
