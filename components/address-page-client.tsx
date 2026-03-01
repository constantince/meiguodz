"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { AddressGeneratorSsr } from "@/components/address-generator-ssr";
import { FaqSection } from "@/components/faq-section";
import type { AddressMode } from "@/lib/address-data";
import type { GeneratedAddress } from "@/lib/address-data";

interface AddressPageClientProps {
  addressVirtual: GeneratedAddress;
  addressReal: GeneratedAddress;
  initialState: string;
  initialMode: AddressMode;
  initialTaxFree: boolean;
}

export function AddressPageClient({
  addressVirtual,
  addressReal,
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
        <div className="mx-auto max-w-2xl px-6 py-5 flex items-center gap-3">
          <div className="rounded-lg bg-primary p-2">
            <MapPin className="size-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground tracking-tight text-balance">
              美国地址生成器
            </h1>
            <p className="text-sm text-muted-foreground">
              专业的美国地址生成工具，支持生成美国真实地址、虚拟地址及免税州地址
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-2xl w-full px-6 py-10 flex-1">
        <AddressGeneratorSsr
          initialAddressVirtual={addressVirtual}
          initialAddressReal={addressReal}
          initialState={initialState}
          initialMode={initialMode}
          initialTaxFree={initialTaxFree}
          onModeChange={setTheme}
        />
        <FaqSection />
      </main>

      <footer className="border-t border-border mt-auto">
        <div className="mx-auto max-w-2xl px-6 py-6 text-center">
          <p className="text-xs text-muted-foreground text-balance">
            虚拟地址为随机生成，不对应真实地点。真实地址来自住宅、公共建筑与地标，仅供测试使用。
          </p>
        </div>
      </footer>
    </div>
  );
}
