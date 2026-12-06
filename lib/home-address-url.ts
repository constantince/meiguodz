import type { AddressMode, AddressRegion } from "./address-data";
import { getRegionRouteSlug } from "./address-regions";

/**
 * 首页：切换国家/地区并带上时间戳，触发服务端重新随机生成地址。
 * - 选非美国：跳转到 SEO 友好的国家路径 + t
 * - 选美国：默认仅 t（虚拟）；若 preserveUsQuery 则保留当前 URL 的 mode / taxFree
 */
export const buildHomeAddressReloadUrl = (options: {
  locale: string;
  targetRegion: AddressRegion;
  /** 仅当目标为美国且希望保留当前首页上的虚拟/真实、免税选项时为 true */
  preserveUsQuery?: boolean;
  currentMode?: AddressMode;
  currentTaxFree?: boolean;
}): string => {
  const base = options.locale === "zh" ? "/" : `/${options.locale}`;
  const params = new URLSearchParams();

  const routeSlug = getRegionRouteSlug(options.targetRegion);
  if (routeSlug) {
    params.set("t", String(Date.now()));
    const prefix = options.locale === "zh" ? "" : `/${options.locale}`;
    return `${prefix}/${routeSlug}?${params.toString()}`;
  }

  if (options.preserveUsQuery) {
    if (options.currentMode === "real") params.set("mode", "real");
    if (options.currentTaxFree) params.set("taxFree", "1");
  }
  params.set("t", String(Date.now()));
  return `${base}?${params.toString()}`;
};

export const buildGenerateUrl = (
  locale: string,
  state: string,
  mode: AddressMode,
  taxFreeOnly: boolean,
  addressRegion: AddressRegion,
  cityId?: string
): string => {
  const params = new URLSearchParams();
  const routeSlug = getRegionRouteSlug(addressRegion);
  if (cityId?.trim()) params.set("city", cityId.trim().toLowerCase());
  if (routeSlug) {
    params.set("t", String(Date.now()));
    const prefix = locale === "zh" ? "" : `/${locale}`;
    return `${prefix}/${routeSlug}?${params.toString()}`;
  }
  if (mode === "real") params.set("mode", "real");
  if (taxFreeOnly) params.set("taxFree", "1");
  if (state === "any") params.set("t", String(Date.now()));
  const path = state === "any" ? "" : `/us/${state.toLowerCase()}`;
  const base = locale === "zh" ? path || "/" : `/${locale}${path}`;
  const query = params.toString();
  if (!query && (base === "/" || base === `/${locale}`)) {
    return `${base}?t=${Date.now()}`;
  }
  return query ? `${base}?${query}` : base;
};
