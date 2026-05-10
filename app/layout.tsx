import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { headers } from "next/headers";
import "./globals.css";

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const _jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

const JSON_LD_SOFTWARE_APP = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "虚拟地址与身份生成器",
  alternateName: "Virtual Address & Identity Generator",
  operatingSystem: "Web",
  applicationCategory: "UtilitiesApplication",
  description:
    "在线生成虚拟地址与虚拟身份，支持多国/地区格式；可选真实地址样本（如美国各州）用于测试与表单演练。",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    ratingCount: "1250",
  },
  featureList: [
    "虚拟地址生成",
    "虚拟身份生成",
    "多国/地区格式",
    "可选真实地址对照（含美国各州等）",
    "一键复制",
  ],
};

const GA_MEASUREMENT_ID = "G-ZMSW40FW7C";

export const metadata: Metadata = {
  title: {
    default: "虚拟地址生成器 - 虚拟地址与虚拟身份在线生成",
    template: "%s | 虚拟地址与身份生成",
  },
  description:
    "专注虚拟地址生成与虚拟身份生成：支持多国/地区格式与一键复制；在支持范围内可提供真实地址样本（如美国各州、免税州）用于测试与表单演练。",
  keywords: [
    "虚拟地址生成",
    "虚拟身份生成",
    "虚拟地址生成器",
    "虚拟身份生成器",
    "在线虚拟地址",
    "测试用虚拟地址",
    "随机虚拟身份",
    "多国地址生成",
    "Virtual address generator",
    "Virtual identity generator",
  ],
  alternates: {
    canonical: "https://meiguodz.com",
  },
  generator: "v0.app",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-128x128.png", sizes: "128x128", type: "image/png" },
      { url: "/favicon.ico", sizes: "48x48" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "虚拟地址生成器 - 虚拟地址与虚拟身份在线生成",
    description:
      "虚拟地址生成、虚拟身份生成；多国/地区格式，可选真实地址样本。适用于开发测试、表单与隐私友好的演示场景。",
    type: "website",
    locale: "zh_CN",
    siteName: "虚拟地址与身份生成",
  },
  twitter: {
    card: "summary_large_image",
    title: "虚拟地址生成器 - 虚拟地址与虚拟身份在线生成",
    description:
      "虚拟地址生成、虚拟身份生成；多国/地区格式，可选真实地址样本，一键复制。",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const locale = headersList.get("x-next-intl-locale") || "zh";
  const lang = locale === "zh" ? "zh-CN" : "en";
  const messages = await getMessages();

  return (
    <html lang={lang} suppressHydrationWarning>
      <body
        className={`${_inter.variable} ${_jetbrainsMono.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(JSON_LD_SOFTWARE_APP),
          }}
        />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem={false}
          >
            <TooltipProvider delayDuration={0} skipDelayDuration={0}>
              {children}
              <Analytics />
            </TooltipProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
