import {
  generateVirtualAddressServer,
  generateRealAddressServer,
  generateRegionalVirtualBundle,
} from "@/lib/address-server";
import { generateVirtualIdentityServer } from "@/lib/identity-data";
import { AddressPageClient } from "@/components/address-page-client";
import type { AddressMode, AddressRegion, USState } from "@/lib/address-data";
import { TAX_FREE_STATES, US_STATES } from "@/lib/address-data";
import { getTranslations } from "next-intl/server";
import { US_STATE_SPOTLIGHT } from "@/lib/us-state-page-content";
import { generateVirtualCreditCard } from "@/lib/virtual-credit-card";
import { getCountryPageContent } from "@/lib/country-page-content";
import { attachIdentityAccountExtras } from "@/lib/identity-account-extras";

interface AddressPageProps {
  locale: string;
  stateCode?: string;
  mode?: AddressMode;
  taxFreeOnly?: boolean;
  /** 首页：英国虚拟地址；州落地页固定为 us */
  addressRegion?: AddressRegion;
  cityId?: string;
}

export async function AddressPage({
  locale,
  stateCode,
  mode = "virtual",
  taxFreeOnly = false,
  addressRegion = "us",
  cityId,
}: AddressPageProps) {
  const region: AddressRegion = stateCode ? "us" : addressRegion;

  let addressVirtual: Awaited<ReturnType<typeof generateVirtualAddressServer>>;
  let addressReal: Awaited<ReturnType<typeof generateRealAddressServer>>;
  let identity: Awaited<ReturnType<typeof generateVirtualIdentityServer>>;

  if (region !== "us") {
    const [regional, realUs] = await Promise.all([
      generateRegionalVirtualBundle(region, { cityId }),
      generateRealAddressServer(undefined, false),
    ]);
    addressVirtual = regional.address;
    addressReal = realUs;
    identity = regional.identity;
  } else {
    const [v, r, id] = await Promise.all([
      generateVirtualAddressServer(stateCode, taxFreeOnly, cityId),
      generateRealAddressServer(stateCode, taxFreeOnly),
      generateVirtualIdentityServer(),
    ]);
    addressVirtual = v;
    addressReal = r;
    identity = id;
  }

  const identityWithExtras = attachIdentityAccountExtras(identity);
  const virtualCreditCard = generateVirtualCreditCard(identityWithExtras);

  const initialState = stateCode ? stateCode.toLowerCase() : "any";
  const clientMode: AddressMode = region === "us" ? mode : "virtual";

  let headerTitle: string | undefined;
  let headerSubtitle: string | undefined;
  let stateSpotlight: string | undefined;
  let stateSpotlightTitle: string | undefined;
  let stateSpotlightWikiHref: string | undefined;
  const countryContent = getCountryPageContent(region, locale);

  if (stateCode) {
    const meta = US_STATES.find((s) => s.value === stateCode);
    if (meta) {
      const loc = locale === "zh" ? "zh" : "en";
      const name = loc === "zh" ? meta.labelZh : meta.label;
      const tState = await getTranslations({ locale, namespace: "statePage" });
      headerTitle = tState("headerTitle", { state: name });
      const taxFree = TAX_FREE_STATES.includes(stateCode as USState);
      headerSubtitle = taxFree
        ? tState("headerSubtitleTaxFree", { state: name })
        : tState("headerSubtitle", { state: name });
      stateSpotlightTitle = tState("spotlightTitle", { state: name });
      const entry = US_STATE_SPOTLIGHT[stateCode as USState];
      stateSpotlight = loc === "zh" ? entry.zh : entry.en;
      stateSpotlightWikiHref =
        loc === "zh" ? entry.wikipediaZh : entry.wikipediaEn;
    }
  }

  return (
    <AddressPageClient
      locale={locale}
      addressVirtual={addressVirtual}
      addressReal={addressReal}
      identity={identityWithExtras}
      initialCityId={cityId}
      virtualCreditCard={virtualCreditCard}
      initialState={initialState}
      initialMode={clientMode}
      initialTaxFree={taxFreeOnly}
      addressRegion={region}
      hideRegionSelector={Boolean(stateCode)}
      headerTitle={headerTitle}
      headerSubtitle={headerSubtitle}
      stateIntroOnly={Boolean(stateSpotlight)}
      stateSpotlight={stateSpotlight}
      stateSpotlightTitle={stateSpotlightTitle}
      stateSpotlightWikiHref={stateSpotlightWikiHref}
      countryContent={countryContent}
    />
  );
}
