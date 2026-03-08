"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AddressGeneratorSsr } from "@/components/address-generator-ssr";
import { HeaderBranding } from "@/components/header-branding";
import { FaqSection } from "@/components/faq-section";
import { Link } from "@/i18n/navigation";
import type { AddressMode } from "@/lib/address-data";
import type { GeneratedAddress } from "@/lib/address-data";
import type { VirtualIdentity } from "@/lib/identity-data";

interface AddressPageClientProps {
  locale: string;
  addressVirtual: GeneratedAddress;
  addressReal: GeneratedAddress;
  identity: VirtualIdentity;
  initialState: string;
  initialMode: AddressMode;
  initialTaxFree: boolean;
}

export function AddressPageClient({
  locale,
  addressVirtual,
  addressReal,
  identity,
  initialState,
  initialMode,
  initialTaxFree,
}: AddressPageClientProps) {
  const [theme, setTheme] = useState<AddressMode>(initialMode);
  const t = useTranslations("common");
  const tFooter = useTranslations("footer");

  return (
    <div
      data-theme={theme}
      className="min-h-screen bg-background flex flex-col"
      suppressHydrationWarning
    >
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-2xl px-6 py-5">
          <HeaderBranding />
        </div>
      </header>

      <main className="mx-auto max-w-2xl w-full px-6 py-10 flex-1">
        <AddressGeneratorSsr
          locale={locale}
          initialAddressVirtual={addressVirtual}
          initialAddressReal={addressReal}
          initialIdentity={identity}
          initialState={initialState}
          initialMode={initialMode}
          initialTaxFree={initialTaxFree}
          onModeChange={setTheme}
        />
        <FaqSection />
      </main>

      <footer className="border-t border-border mt-auto">
        <div className="mx-auto max-w-2xl px-6 py-6 text-center">
          <p className="text-xs text-muted-foreground text-balance mb-4">
            {tFooter("disclaimerText")}
          </p>
          <div className="flex justify-center gap-6 text-sm text-muted-foreground flex-wrap">
            <a
              href="https://chromewebstore.google.com/detail/%E7%BE%8E%E5%9B%BD%E5%9C%B0%E5%9D%80%E7%94%9F%E6%88%90%E5%99%A8/jnjplppoebjchnioelgfpjomdlchaonc"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors font-medium"
            >
              {t("chromeExtension")}
            </a>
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
            <a
              href="https://climate.stripe.com/hurcRu"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              {t("donate")}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
