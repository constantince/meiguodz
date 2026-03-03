import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import { HeaderBranding } from "@/components/header-branding";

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

export default function PulldataPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-2xl px-6 py-5">
          <HeaderBranding
            title="美国地址生成器"
            subtitle="数据拉取管理 - 定时任务控制台"
          />
        </div>
      </header>

      <main className="mx-auto max-w-2xl w-full px-6 py-10 flex-1">
        <PulldataPanel />
      </main>

      <footer className="border-t border-border mt-auto">
        <div className="mx-auto max-w-2xl px-6 py-6 text-center">
          <div className="flex justify-center gap-6 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              返回首页
            </Link>
            <Link href="/disclaimer" className="hover:text-foreground transition-colors">
              声明
            </Link>
            <Link href="/about" className="hover:text-foreground transition-colors">
              关于本站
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
