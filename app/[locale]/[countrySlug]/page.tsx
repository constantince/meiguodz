import type { Metadata } from "next";
import { redirect } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { AddressPage } from "@/components/address-page";
import type { AddressRegion } from "@/lib/address-data";
import {
  getRegionByRouteSlug,
  getRegionMeta,
} from "@/lib/address-regions";
import { getCountryPageContent } from "@/lib/country-page-content";

export const dynamic = "force-dynamic";

const BASE_URL = "https://meiguodz.com";

type Props = {
  params: Promise<{ locale: string; countrySlug: string }>;
  searchParams: Promise<{ city?: string; t?: string }>;
};

const getLocalePrefix = (locale: string) => (locale === "en" ? "/en" : "");

const getCountryUrl = (locale: string, slug: string) =>
  `${BASE_URL}${getLocalePrefix(locale)}/${slug}`;

const getCountryTitle = (locale: string, countryName: string) =>
  locale === "zh"
    ? `${countryName}虚拟地址生成器`
    : `${countryName} Virtual Address Generator`;

const getCountryDescription = (locale: string, countryName: string) =>
  locale === "zh"
    ? `在线生成${countryName}虚拟地址、随机虚拟身份、电话、邮箱和出生日期，适合开发测试、表单演示和隐私友好的样本数据。`
    : `Generate ${countryName} virtual addresses with random identity details, phone, email, and date of birth for development, QA, demos, and privacy-friendly sample data.`;

const getCountryStructuredData = ({
  locale,
  countryName,
  countryCode,
  canonicalUrl,
  title,
  description,
  faqItems,
}: {
  locale: string;
  countryName: string;
  countryCode: string;
  canonicalUrl: string;
  title: string;
  description: string;
  faqItems: { q: string; a: string }[];
}) => {
  const isZh = locale === "zh";
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: title,
      url: canonicalUrl,
      description,
      inLanguage: isZh ? "zh-CN" : "en",
      about: {
        "@type": "Country",
        name: countryName,
      },
      mainEntity: {
        "@type": "Service",
        name: isZh
          ? `${countryName}虚拟地址与虚拟身份生成`
          : `${countryName} virtual address and identity generator`,
        serviceType: "Virtual address sample generation",
        areaServed: {
          "@type": "Country",
          name: countryName,
          identifier: countryCode,
        },
        description,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: isZh ? "首页" : "Home",
          item: `${BASE_URL}${getLocalePrefix(locale) || "/"}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: countryName,
          item: canonicalUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ];
};

const resolveCountryPage = (countrySlug: string) => {
  const region = getRegionByRouteSlug(countrySlug);
  if (!region || region === "us") return null;
  const meta = getRegionMeta(region);
  if (!meta?.routeSlug) return null;
  return { region, meta, routeSlug: meta.routeSlug };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, countrySlug } = await params;
  const resolved = resolveCountryPage(countrySlug);
  if (!resolved) return {};

  const countryName =
    locale === "zh" ? resolved.meta.labelZh : resolved.meta.labelEn;
  const content = getCountryPageContent(resolved.region, locale);
  const title = getCountryTitle(locale, countryName);
  const description =
    content?.metaDescription ?? getCountryDescription(locale, countryName);
  const canonicalUrl = getCountryUrl(locale, resolved.routeSlug);
  const zhUrl = getCountryUrl("zh", resolved.routeSlug);
  const enUrl = getCountryUrl("en", resolved.routeSlug);

  return {
    title,
    description,
    keywords: [
      `${countryName}虚拟地址`,
      `${countryName}地址生成器`,
      `${resolved.meta.labelEn} virtual address`,
      `${resolved.meta.labelEn} address generator`,
    ],
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "zh-CN": zhUrl,
        en: enUrl,
        "x-default": zhUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: "website",
      locale: locale === "zh" ? "zh_CN" : "en_US",
      alternateLocale: locale === "zh" ? ["en_US"] : ["zh_CN"],
      siteName: locale === "zh" ? "虚拟地址与身份生成" : "Virtual Address & Identity",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
  };
}

export default async function CountryVirtualAddressPage({
  params,
  searchParams,
}: Props) {
  const { locale, countrySlug } = await params;
  const { city } = await searchParams;
  const resolved = resolveCountryPage(countrySlug);

  if (!resolved) {
    redirect({
      href: "/",
      locale: locale as (typeof routing.locales)[number],
    });
    return null;
  }

  const countryName =
    locale === "zh" ? resolved.meta.labelZh : resolved.meta.labelEn;
  const content = getCountryPageContent(resolved.region, locale);
  const title = getCountryTitle(locale, countryName);
  const description =
    content?.metaDescription ?? getCountryDescription(locale, countryName);
  const canonicalUrl = getCountryUrl(locale, resolved.routeSlug);
  const structuredData = getCountryStructuredData({
    locale,
    countryName,
    countryCode: resolved.meta.id.toUpperCase(),
    canonicalUrl,
    title,
    description,
    faqItems: content?.faqs ?? [],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <AddressPage
        locale={locale}
        mode="virtual"
        addressRegion={resolved.region as AddressRegion}
        cityId={city?.trim().toLowerCase()}
      />
    </>
  );
}
