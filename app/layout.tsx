import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://yourdomain.com"), // 需要替换为实际域名
  title: {
    default: "美国地址生成器 - 免费生成美国地址和免税州地址",
    template: "%s | 美国地址生成器",
  },
  description:
    "专业的美国地址生成器，支持生成虚拟地址、真实地址和美国免税州地址。快速生成美国地址、加拿大地址，适用于各种场景。一键复制地址信息，简单易用。",
  keywords: [
    "美国地址生成",
    "美国地址生成器",
    "美国地址",
    "美国免税州地址",
    "美国虚拟地址",
    "美国真实地址",
    "加拿大地址生成",
    "地址生成工具",
  ],
  authors: [{ name: "US Address Generator" }],
  creator: "US Address Generator",
  publisher: "US Address Generator",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "美国地址生成器 - 免费生成美国地址和免税州地址",
    description:
      "专业的美国地址生成器，支持生成虚拟地址、真实地址和美国免税州地址。快速生成美国地址、加拿大地址，适用于各种场景。",
    url: "https://yourdomain.com", // 需要替换为实际域名
    siteName: "美国地址生成器",
    locale: "zh_CN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "美国地址生成器 - 免费生成美国地址和免税州地址",
    description:
      "专业的美国地址生成器，支持生成虚拟地址、真实地址和美国免税州地址",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://yourdomain.com", // 需要替换为实际域名
  },
  verification: {
    // 如果需要 Google Search Console 验证，可以添加
    // google: 'your-google-verification-code',
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
  themeColor: "#5bb254",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
