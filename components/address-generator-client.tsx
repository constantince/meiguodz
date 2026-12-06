"use client";

import { useState, forwardRef } from "react";
import { MapPin } from "lucide-react";
import { AddressGenerator } from "@/components/address-generator";
import { FaqSection } from "@/components/faq-section";
import { ExtensionLinks } from "@/components/extension-links";
import type { AddressMode } from "@/lib/address-data";

export const AddressGeneratorClient = forwardRef<HTMLDivElement>(
  function AddressGeneratorClient(_, ref) {
    const [theme, setTheme] = useState<AddressMode>("virtual");

    return (
      <div
        ref={ref}
        data-theme={theme}
        className="min-h-screen bg-background flex flex-col"
      >
        <div className="border-b border-border bg-card">
          <div className="mx-auto max-w-4xl px-6 py-5 flex items-center gap-3">
            <div className="rounded-lg bg-primary p-2">
              <MapPin className="size-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground tracking-tight text-balance">
                虚拟地址与身份生成
              </h1>
              <p className="text-sm text-muted-foreground">
                虚拟地址生成与虚拟身份生成；支持多国格式与真实地址对照（含美国各州等）
              </p>
            </div>
          </div>
        </div>

        <main className="mx-auto max-w-4xl w-full px-6 py-10 flex-1">
          <AddressGenerator onModeChange={setTheme} />
          <FaqSection />
        </main>

        <footer className="border-t border-border mt-auto">
          <div className="mx-auto max-w-4xl px-6 py-6 text-center">
            <p className="text-xs text-muted-foreground text-balance mb-4">
              虚拟地址为随机生成，不对应真实地点。真实地址来自住宅、公共建筑与地标，仅供测试使用。
            </p>
            <div className="flex justify-center gap-6 text-sm text-muted-foreground flex-wrap">
              <ExtensionLinks variant="footer" />
            </div>
          </div>
        </footer>
      </div>
    );
  }
);
