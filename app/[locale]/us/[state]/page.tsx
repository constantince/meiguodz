import { redirect } from "@/i18n/navigation";
import type { Metadata } from "next";
import { AddressPage } from "@/components/address-page";
import { US_STATES, type USState } from "@/lib/address-data";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { US_STATE_SPOTLIGHT } from "@/lib/us-state-page-content";

export const dynamic = "force-dynamic";

const BASE_URL = "https://meiguodz.com";
const VALID_STATES = new Set(US_STATES.map((s) => s.value.toLowerCase()));

type Props = {
  params: Promise<{ locale: string; state: string }>;
  searchParams: Promise<{ mode?: string; taxFree?: string; city?: string }>;
};

const getStateMeta = (stateLower: string) =>
  US_STATES.find((s) => s.value.toLowerCase() === stateLower);

const getLocalePrefix = (locale: string) => (locale === "en" ? "/en" : "");

const getStateUrl = (locale: string, stateLower: string) =>
  `${BASE_URL}${getLocalePrefix(locale)}/us/${stateLower}`;

const getStateName = (
  locale: string,
  stateMeta: NonNullable<ReturnType<typeof getStateMeta>>
) => (locale === "zh" ? stateMeta.labelZh : stateMeta.label);

const getStateDescription = (locale: string, stateCode: USState, base: string) => {
  const spotlight = US_STATE_SPOTLIGHT[stateCode];
  const spotlightText = locale === "zh" ? spotlight.zh : spotlight.en;
  const summary = spotlightText.replace(/\s+/g, " ").slice(0, 110);

  return `${base} ${summary}`;
};

const getStateStructuredData = ({
  locale,
  stateCode,
  stateName,
  canonicalUrl,
  title,
  description,
}: {
  locale: string;
  stateCode: USState;
  stateName: string;
  canonicalUrl: string;
  title: string;
  description: string;
}) => {
  const isZh = locale === "zh";
  const spotlight = US_STATE_SPOTLIGHT[stateCode];
  const serviceName = isZh
    ? `${stateName}虚拟地址与真实地址样本生成`
    : `${stateName} virtual and real sample address generator`;
  const breadcrumbHomeName = isZh ? "首页" : "Home";

  return [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: title,
      url: canonicalUrl,
      description,
      inLanguage: isZh ? "zh-CN" : "en",
      about: {
        "@type": "Place",
        name: stateName,
        address: {
          "@type": "PostalAddress",
          addressCountry: "US",
          addressRegion: stateCode,
        },
      },
      mainEntity: {
        "@type": "Service",
        name: serviceName,
        serviceType: "Address sample generation",
        areaServed: {
          "@type": "State",
          name: stateName,
          addressCountry: "US",
        },
        description: isZh ? spotlight.zh : spotlight.en,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: breadcrumbHomeName,
          item: `${BASE_URL}${getLocalePrefix(locale) || "/"}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: stateName,
          item: canonicalUrl,
        },
      ],
    },
  ];
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, state } = await params;
  const stateLower = state.toLowerCase();
  if (!VALID_STATES.has(stateLower)) return {};

  const stateMeta = getStateMeta(stateLower);
  if (!stateMeta) return {};

  const name = getStateName(locale, stateMeta);

  const t = await getTranslations({ locale, namespace: "statePage" });
  const title = t("metaTitle", { state: name });
  const stateCode = stateMeta.value as USState;
  const description = getStateDescription(
    locale,
    stateCode,
    t("metaDescription", { state: name })
  );
  const canonicalUrl = getStateUrl(locale, stateLower);
  const zhUrl = getStateUrl("zh", stateLower);
  const enUrl = getStateUrl("en", stateLower);

  return {
    title,
    description,
    keywords: [
      `${name}虚拟地址`,
      `${name}真实地址`,
      `${name}地址生成器`,
      `${stateMeta.label} virtual address`,
      `${stateMeta.label} real address`,
      `${stateMeta.label} address generator`,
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

export default async function UsStatePage({ params, searchParams }: Props) {
  const { locale, state: stateParam } = await params;
  const { mode, taxFree, city } = await searchParams;

  const stateLower = stateParam.toLowerCase();
  if (!VALID_STATES.has(stateLower)) {
    redirect({
      href: "/",
      locale: locale as (typeof routing.locales)[number],
    });
  }

  const stateCode = stateLower.toUpperCase() as USState;
  const addressMode = mode === "real" ? "real" : "virtual";
  const taxFreeOnly = taxFree === "1";
  const stateMeta = getStateMeta(stateLower);
  const stateName = stateMeta ? getStateName(locale, stateMeta) : stateCode;
  const t = await getTranslations({ locale, namespace: "statePage" });
  const title = t("metaTitle", { state: stateName });
  const description = getStateDescription(
    locale,
    stateCode,
    t("metaDescription", { state: stateName })
  );
  const canonicalUrl = getStateUrl(locale, stateLower);
  const structuredData = getStateStructuredData({
    locale,
    stateCode,
    stateName,
    canonicalUrl,
    title,
    description,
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
        stateCode={stateCode}
        mode={addressMode}
        taxFreeOnly={taxFreeOnly}
        cityId={city?.trim().toLowerCase()}
      />
    </>
  );
}
