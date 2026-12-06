import type { AddressRegion } from "./address-data";

export type RegionMeta = {
  id: AddressRegion;
  /** 仅 API 虚拟地址（无真实库、无美国州筛选等） */
  virtualOnly: boolean;
  /** 首页 URL 查询参数 `country=`，美国不传 */
  urlParam?: string;
  /** SEO 友好的独立页面路径（不含 locale 前缀） */
  routeSlug?: string;
  labelEn: string;
  labelZh: string;
};

/**
 * 展示顺序：与页脚国家链接区一致（不含首页），美国排首位便于默认可选。
 */
export const ADDRESS_REGIONS: RegionMeta[] = [
  {
    id: "us",
    virtualOnly: false,
    labelEn: "United States",
    labelZh: "美国",
  },
  {
    id: "ca",
    virtualOnly: true,
    urlParam: "ca",
    routeSlug: "canada-virtual-address",
    labelEn: "Canada",
    labelZh: "加拿大",
  },
  {
    id: "au",
    virtualOnly: true,
    urlParam: "au",
    routeSlug: "australia-virtual-address",
    labelEn: "Australia",
    labelZh: "澳大利亚",
  },
  {
    id: "jp",
    virtualOnly: true,
    urlParam: "jp",
    routeSlug: "japan-virtual-address",
    labelEn: "Japan",
    labelZh: "日本",
  },
  {
    id: "tw",
    virtualOnly: true,
    urlParam: "tw",
    routeSlug: "taiwan-virtual-address",
    labelEn: "Taiwan",
    labelZh: "台湾",
  },
  {
    id: "kr",
    virtualOnly: true,
    urlParam: "kr",
    routeSlug: "korea-virtual-address",
    labelEn: "South Korea",
    labelZh: "韩国",
  },
  {
    id: "hk",
    virtualOnly: true,
    urlParam: "hk",
    routeSlug: "hong-kong-virtual-address",
    labelEn: "Hong Kong",
    labelZh: "香港",
  },
  {
    id: "gb",
    virtualOnly: true,
    urlParam: "gb",
    routeSlug: "uk-virtual-address",
    labelEn: "United Kingdom",
    labelZh: "英国",
  },
  {
    id: "de",
    virtualOnly: true,
    urlParam: "de",
    routeSlug: "germany-virtual-address",
    labelEn: "Germany",
    labelZh: "德国",
  },
  {
    id: "sg",
    virtualOnly: true,
    urlParam: "sg",
    routeSlug: "singapore-virtual-address",
    labelEn: "Singapore",
    labelZh: "新加坡",
  },
  {
    id: "fr",
    virtualOnly: true,
    urlParam: "fr",
    routeSlug: "france-virtual-address",
    labelEn: "France",
    labelZh: "法国",
  },
  {
    id: "it",
    virtualOnly: true,
    urlParam: "it",
    routeSlug: "italy-virtual-address",
    labelEn: "Italy",
    labelZh: "意大利",
  },
  {
    id: "es",
    virtualOnly: true,
    urlParam: "es",
    routeSlug: "spain-virtual-address",
    labelEn: "Spain",
    labelZh: "西班牙",
  },
  {
    id: "nl",
    virtualOnly: true,
    urlParam: "nl",
    routeSlug: "netherlands-virtual-address",
    labelEn: "Netherlands",
    labelZh: "荷兰",
  },
  {
    id: "my",
    virtualOnly: true,
    urlParam: "my",
    routeSlug: "malaysia-virtual-address",
    labelEn: "Malaysia",
    labelZh: "马来西亚",
  },
  {
    id: "ru",
    virtualOnly: true,
    urlParam: "ru",
    routeSlug: "russia-virtual-address",
    labelEn: "Russia",
    labelZh: "俄罗斯",
  },
  {
    id: "cn",
    virtualOnly: true,
    urlParam: "cn",
    routeSlug: "china-virtual-address",
    labelEn: "China",
    labelZh: "中国",
  },
  {
    id: "th",
    virtualOnly: true,
    urlParam: "th",
    routeSlug: "thailand-virtual-address",
    labelEn: "Thailand",
    labelZh: "泰国",
  },
  {
    id: "ph",
    virtualOnly: true,
    urlParam: "ph",
    routeSlug: "philippines-virtual-address",
    labelEn: "Philippines",
    labelZh: "菲律宾",
  },
  {
    id: "ar",
    virtualOnly: true,
    urlParam: "ar",
    routeSlug: "argentina-virtual-address",
    labelEn: "Argentina",
    labelZh: "阿根廷",
  },
  {
    id: "tr",
    virtualOnly: true,
    urlParam: "tr",
    routeSlug: "turkey-virtual-address",
    labelEn: "Turkey",
    labelZh: "土耳其",
  },
  {
    id: "vn",
    virtualOnly: true,
    urlParam: "vn",
    routeSlug: "vietnam-virtual-address",
    labelEn: "Vietnam",
    labelZh: "越南",
  },
];

/** 页脚四列网格顺序（与常见竞品导航一致）；`home` 表示返回首页 */
export const FOOTER_COUNTRY_LINK_GRID: ("home" | AddressRegion)[][] = [
  ["home", "us", "ca", "au"],
  ["jp", "tw", "kr", "hk"],
  ["gb", "de", "sg", "fr"],
  ["it", "es", "nl", "my"],
  ["ru", "cn", "th", "ph"],
  ["ar", "tr", "vn"],
];

export const isVirtualOnlyRegion = (id: AddressRegion): boolean =>
  ADDRESS_REGIONS.find((r) => r.id === id)?.virtualOnly ?? false;

export const getRegionUrlParam = (id: AddressRegion): string | undefined =>
  ADDRESS_REGIONS.find((r) => r.id === id)?.urlParam;

export const getRegionRouteSlug = (id: AddressRegion): string | undefined =>
  ADDRESS_REGIONS.find((r) => r.id === id)?.routeSlug;

export const getRegionByRouteSlug = (
  slug: string
): AddressRegion | undefined =>
  ADDRESS_REGIONS.find((r) => r.routeSlug === slug)?.id;

export const getRegionMeta = (id: AddressRegion): RegionMeta | undefined =>
  ADDRESS_REGIONS.find((r) => r.id === id);

export const getRegionDisplayLabel = (
  id: AddressRegion,
  locale: string
): string => {
  const meta = getRegionMeta(id);
  if (!meta) return id;
  if (locale === "zh") return `${meta.labelZh} ${meta.labelEn}`;
  const code = meta.id.toUpperCase();
  return `${meta.labelEn} (${code})`;
};

export const getRegionShortLabel = (
  id: AddressRegion,
  locale: string
): string => {
  const meta = getRegionMeta(id);
  if (!meta) return id;
  return locale === "zh" ? meta.labelZh : meta.labelEn;
};
