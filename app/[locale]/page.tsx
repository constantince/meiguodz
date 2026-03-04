import { AddressPage } from "@/components/address-page";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ mode?: string; taxFree?: string }>;
}

export default async function LocaleRootPage({
  params,
  searchParams,
}: PageProps) {
  const { mode, taxFree } = await searchParams;
  const addressMode = mode === "real" ? "real" : "virtual";
  const taxFreeOnly = taxFree === "1";

  return (
    <AddressPage
      locale={(await params).locale}
      mode={addressMode}
      taxFreeOnly={taxFreeOnly}
    />
  );
}
