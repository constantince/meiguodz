"use client";

import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const LOCALES = [
  { value: "zh" as const, labelKey: "zh" },
  { value: "en" as const, labelKey: "en" },
] as const;

export function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("localeSwitcher");

  const handleSelect = (newLocale: "zh" | "en") => {
    if (newLocale === locale) return;
    const path = pathname === "/" ? "" : pathname;
    const newUrl =
      newLocale === "zh" ? path || "/" : `/${newLocale}${path}`;
    window.location.href = newUrl;
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 shrink-0"
          aria-label={t("ariaLabel")}
        >
          <Languages className="size-5 text-muted-foreground" aria-hidden />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[7rem]">
        {LOCALES.map(({ value, labelKey }) => (
          <DropdownMenuItem
            key={value}
            onClick={() => handleSelect(value)}
            className="cursor-pointer"
          >
            {t(labelKey)}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
