import { AddressPage } from "@/components/address-page";

export const dynamic = "force-dynamic";

interface PageProps {
  searchParams: Promise<{ mode?: string; taxFree?: string }>;
}

export default async function RootPage({ searchParams }: PageProps) {
  const { mode, taxFree } = await searchParams;
  const addressMode = mode === "real" ? "real" : "virtual";
  const taxFreeOnly = taxFree === "1";

  return (
    <AddressPage mode={addressMode} taxFreeOnly={taxFreeOnly} />
  );
}
