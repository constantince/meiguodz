"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AddressGeneratorSsr } from "@/components/address-generator-ssr";
import { HeaderBranding } from "@/components/header-branding";
import { TopRegionSelector } from "@/components/top-region-selector";
import { FaqSection } from "@/components/faq-section";
import { Link } from "@/i18n/navigation";
import { ExtensionLinks } from "@/components/extension-links";
import type { AddressMode, AddressRegion } from "@/lib/address-data";
import type { GeneratedAddress } from "@/lib/address-data";
import type { VirtualIdentity } from "@/lib/identity-data";
import type { VirtualCreditCard } from "@/lib/virtual-credit-card";
import type { CountryPageContent } from "@/lib/country-page-content";

interface AddressPageClientProps {
  locale: string;
  addressVirtual: GeneratedAddress;
  addressReal: GeneratedAddress;
  identity: VirtualIdentity;
  virtualCreditCard: VirtualCreditCard;
  initialState: string;
  initialMode: AddressMode;
  initialTaxFree: boolean;
  addressRegion?: AddressRegion;
  /** 美国州落地页：生成器使用紧凑布局（顶部国家选择始终显示） */
  hideRegionSelector?: boolean;
  headerTitle?: string;
  headerSubtitle?: string;
  /** 有州简介时隐藏首页的「常见问题」，只显示简介 */
  stateIntroOnly?: boolean;
  stateSpotlight?: string;
  stateSpotlightTitle?: string;
  stateSpotlightWikiHref?: string;
  countryContent?: CountryPageContent;
}

export function AddressPageClient({
  locale,
  addressVirtual,
  addressReal,
  identity,
  virtualCreditCard,
  initialState,
  initialMode,
  initialTaxFree,
  addressRegion = "us",
  hideRegionSelector = false,
  headerTitle,
  headerSubtitle,
  stateIntroOnly = false,
  stateSpotlight,
  stateSpotlightTitle,
  stateSpotlightWikiHref,
  countryContent,
}: AddressPageClientProps) {
  const [mode, setMode] = useState<AddressMode>(initialMode);
  const t = useTranslations("common");
  const tFooter = useTranslations("footer");

  return (
    <div
      data-theme={mode}
      className="min-h-screen bg-background flex flex-col"
      suppressHydrationWarning
    >
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 py-3 space-y-3">
          <HeaderBranding
            title={headerTitle}
            subtitle={headerSubtitle}
            region={addressRegion}
          />
          <TopRegionSelector
            locale={locale}
            currentRegion={addressRegion}
            currentMode={mode}
            onModeChange={setMode}
          />
        </div>
      </header>

      <main className="mx-auto max-w-2xl w-full px-4 sm:px-6 py-4 sm:py-6 flex-1">
        <AddressGeneratorSsr
          locale={locale}
          initialAddressVirtual={addressVirtual}
          initialAddressReal={addressReal}
          initialIdentity={identity}
          initialVirtualCreditCard={virtualCreditCard}
          initialState={initialState}
          initialTaxFree={initialTaxFree}
          initialAddressRegion={addressRegion}
          hideRegionSelector={hideRegionSelector}
          currentMode={mode}
        />
        <FaqSection
          introOnly={stateIntroOnly}
          stateSpotlight={stateSpotlight}
          stateSpotlightTitle={stateSpotlightTitle}
          stateSpotlightWikiHref={stateSpotlightWikiHref}
          countryIntroTitle={countryContent?.title}
          countryIntro={countryContent?.intro}
          countryFactsTitle={countryContent?.factsTitle}
          countryFacts={countryContent?.facts}
          countryFaqItems={countryContent?.faqs}
          countryWikipediaHref={countryContent?.wikipediaZhHref}
        />
      </main>

      <footer className="border-t border-border mt-auto">
        <div className="mx-auto max-w-2xl px-6 py-6 text-center">
          <p className="text-xs text-muted-foreground text-balance mb-4">
            {tFooter("disclaimerText")}
          </p>
          <div className="flex justify-center gap-6 text-sm text-muted-foreground flex-wrap items-center">
            <ExtensionLinks variant="footer" />
            <Link
              href="/disclaimer"
              className="hover:text-foreground transition-colors"
            >
              {t("disclaimer")}
            </Link>
            <Link
              href="/about"
              className="hover:text-foreground transition-colors"
            >
              {t("about")}
            </Link>
            <Link
              href="/privacy"
              className="hover:text-foreground transition-colors"
            >
              {t("privacy")}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
