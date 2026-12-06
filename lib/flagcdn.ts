import type { AddressRegion } from "@/lib/address-data";

/** 公共旗帜 CDN：https://flagcdn.com（Flagpedia，可热链，无需 API Key） */
export const FLAGCDN_BASE = "https://flagcdn.com";

export const FLAGCDN_HEIGHTS = [20, 24, 40, 60, 80, 120, 240] as const;
export type FlagCdnHeight = (typeof FLAGCDN_HEIGHTS)[number];

/** 本站 `AddressRegion` 与 ISO 3166-1 alpha-2 一致，直接用于 FlagCDN 路径 */
export const regionToFlagIsoCode = (region: AddressRegion): string =>
  region.toLowerCase();

export const getFlagCdnUrl = (
  isoCode: string,
  options?: { height?: FlagCdnHeight; format?: "png" | "webp" }
): string => {
  const code = isoCode.toLowerCase();
  const height = options?.height ?? 20;
  const format = options?.format ?? "webp";
  return `${FLAGCDN_BASE}/h${height}/${code}.${format}`;
};

export const getFlagCdnRasterSources = (
  region: AddressRegion,
  height: FlagCdnHeight = 20,
  format: "png" | "webp" = "webp"
): { src: string; srcSet?: string; isoCode: string } => {
  const isoCode = regionToFlagIsoCode(region);
  const src = getFlagCdnUrl(isoCode, { height, format });
  const retinaHeight = height * 2;
  const hasRetina = (FLAGCDN_HEIGHTS as readonly number[]).includes(
    retinaHeight
  );
  const srcSet = hasRetina
    ? `${getFlagCdnUrl(isoCode, {
        height: retinaHeight as FlagCdnHeight,
        format,
      })} 2x`
    : undefined;
  return { src, srcSet, isoCode };
};