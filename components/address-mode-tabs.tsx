"use client";

import { useTranslations } from "next-intl";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { AddressMode } from "@/lib/address-data";
import { cn } from "@/lib/utils";

type AddressModeTabsProps = {
  mode: AddressMode;
  onModeChange: (mode: AddressMode) => void;
  className?: string;
};

export const AddressModeTabs = ({
  mode,
  onModeChange,
  className,
}: AddressModeTabsProps) => {
  const t = useTranslations("generator");

  return (
    <Tabs
      value={mode}
      onValueChange={(value) => onModeChange(value as AddressMode)}
      className={cn("w-full", className)}
    >
      <TabsList className="grid h-9 w-full grid-cols-2 border border-primary/30 bg-background/70 dark:bg-background/40 p-0.5">
        <TabsTrigger
          value="virtual"
          className="px-2 text-xs sm:text-sm font-semibold truncate data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
        >
          {t("virtual")}
        </TabsTrigger>
        <TabsTrigger
          value="real"
          className="px-2 text-xs sm:text-sm font-semibold truncate data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
        >
          {t("real")}
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
};