import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { getTranslations } from "next-intl/server";
import { HeaderBranding } from "@/components/header-branding";
import { Link } from "@/i18n/navigation";

const PulldataPanel = dynamic(
  () => import("@/components/pulldata-panel").then((m) => ({ default: m.PulldataPanel })),
  {
    loading: () => (
      <div className="flex items-center justify-center py-16">
        <div className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    ),
  }
);

export const metadata: Metadata = {
  title: "数据拉取管理",
  description: "美国地址生成器 - 定时任务管理后台",
  robots: "noindex, nofollow",
};

export default async function PulldataPage() {
  const tHeader = await getTranslations("header");
  const tCommon = await getTranslations("common");

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-2xl px-6 py-5">
          <HeaderBranding subtitle={tHeader("subtitlePulldata")} />
        </div>
      </header>

      <main className="mx-auto max-w-2xl w-full px-6 py-10 flex-1">
        <PulldataPanel />
      </main>

      <footer className="border-t border-border mt-auto">
        <div className="mx-auto max-w-2xl px-6 py-6 text-center">
          <div className="flex justify-center gap-6 text-sm text-muted-foreground flex-wrap">
            <a
              href="https://chromewebstore.google.com/detail/%E7%BE%8E%E5%9B%BD%E5%9C%B0%E5%9D%80%E7%94%9F%E6%88%90%E5%99%A8/jnjplppoebjchnioelgfpjomdlchaonc"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors font-medium"
            >
              {tCommon("chromeExtension")}
            </a>
            <Link href="/" className="hover:text-foreground transition-colors">
              {tCommon("backHome")}
            </Link>
            <Link href="/disclaimer" className="hover:text-foreground transition-colors">
              {tCommon("disclaimer")}
            </Link>
            <Link href="/about" className="hover:text-foreground transition-colors">
              {tCommon("about")}
            </Link>
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              {tCommon("privacy")}
            </Link>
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
