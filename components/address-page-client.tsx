"use client";

import { useState } from "react";
import { AddressGeneratorSsr } from "@/components/address-generator-ssr";
import { HeaderBranding } from "@/components/header-branding";
import { FaqSection } from "@/components/faq-section";
import type { AddressMode } from "@/lib/address-data";
import type { GeneratedAddress } from "@/lib/address-data";
import type { VirtualIdentity } from "@/lib/identity-data";

interface AddressPageClientProps {
  addressVirtual: GeneratedAddress;
  addressReal: GeneratedAddress;
  identity: VirtualIdentity;
  initialState: string;
  initialMode: AddressMode;
  initialTaxFree: boolean;
}

export function AddressPageClient({
  addressVirtual,
  addressReal,
  identity,
  initialState,
  initialMode,
  initialTaxFree,
}: AddressPageClientProps) {
  const [theme, setTheme] = useState<AddressMode>(initialMode);

  return (
    <div
      data-theme={theme}
      className="min-h-screen bg-background flex flex-col"
      suppressHydrationWarning
    >
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-2xl px-6 py-5">
          <HeaderBranding
            title="美国地址生成器"
            subtitle="专业的美国地址生成工具，支持生成美国真实地址、虚拟地址及免税州地址"
          />
        </div>
      </header>

      <main className="mx-auto max-w-2xl w-full px-6 py-10 flex-1">
        <AddressGeneratorSsr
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
            虚拟地址为随机生成，不对应真实地点。真实地址来自住宅、公共建筑与地标，仅供测试使用。
          </p>
          <div className="flex justify-center gap-6 text-sm text-muted-foreground">
            <a href="/disclaimer" className="hover:text-foreground transition-colors">
              声明
            </a>
            <a href="/about" className="hover:text-foreground transition-colors">
              关于本站
            </a>
            <a
              href="https://climate.stripe.com/hurcRu"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              环保捐助
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
