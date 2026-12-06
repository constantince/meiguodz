import { AddressPage } from "@/components/address-page";
import type { AddressRegion } from "@/lib/address-data";
import { ADDRESS_REGIONS, getRegionRouteSlug } from "@/lib/address-regions";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    mode?: string;
    taxFree?: string;
    country?: string;
    city?: string;
  }>;
}

export default async function LocaleRootPage({
  params,
  searchParams,
}: PageProps) {
  const sp = await searchParams;
  const { mode, taxFree, country, city } = sp;
  const countryParam = country?.toLowerCase();
  const addressRegion =
    ADDRESS_REGIONS.some((region) => region.id === countryParam)
      ? (countryParam as AddressRegion)
      : "us";
  const routeSlug = getRegionRouteSlug(addressRegion);
  if (routeSlug) {
    const { locale } = await params;
    const prefix = locale === "zh" ? "" : `/${locale}`;
    redirect(`${prefix}/${routeSlug}`);
  }
  const addressMode = mode === "real" ? "real" : "virtual";
  const taxFreeOnly = taxFree === "1";

  return (
    <AddressPage
      locale={(await params).locale}
      mode={addressMode}
      taxFreeOnly={taxFreeOnly}
      addressRegion={addressRegion}
      cityId={city?.trim().toLowerCase()}
    />
  );
}
