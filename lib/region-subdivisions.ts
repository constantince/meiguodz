import type { AddressRegion } from "./address-data";

export type RegionSubdivision = {
  code: string;
  labelEn: string;
  labelZh: string;
};

/** 各国一级行政区（虚拟地址随机用）；美国由 US_STATES 单独处理 */
export const REGION_SUBDIVISIONS: Record<
  Exclude<AddressRegion, "us">,
  RegionSubdivision[]
> = {
  jp: [
    { code: "13", labelEn: "Tokyo", labelZh: "东京都" },
    { code: "27", labelEn: "Osaka", labelZh: "大阪府" },
    { code: "23", labelEn: "Aichi", labelZh: "爱知县" },
    { code: "40", labelEn: "Fukuoka", labelZh: "福冈县" },
    { code: "01", labelEn: "Hokkaido", labelZh: "北海道" },
  ],
  gb: [
    { code: "ENG", labelEn: "England", labelZh: "英格兰" },
    { code: "SCT", labelEn: "Scotland", labelZh: "苏格兰" },
    { code: "WLS", labelEn: "Wales", labelZh: "威尔士" },
    { code: "NIR", labelEn: "Northern Ireland", labelZh: "北爱尔兰" },
  ],
  it: [
    { code: "RM", labelEn: "Lazio", labelZh: "拉齐奥" },
    { code: "MI", labelEn: "Lombardy", labelZh: "伦巴第" },
    { code: "TO", labelEn: "Piedmont", labelZh: "皮埃蒙特" },
    { code: "VE", labelEn: "Veneto", labelZh: "威尼托" },
    { code: "NA", labelEn: "Campania", labelZh: "坎帕尼亚" },
  ],
  ru: [
    { code: "MOW", labelEn: "Moscow", labelZh: "莫斯科" },
    { code: "SPE", labelEn: "Saint Petersburg", labelZh: "圣彼得堡" },
    { code: "SVE", labelEn: "Sverdlovsk Oblast", labelZh: "斯维尔德洛夫斯克州" },
    { code: "ROS", labelEn: "Rostov Oblast", labelZh: "罗斯托夫州" },
  ],
  ar: [
    { code: "C", labelEn: "Buenos Aires (City)", labelZh: "布宜诺斯艾利斯市" },
    { code: "B", labelEn: "Buenos Aires Province", labelZh: "布宜诺斯艾利斯省" },
    { code: "X", labelEn: "Cordoba", labelZh: "科尔多瓦省" },
    { code: "M", labelEn: "Mendoza", labelZh: "门多萨省" },
  ],
  tw: [
    { code: "TPE", labelEn: "Taipei City", labelZh: "台北市" },
    { code: "NWT", labelEn: "New Taipei City", labelZh: "新北市" },
    { code: "TXG", labelEn: "Taichung City", labelZh: "台中市" },
    { code: "KHH", labelEn: "Kaohsiung City", labelZh: "高雄市" },
  ],
  cn: [
    { code: "BJ", labelEn: "Beijing", labelZh: "北京市" },
    { code: "SH", labelEn: "Shanghai", labelZh: "上海市" },
    { code: "GD", labelEn: "Guangdong", labelZh: "广东省" },
    { code: "ZJ", labelEn: "Zhejiang", labelZh: "浙江省" },
    { code: "SC", labelEn: "Sichuan", labelZh: "四川省" },
  ],
  tr: [
    { code: "34", labelEn: "Istanbul", labelZh: "伊斯坦布尔" },
    { code: "06", labelEn: "Ankara", labelZh: "安卡拉" },
    { code: "35", labelEn: "Izmir", labelZh: "伊兹密尔" },
    { code: "07", labelEn: "Antalya", labelZh: "安塔利亚" },
  ],
  ca: [
    { code: "ON", labelEn: "Ontario", labelZh: "安大略省" },
    { code: "QC", labelEn: "Quebec", labelZh: "魁北克省" },
    { code: "BC", labelEn: "British Columbia", labelZh: "不列颠哥伦比亚省" },
    { code: "AB", labelEn: "Alberta", labelZh: "艾伯塔省" },
  ],
  kr: [
    { code: "11", labelEn: "Seoul", labelZh: "首尔特别市" },
    { code: "26", labelEn: "Busan", labelZh: "釜山广域市" },
    { code: "41", labelEn: "Gyeonggi", labelZh: "京畿道" },
    { code: "28", labelEn: "Incheon", labelZh: "仁川广域市" },
  ],
  sg: [],
  nl: [
    { code: "NH", labelEn: "North Holland", labelZh: "北荷兰省" },
    { code: "ZH", labelEn: "South Holland", labelZh: "南荷兰省" },
    { code: "UT", labelEn: "Utrecht", labelZh: "乌得勒支省" },
    { code: "NB", labelEn: "North Brabant", labelZh: "北布拉班特省" },
  ],
  th: [
    { code: "10", labelEn: "Bangkok", labelZh: "曼谷" },
    { code: "50", labelEn: "Chiang Mai", labelZh: "清迈府" },
    { code: "83", labelEn: "Phuket", labelZh: "普吉府" },
    { code: "20", labelEn: "Chon Buri", labelZh: "春武里府" },
  ],
  vn: [
    { code: "HN", labelEn: "Hanoi", labelZh: "河内市" },
    { code: "SG", labelEn: "Ho Chi Minh City", labelZh: "胡志明市" },
    { code: "DN", labelEn: "Da Nang", labelZh: "岘港市" },
    { code: "HP", labelEn: "Hai Phong", labelZh: "海防市" },
  ],
  au: [
    { code: "NSW", labelEn: "New South Wales", labelZh: "新南威尔士州" },
    { code: "VIC", labelEn: "Victoria", labelZh: "维多利亚州" },
    { code: "QLD", labelEn: "Queensland", labelZh: "昆士兰州" },
    { code: "WA", labelEn: "Western Australia", labelZh: "西澳大利亚州" },
  ],
  hk: [
    { code: "HKI", labelEn: "Hong Kong Island", labelZh: "香港岛" },
    { code: "KLN", labelEn: "Kowloon", labelZh: "九龙" },
    { code: "NT", labelEn: "New Territories", labelZh: "新界" },
  ],
  fr: [
    { code: "IDF", labelEn: "Ile-de-France", labelZh: "法兰西岛" },
    { code: "ARA", labelEn: "Auvergne-Rhone-Alpes", labelZh: "奥弗涅-罗讷-阿尔卑斯" },
    { code: "PAC", labelEn: "Provence-Alpes-Cote d'Azur", labelZh: "普罗旺斯-阿尔卑斯-蓝色海岸" },
    { code: "NAQ", labelEn: "Nouvelle-Aquitaine", labelZh: "新阿基坦" },
  ],
  my: [
    { code: "14", labelEn: "Kuala Lumpur", labelZh: "吉隆坡联邦直辖区" },
    { code: "10", labelEn: "Selangor", labelZh: "雪兰莪" },
    { code: "07", labelEn: "Penang", labelZh: "槟城" },
    { code: "01", labelEn: "Johor", labelZh: "柔佛" },
  ],
  ph: [
    { code: "NCR", labelEn: "Metro Manila", labelZh: "马尼拉大都会" },
    { code: "CEB", labelEn: "Cebu", labelZh: "宿务" },
    { code: "DAV", labelEn: "Davao", labelZh: "达沃" },
    { code: "CAL", labelEn: "Calabarzon", labelZh: "卡拉巴松" },
  ],
  de: [
    { code: "BE", labelEn: "Berlin", labelZh: "柏林" },
    { code: "BY", labelEn: "Bavaria", labelZh: "巴伐利亚" },
    { code: "NW", labelEn: "North Rhine-Westphalia", labelZh: "北莱茵-威斯特法伦" },
    { code: "HH", labelEn: "Hamburg", labelZh: "汉堡" },
  ],
  es: [
    { code: "MD", labelEn: "Community of Madrid", labelZh: "马德里自治区" },
    { code: "CT", labelEn: "Catalonia", labelZh: "加泰罗尼亚" },
    { code: "AN", labelEn: "Andalusia", labelZh: "安达卢西亚" },
    { code: "VC", labelEn: "Valencian Community", labelZh: "瓦伦西亚自治区" },
  ],
};

export type SubdivisionFieldKind =
  | "usState"
  | "province"
  | "prefecture"
  | "county"
  | "district"
  | "region"
  | "none";

export const REGION_SUBDIVISION_FIELD_KIND: Record<
  AddressRegion,
  SubdivisionFieldKind
> = {
  us: "usState",
  ca: "province",
  au: "usState",
  cn: "province",
  jp: "prefecture",
  kr: "province",
  tw: "province",
  hk: "district",
  sg: "none",
  gb: "county",
  de: "province",
  fr: "region",
  es: "province",
  it: "province",
  nl: "province",
  my: "province",
  th: "province",
  vn: "province",
  ph: "province",
  ru: "province",
  ar: "province",
  tr: "province",
};

const normalize = (value: string) => value.trim().toLowerCase();

export const pickRandomSubdivision = (
  region: Exclude<AddressRegion, "us">
): RegionSubdivision | undefined => {
  const list = REGION_SUBDIVISIONS[region];
  if (!list.length) return undefined;
  return list[Math.floor(Math.random() * list.length)];
};

export const matchSubdivision = (
  region: Exclude<AddressRegion, "us">,
  name: string
): RegionSubdivision | undefined => {
  const needle = normalize(name);
  if (!needle) return undefined;
  return REGION_SUBDIVISIONS[region].find(
    (item) =>
      normalize(item.labelEn) === needle ||
      normalize(item.labelZh) === needle ||
      needle.includes(normalize(item.labelEn)) ||
      normalize(item.labelEn).includes(needle)
  );
};

export const resolveRegionalSubdivision = (
  region: Exclude<AddressRegion, "us">,
  stateName: string
): RegionSubdivision => {
  const matched = matchSubdivision(region, stateName);
  if (matched) return matched;

  const list = REGION_SUBDIVISIONS[region];
  if (list.length > 0) {
    const picked = pickRandomSubdivision(region);
    if (picked) return picked;
  }

  const trimmed = stateName.trim();
  const code =
    trimmed.length >= 2
      ? trimmed.replace(/\s+/g, "").slice(0, 6).toUpperCase()
      : region.toUpperCase();

  return {
    code,
    labelEn: trimmed || region.toUpperCase(),
    labelZh: trimmed || region.toUpperCase(),
  };
};

export const getSubdivisionDisplayName = (
  subdivision: RegionSubdivision,
  locale: string
): string =>
  locale === "zh" ? subdivision.labelZh : subdivision.labelEn;