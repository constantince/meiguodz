import type { AddressCountryCode, AddressRegion } from "./address-data";

export const regionFromCountryCode = (
  countryCode?: AddressCountryCode
): AddressRegion => {
  if (!countryCode || countryCode === "US") return "us";
  if (countryCode === "GB") return "gb";
  return countryCode.toLowerCase() as AddressRegion;
};