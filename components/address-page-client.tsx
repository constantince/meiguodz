"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AddressGeneratorSsr } from "@/components/address-generator-ssr";
import { HeaderBranding } from "@/components/header-branding";
import { GeneratorWorkspaceToolbar } from "@/components/generator-workspace-toolbar";
import { FaqSection } from "@/components/faq-section";
import { Link } from "@/i18n/navigation";
import { ExtensionLinks } from "@/components/extension-links";
import { CountryAddressLinks } from "@/components/country-address-links";
import { BookmarkWelcome } from "@/components/bookmark-welcome";
import type { AddressMode, AddressRegion } from "@/lib/address-data";
import type { GeneratedAddress } from "@/lib/address-data";
import type { VirtualIdentity } from "@/lib/identity-data";
import type { VirtualCreditCard } from "@/lib/virtual-credit-card";
import type { CountryPageContent } from "@/lib/country-page-content";

/** 整页居中容器：限制宽度 + 左右留白 */
const pageShellClassName =
  "mx-auto w-full max-w-6xl px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16";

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
  hideRegionSelector?: boolean;
  headerTitle?: string;
  headerSubtitle?: string;
  stateIntroOnly?: boolean;
  stateSpotlight?: string;
  stateSpotlightTitle?: string;
  stateSpotlightWikiHref?: string;
  countryContent?: CountryPageContent;
  initialCityId?: string;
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
  initialCityId,
}: AddressPageClientProps) {
  const [mode, setMode] = useState<AddressMode>(initialMode);
  const t = useTranslations("common");
  const tFooter = useTranslations("footer");

  return (
    <div
      data-theme={mode}
      className="min-h-screen bg-muted/30 flex flex-col"
      suppressHydrationWarning
    >
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className={`${pageShellClassName} py-3`}>
          <HeaderBranding
            title={headerTitle}
            subtitle={headerSubtitle}
            region={addressRegion}
          />
        </div>
      </header>

      <main className="flex-1 w-full">
        <div className={`${pageShellClassName} pt-1.5 pb-6 sm:pt-2`}>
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
            onModeChange={setMode}
            initialCityId={initialCityId}
            toolbar={
              <GeneratorWorkspaceToolbar
                locale={locale}
                currentRegion={addressRegion}
                currentMode={mode}
              />
            }
            mainLeading={<BookmarkWelcome />}
            mainTrailing={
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
            }
            sidebarTrailing={
              <CountryAddressLinks
                locale={locale}
                variant="sidebar"
                currentRegion={addressRegion}
              />
            }
          />
        </div>
      </main>

      <footer className="mt-auto border-t border-border bg-background">
        <div className={`${pageShellClassName} py-5`}>
          <p className="text-xs text-muted-foreground text-center text-balance leading-relaxed mb-3">
            {tFooter("disclaimerText")}
          </p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <ExtensionLinks variant="footer" />
            <Link
              href="/disclaimer"
              className="hover:text-foreground transition-colors"
            >
              {t("disclaimer")}
            </Link>
            <Link
              href="/temp-mail"
              className="hover:text-foreground transition-colors"
            >
              {t("tempMail")}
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