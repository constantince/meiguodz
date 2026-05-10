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
 * 展示顺序即下拉顺序。新增国家/地区：在此追加、补全 messages、并在 address-page / address-server 接好数据。
 */
export const ADDRESS_REGIONS: RegionMeta[] = [
  {
    id: "us",
    virtualOnly: false,
    labelEn: "United States",
    labelZh: "美国",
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
    id: "de",
    virtualOnly: true,
    urlParam: "de",
    routeSlug: "germany-virtual-address",
    labelEn: "Germany",
    labelZh: "德国",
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
    id: "nl",
    virtualOnly: true,
    urlParam: "nl",
    routeSlug: "netherlands-virtual-address",
    labelEn: "Netherlands",
    labelZh: "荷兰",
  },
  {
    id: "es",
    virtualOnly: true,
    urlParam: "es",
    routeSlug: "spain-virtual-address",
    labelEn: "Spain",
    labelZh: "西班牙",
  },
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

/** 顶栏标题旁展示的国旗（emoji），与 AddressRegion 一一对应 */
export const REGION_FLAG_EMOJI: Record<AddressRegion, string> = {
  us: "🇺🇸",
  gb: "🇬🇧",
  ca: "🇨🇦",
  au: "🇦🇺",
  de: "🇩🇪",
  fr: "🇫🇷",
  nl: "🇳🇱",
  es: "🇪🇸",
};
