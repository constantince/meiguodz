import type { AddressRegion, GeneratedAddress } from "./address-data";

export type AddressLocaleGuideRow = {
  key: string;
  labelZh: string;
  labelEn: string;
  value: string;
};

export type AddressLocaleGuide = {
  rows: AddressLocaleGuideRow[];
  formattedLocal: string;
  formattedWestern: string;
};

const GUIDE_REGIONS = new Set<AddressRegion>([
  "jp",
  "kr",
  "de",
  "fr",
  "tw",
  "cn",
  "hk",
  "th",
  "vn",
  "ru",
  "it",
  "es",
]);

const row = (
  key: string,
  labelZh: string,
  labelEn: string,
  value: string
): AddressLocaleGuideRow => ({
  key,
  labelZh,
  labelEn,
  value: value.trim() || "—",
});

export const regionSupportsLocaleGuide = (region: AddressRegion): boolean =>
  GUIDE_REGIONS.has(region);

export const buildAddressLocaleGuide = (
  region: AddressRegion,
  address: GeneratedAddress
): AddressLocaleGuide | undefined => {
  if (!regionSupportsLocaleGuide(region)) return undefined;

  const { street, city, state, zipCode, fullAddress } = address;
  const postal = zipCode || "—";

  const rows: AddressLocaleGuideRow[] = [
    row("street", "街道 / 门牌", "Street / building", street),
    row("city", "市区町村 / 城市", "City / ward", city),
    row("admin", "都道府县 / 省州", "State / prefecture / region", state),
    row("postal", "邮政编码", "Postal code", postal),
  ];

  let formattedLocal = fullAddress;
  let formattedWestern = fullAddress;

  switch (region) {
    case "jp":
      formattedLocal = `〒${postal}\n${state}\n${city}\n${street}`;
      formattedWestern = `${street}, ${city}, ${state} ${postal}, Japan`;
      rows[0].labelZh = "番地 / 街道";
      break;
    case "kr":
      formattedLocal = `${state} ${city}\n${street}\n${postal}`;
      formattedWestern = `${street}, ${city}, ${state} ${postal}, South Korea`;
      break;
    case "de":
      formattedLocal = `${street}\n${postal} ${city}\n${state}`;
      formattedWestern = `${street}, ${postal} ${city}, Germany`;
      break;
    case "fr":
      formattedLocal = `${street}\n${postal} ${city}\n${state}`;
      formattedWestern = `${street}, ${postal} ${city}, France`;
      break;
    case "tw":
    case "cn":
      formattedLocal = `${state} ${city}\n${street}\n${postal}`;
      formattedWestern = `${street}, ${city}, ${state} ${postal}`;
      break;
    case "hk":
      formattedLocal = `${street}\n${city}\n${state}\nHong Kong`;
      formattedWestern = `${street}, ${city}, Hong Kong`;
      break;
    default:
      formattedLocal = `${street}\n${city}, ${state}\n${postal}`;
      formattedWestern = fullAddress;
  }

  return {
    rows,
    formattedLocal: formattedLocal.trim(),
    formattedWestern: formattedWestern.trim(),
  };
};

export const attachAddressLocaleGuide = (
  region: AddressRegion,
  address: GeneratedAddress
): GeneratedAddress => {
  const localeGuide = buildAddressLocaleGuide(region, address);
  if (!localeGuide) return address;
  return { ...address, localeGuide };
};