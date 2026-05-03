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
  name: "US Real Address Generator",
  operatingSystem: "Web",
  applicationCategory: "UtilitiesApplication",
  description:
    "Generate 100% valid, random US residential addresses for all 50 states. Real data for testing and registration.",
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
    "Real Residential Data",
    "All 50 US States Supported",
    "One-click Copy to Clipboard",
    "Privacy Focused",
  ],
};

const GA_MEASUREMENT_ID = "G-ZMSW40FW7C";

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
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", sizes: "48x48" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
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
