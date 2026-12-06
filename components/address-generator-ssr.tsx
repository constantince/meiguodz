"use client";

import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { AddressCard } from "@/components/address-card";
import { GeneratorOptionsPanel } from "@/components/generator-options-panel";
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
import { GenerationHistoryPanel } from "@/components/generation-history-panel";
import {
  appendGenerationHistory,
  clearGenerationHistory,
  createHistoryEntry,
  loadGenerationHistory,
  removeGenerationHistoryEntry,
  type GenerationHistoryEntry,
} from "@/lib/generation-history";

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
  onModeChange: (mode: AddressMode) => void;
  initialCityId?: string;
  mainLeading?: ReactNode;
  mainTrailing?: ReactNode;
  sidebarTrailing?: ReactNode;
  toolbar?: ReactNode;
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
  onModeChange,
  initialCityId,
  mainLeading,
  mainTrailing,
  sidebarTrailing,
  toolbar,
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

  const serverDisplayAddress = useMemo(
    () =>
      isVirtualOnlyRegion(addressRegion)
        ? initialAddressVirtual
        : mode === "virtual"
          ? initialAddressVirtual
          : initialAddressReal,
    [addressRegion, mode, initialAddressReal, initialAddressVirtual]
  );

  const [displayAddress, setDisplayAddress] =
    useState<GeneratedAddress>(serverDisplayAddress);
  const [displayIdentity, setDisplayIdentity] =
    useState<VirtualIdentity>(initialIdentity);
  const [displayCreditCard, setDisplayCreditCard] =
    useState<VirtualCreditCard>(initialVirtualCreditCard);
  const [historyEntries, setHistoryEntries] = useState<GenerationHistoryEntry[]>(
    []
  );
  const [activeHistoryId, setActiveHistoryId] = useState<string | null>(null);
  const lastPersistedBundleKeyRef = useRef<string | null>(null);

  const bundleKey = useMemo(
    () =>
      [
        addressRegion,
        mode,
        serverDisplayAddress.fullAddress,
        initialIdentity.email,
        initialIdentity.dateOfBirth,
        initialIdentity.fullName,
      ].join("|"),
    [addressRegion, mode, serverDisplayAddress.fullAddress, initialIdentity]
  );

  useEffect(() => {
    setDisplayAddress(serverDisplayAddress);
    setDisplayIdentity(initialIdentity);
    setDisplayCreditCard(initialVirtualCreditCard);
    setActiveHistoryId(null);
  }, [bundleKey, serverDisplayAddress, initialIdentity, initialVirtualCreditCard]);

  useEffect(() => {
    if (lastPersistedBundleKeyRef.current === bundleKey) return;
    lastPersistedBundleKeyRef.current = bundleKey;

    const entry = createHistoryEntry({
      region: addressRegion,
      mode,
      address: serverDisplayAddress,
      identity: initialIdentity,
      virtualCreditCard: initialVirtualCreditCard,
    });
    setHistoryEntries(appendGenerationHistory(entry));
  }, [
    addressRegion,
    bundleKey,
    initialIdentity.email,
    initialIdentity.dateOfBirth,
    initialIdentity.fullName,
    initialVirtualCreditCard,
    mode,
    serverDisplayAddress,
  ]);

  useEffect(() => {
    setHistoryEntries(loadGenerationHistory());
  }, []);

  const handleRestoreHistory = (entry: GenerationHistoryEntry) => {
    setDisplayAddress(entry.address);
    setDisplayIdentity(entry.identity);
    setDisplayCreditCard(entry.virtualCreditCard);
    setActiveHistoryId(entry.id);
  };

  const handleClearHistory = () => {
    clearGenerationHistory();
    setHistoryEntries([]);
    setActiveHistoryId(null);
  };

  const handleRemoveHistory = (id: string) => {
    const next = removeGenerationHistoryEntry(id);
    setHistoryEntries(next);
    if (activeHistoryId === id) {
      setActiveHistoryId(null);
      setDisplayAddress(serverDisplayAddress);
      setDisplayIdentity(initialIdentity);
      setDisplayCreditCard(initialVirtualCreditCard);
    }
  };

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

  const renderOptionsPanel = (layout: "mobile" | "desktop") => (
    <GeneratorOptionsPanel
      key={layout}
      locale={locale}
      addressRegion={addressRegion}
      mode={mode}
      selectedState={selectedState}
      taxFreeOnly={taxFreeOnly}
      hideRegionSelector={hideRegionSelector}
      activeCityId={initialCityId}
      generateLabel={generateLabel}
      onStateChange={setSelectedState}
      onTaxFreeToggle={handleTaxFreeToggle}
      onModeChange={onModeChange}
      onGenerate={handleGenerate}
    />
  );

  const resultsBlock = (
    <>
      <AddressCard
        address={displayAddress}
        identity={displayIdentity}
        virtualCreditCard={displayCreditCard}
        locale={locale}
        onIdentityEmailChange={(email) =>
          setDisplayIdentity((prev) => ({ ...prev, email }))
        }
      />

      <div id="generation-history" className="scroll-mt-28">
        <GenerationHistoryPanel
          locale={locale}
          entries={historyEntries}
          activeEntryId={activeHistoryId}
          onRestore={handleRestoreHistory}
          onClear={handleClearHistory}
          onRemove={handleRemoveHistory}
        />
      </div>
    </>
  );

  return (
    <div className="w-full max-w-[59rem] grid grid-cols-1 lg:grid-cols-[minmax(0,42rem)_15rem] gap-x-6 gap-y-2 lg:gap-x-8 lg:gap-y-2 items-start">
      {toolbar ? (
        <div className="min-w-0 max-w-full lg:col-span-2">{toolbar}</div>
      ) : null}
      <div className="min-w-0 w-full flex flex-col gap-2 sm:gap-3">
        {mainLeading}
        <div className="lg:hidden">{renderOptionsPanel("mobile")}</div>
        {resultsBlock}
        {mainTrailing}
      </div>

      <aside className="w-full lg:sticky lg:top-20 flex flex-col gap-4 min-w-0">
        <div className="hidden lg:block">{renderOptionsPanel("desktop")}</div>
        {sidebarTrailing}
      </aside>
    </div>
  );
}