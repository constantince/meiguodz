"use client";

import type { ReactNode } from "react";
import { HeaderBranding } from "@/components/header-branding";

const pageShellClassName =
  "mx-auto w-full max-w-6xl px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16";

type TempMailPageShellProps = {
  children: ReactNode;
};

export const TempMailPageShell = ({ children }: TempMailPageShellProps) => (
  <div className="min-h-screen bg-muted/30 flex flex-col">
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className={`${pageShellClassName} py-3`}>
        <HeaderBranding region="us" />
      </div>
    </header>

    <main className="flex-1 w-full">
      <div className={`${pageShellClassName} pt-3 pb-6 sm:pt-4`}>
        {children}
      </div>
    </main>
  </div>
);