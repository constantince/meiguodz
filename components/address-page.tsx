import { generateVirtualAddressServer, generateRealAddressServer } from "@/lib/address-server";
import { generateVirtualIdentityServer } from "@/lib/identity-data";
import { AddressPageClient } from "@/components/address-page-client";
import type { AddressMode } from "@/lib/address-data";

interface AddressPageProps {
  stateCode?: string;
  mode?: AddressMode;
  taxFreeOnly?: boolean;
}

export async function AddressPage({
  stateCode,
  mode = "virtual",
  taxFreeOnly = false,
}: AddressPageProps) {
  const [addressVirtual, addressReal, identity] = await Promise.all([
    generateVirtualAddressServer(stateCode, taxFreeOnly),
    generateRealAddressServer(stateCode, taxFreeOnly),
    generateVirtualIdentityServer(),
  ]);

  const initialState = stateCode ? stateCode.toLowerCase() : "any";

  return (
    <AddressPageClient
      addressVirtual={addressVirtual}
      addressReal={addressReal}
      identity={identity}
      initialState={initialState}
      initialMode={mode}
      initialTaxFree={taxFreeOnly}
    />
  );
}
