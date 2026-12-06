"use client";

import { TopRegionSelector } from "@/components/top-region-selector";
import { TempMailToolbarLink } from "@/components/temp-mail-toolbar-link";
import type { AddressMode, AddressRegion } from "@/lib/address-data";

type GeneratorWorkspaceToolbarProps = {
  locale: string;
  currentRegion: AddressRegion;
  currentMode: AddressMode;
};

export const GeneratorWorkspaceToolbar = ({
  locale,
  currentRegion,
  currentMode,
}: GeneratorWorkspaceToolbarProps) => (
  <div className="w-full max-w-full min-w-0 overflow-hidden rounded-lg border border-border bg-white dark:bg-card px-3 py-2.5 sm:px-4 sm:py-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3 shadow-sm">
    <div className="min-w-0 flex-1 overflow-hidden">
      <TopRegionSelector
        locale={locale}
        currentRegion={currentRegion}
        currentMode={currentMode}
      />
    </div>
    <div className="flex shrink-0 sm:pl-3 sm:border-l sm:border-border">
      <TempMailToolbarLink />
    </div>
  </div>
);