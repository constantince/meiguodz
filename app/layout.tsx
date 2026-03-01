import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { TooltipProvider } from '@/components/ui/tooltip'
import './globals.css'

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const _jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
  title: {
    default: "美国地址生成器 - 免费在线生成美国真实地址与虚拟地址",
    template: "%s | 美国地址生成器",
  },
  description:
    "专业的美国地址生成工具，支持生成美国真实地址、虚拟地址及免税州地址（AK, DE, MT, NH, OR）。提供详细的街道、城市、州、邮编信息，适用于注册、测试等多种场景。",
  keywords: [
    "美国地址生成器",
    "美国地址生成",
    "美国免税州地址",
    "美国真实地址",
    "美国虚拟地址",
    "美国地址生成工具",
    "免税州地址生成",
  ],
  alternates: {
    canonical: "https://meiguodz.com",
  },
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "美国地址生成器 - 免费在线生成美国真实地址与虚拟地址",
    description:
      "专业的美国地址生成工具，支持生成美国真实地址、虚拟地址及免税州地址。提供详细的街道、城市、州、邮编信息。",
    type: "website",
    locale: "zh_CN",
    siteName: "美国地址生成器",
  },
  twitter: {
    card: "summary_large_image",
    title: "美国地址生成器 - 免费在线生成美国真实地址与虚拟地址",
    description:
      "专业的美国地址生成工具，支持生成美国真实地址、虚拟地址及免税州地址。",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className={`${_inter.variable} ${_jetbrainsMono.variable} font-sans antialiased`} suppressHydrationWarning>
        <TooltipProvider delayDuration={0} skipDelayDuration={0}>
          {children}
          <Analytics />
        </TooltipProvider>
      </body>
    </html>
  )
}
