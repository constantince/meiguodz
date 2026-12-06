import type { AddressRegion, USState } from "./address-data";
import type { RegionalAddressSample } from "./regional-virtual-meta";

export type PopularCityPreset = {
  id: string;
  labelZh: string;
  labelEn: string;
  /** 美国：用于 randomuser 筛选与州落地页 */
  usStateCode?: USState;
  matchCityNames?: string[];
  samples: RegionalAddressSample[];
};

const city = (
  id: string,
  labelZh: string,
  labelEn: string,
  samples: RegionalAddressSample[],
  extra?: Pick<PopularCityPreset, "usStateCode" | "matchCityNames">
): PopularCityPreset => ({
  id,
  labelZh,
  labelEn,
  samples,
  ...extra,
});

const US_POPULAR: PopularCityPreset[] = [
  city(
    "nyc",
    "纽约",
    "New York",
    [
      {
        street: "350 5th Ave",
        city: "New York",
        state: "New York",
        zipCode: "10118",
      },
    ],
    { usStateCode: "NY", matchCityNames: ["new york", "brooklyn", "queens"] }
  ),
  city(
    "la",
    "洛杉矶",
    "Los Angeles",
    [
      {
        street: "6801 Hollywood Blvd",
        city: "Los Angeles",
        state: "California",
        zipCode: "90028",
      },
    ],
    { usStateCode: "CA", matchCityNames: ["los angeles"] }
  ),
  city(
    "seattle",
    "西雅图",
    "Seattle",
    [
      {
        street: "400 Broad St",
        city: "Seattle",
        state: "Washington",
        zipCode: "98109",
      },
    ],
    { usStateCode: "WA", matchCityNames: ["seattle"] }
  ),
  city(
    "portland",
    "波特兰",
    "Portland",
    [
      {
        street: "1120 SW 5th Ave",
        city: "Portland",
        state: "Oregon",
        zipCode: "97204",
      },
    ],
    { usStateCode: "OR", matchCityNames: ["portland"] }
  ),
  city(
    "sf",
    "旧金山",
    "San Francisco",
    [
      {
        street: "1 Ferry Building",
        city: "San Francisco",
        state: "California",
        zipCode: "94111",
      },
    ],
    { usStateCode: "CA", matchCityNames: ["san francisco"] }
  ),
  city(
    "chicago",
    "芝加哥",
    "Chicago",
    [
      {
        street: "233 S Wacker Dr",
        city: "Chicago",
        state: "Illinois",
        zipCode: "60606",
      },
    ],
    { usStateCode: "IL", matchCityNames: ["chicago"] }
  ),
  city(
    "austin",
    "奥斯汀",
    "Austin",
    [
      {
        street: "1100 Congress Ave",
        city: "Austin",
        state: "Texas",
        zipCode: "78701",
      },
    ],
    { usStateCode: "TX", matchCityNames: ["austin"] }
  ),
  city(
    "miami",
    "迈阿密",
    "Miami",
    [
      {
        street: "1001 Biscayne Blvd",
        city: "Miami",
        state: "Florida",
        zipCode: "33132",
      },
    ],
    { usStateCode: "FL", matchCityNames: ["miami"] }
  ),
];

const REGION_POPULAR: Partial<
  Record<Exclude<AddressRegion, "us">, PopularCityPreset[]>
> = {
  jp: [
    city("tokyo", "东京", "Tokyo", [
      {
        street: "1-1 Marunouchi",
        city: "Chiyoda",
        state: "Tokyo",
        zipCode: "100-0005",
      },
    ]),
    city("osaka", "大阪", "Osaka", [
      {
        street: "2-2-2 Umeda",
        city: "Kita",
        state: "Osaka",
        zipCode: "530-0001",
      },
    ]),
    city("kyoto", "京都", "Kyoto", [
      {
        street: "570 Minamigawa",
        city: "Gion",
        state: "Kyoto",
        zipCode: "605-0074",
      },
    ]),
    city("yokohama", "横滨", "Yokohama", [
      {
        street: "2-1-1 Minatomirai",
        city: "Nishi",
        state: "Kanagawa",
        zipCode: "220-0012",
      },
    ]),
    city("fukuoka", "福冈", "Fukuoka", [
      {
        street: "1-8-10 Tenjin",
        city: "Chuo",
        state: "Fukuoka",
        zipCode: "810-0001",
      },
    ]),
    city("sapporo", "札幌", "Sapporo", [
      {
        street: "2-1 Odori Nishi",
        city: "Chuo",
        state: "Hokkaido",
        zipCode: "060-0042",
      },
    ]),
  ],
  kr: [
    city("seoul", "首尔", "Seoul", [
      {
        street: "231 Teheran-ro",
        city: "Gangnam",
        state: "Seoul",
        zipCode: "06142",
      },
    ]),
    city("busan", "釜山", "Busan", [
      {
        street: "35 Haeundaehaebyeon-ro",
        city: "Haeundae",
        state: "Busan",
        zipCode: "48099",
      },
    ]),
    city("incheon", "仁川", "Incheon", [
      {
        street: "272 Gonghang-ro",
        city: "Jung",
        state: "Incheon",
        zipCode: "22382",
      },
    ]),
    city("daegu", "大邱", "Daegu", [
      {
        street: "40 Dongseong-ro",
        city: "Jung",
        state: "Daegu",
        zipCode: "41911",
      },
    ]),
  ],
  de: [
    city("berlin", "柏林", "Berlin", [
      {
        street: "Pariser Platz 1",
        city: "Berlin",
        state: "Berlin",
        zipCode: "10117",
      },
    ]),
    city("munich", "慕尼黑", "Munich", [
      {
        street: "Marienplatz 8",
        city: "Munich",
        state: "Bavaria",
        zipCode: "80331",
      },
    ]),
    city("hamburg", "汉堡", "Hamburg", [
      {
        street: "Mönckebergstraße 1",
        city: "Hamburg",
        state: "Hamburg",
        zipCode: "20095",
      },
    ]),
    city("frankfurt", "法兰克福", "Frankfurt", [
      {
        street: "Zeil 106",
        city: "Frankfurt",
        state: "Hesse",
        zipCode: "60313",
      },
    ]),
  ],
  fr: [
    city("paris", "巴黎", "Paris", [
      {
        street: "55 Rue du Faubourg Saint-Honore",
        city: "Paris",
        state: "Ile-de-France",
        zipCode: "75008",
      },
    ]),
    city("lyon", "里昂", "Lyon", [
      {
        street: "5 Place Bellecour",
        city: "Lyon",
        state: "Auvergne-Rhone-Alpes",
        zipCode: "69002",
      },
    ]),
    city("marseille", "马赛", "Marseille", [
      {
        street: "1 Quai du Port",
        city: "Marseille",
        state: "Provence-Alpes-Cote d'Azur",
        zipCode: "13002",
      },
    ]),
    city("toulouse", "图卢兹", "Toulouse", [
      {
        street: "1 Place du Capitole",
        city: "Toulouse",
        state: "Occitanie",
        zipCode: "31000",
      },
    ]),
  ],
  gb: [
    city("london", "伦敦", "London", [
      {
        street: "10 Downing Street",
        city: "London",
        state: "Greater London",
        zipCode: "SW1A 2AA",
      },
    ]),
    city("manchester", "曼彻斯特", "Manchester", [
      {
        street: "1 Piccadilly Gardens",
        city: "Manchester",
        state: "Greater Manchester",
        zipCode: "M1 1RG",
      },
    ]),
    city("edinburgh", "爱丁堡", "Edinburgh", [
      {
        street: "1 Parliament Square",
        city: "Edinburgh",
        state: "Scotland",
        zipCode: "EH1 1RF",
      },
    ]),
    city("birmingham", "伯明翰", "Birmingham", [
      {
        street: "1 Centenary Square",
        city: "Birmingham",
        state: "West Midlands",
        zipCode: "B1 2ND",
      },
    ]),
  ],
  ca: [
    city("toronto", "多伦多", "Toronto", [
      {
        street: "100 Queen St W",
        city: "Toronto",
        state: "Ontario",
        zipCode: "M5H 2N2",
      },
    ]),
    city("vancouver", "温哥华", "Vancouver", [
      {
        street: "1055 Canada Pl",
        city: "Vancouver",
        state: "British Columbia",
        zipCode: "V6C 0C3",
      },
    ]),
    city("montreal", "蒙特利尔", "Montreal", [
      {
        street: "275 Rue Notre-Dame E",
        city: "Montreal",
        state: "Quebec",
        zipCode: "H2Y 1C6",
      },
    ]),
  ],
  au: [
    city("sydney", "悉尼", "Sydney", [
      {
        street: "1 Macquarie Street",
        city: "Sydney",
        state: "New South Wales",
        zipCode: "2000",
      },
    ]),
    city("melbourne", "墨尔本", "Melbourne", [
      {
        street: "100 St Kilda Rd",
        city: "Melbourne",
        state: "Victoria",
        zipCode: "3004",
      },
    ]),
    city("brisbane", "布里斯班", "Brisbane", [
      {
        street: "171 Queen St",
        city: "Brisbane",
        state: "Queensland",
        zipCode: "4000",
      },
    ]),
  ],
  tw: [
    city("taipei", "台北", "Taipei", [
      {
        street: "No. 1, Sec. 1, Zhongxiao W. Rd",
        city: "Taipei",
        state: "Taipei City",
        zipCode: "100",
      },
    ]),
    city("kaohsiung", "高雄", "Kaohsiung", [
      {
        street: "No. 85, Wufu 4th Rd",
        city: "Kaohsiung",
        state: "Kaohsiung City",
        zipCode: "806",
      },
    ]),
    city("taichung", "台中", "Taichung", [
      {
        street: "No. 1, Sec. 1, Zhonggang Rd",
        city: "Taichung",
        state: "Taichung City",
        zipCode: "407",
      },
    ]),
  ],
  cn: [
    city("beijing", "北京", "Beijing", [
      {
        street: "1 Chang'an Avenue",
        city: "Beijing",
        state: "Beijing",
        zipCode: "100006",
      },
    ]),
    city("shanghai", "上海", "Shanghai", [
      {
        street: "168 Nanjing West Road",
        city: "Shanghai",
        state: "Shanghai",
        zipCode: "200003",
      },
    ]),
    city("shenzhen", "深圳", "Shenzhen", [
      {
        street: "1000 Fuhua 3rd Road",
        city: "Shenzhen",
        state: "Guangdong",
        zipCode: "518000",
      },
    ]),
    city("guangzhou", "广州", "Guangzhou", [
      {
        street: "2 Zhujiang West Road",
        city: "Guangzhou",
        state: "Guangdong",
        zipCode: "510623",
      },
    ]),
  ],
  hk: [
    city("central", "中环", "Central", [
      {
        street: "1 Queen's Road Central",
        city: "Central",
        state: "Hong Kong Island",
        zipCode: "",
      },
    ]),
    city("tsim-sha-tsui", "尖沙咀", "Tsim Sha Tsui", [
      {
        street: "10 Salisbury Road",
        city: "Tsim Sha Tsui",
        state: "Kowloon",
        zipCode: "",
      },
    ]),
    city("mong-kok", "旺角", "Mong Kok", [
      {
        street: "638 Nathan Road",
        city: "Mong Kok",
        state: "Kowloon",
        zipCode: "",
      },
    ]),
  ],
  it: [
    city("rome", "罗马", "Rome", [
      {
        street: "Via del Corso 1",
        city: "Roma",
        state: "Lazio",
        zipCode: "00186",
      },
    ]),
    city("milan", "米兰", "Milan", [
      {
        street: "Via Dante 12",
        city: "Milano",
        state: "Lombardy",
        zipCode: "20123",
      },
    ]),
  ],
  es: [
    city("madrid", "马德里", "Madrid", [
      {
        street: "Plaza Mayor 1",
        city: "Madrid",
        state: "Comunidad de Madrid",
        zipCode: "28012",
      },
    ]),
    city("barcelona", "巴塞罗那", "Barcelona", [
      {
        street: "La Rambla 91",
        city: "Barcelona",
        state: "Catalonia",
        zipCode: "08001",
      },
    ]),
  ],
};

export const getPopularCitiesForRegion = (
  region: AddressRegion
): PopularCityPreset[] => {
  if (region === "us") return US_POPULAR;
  return REGION_POPULAR[region] ?? [];
};

export const resolvePopularCity = (
  region: AddressRegion,
  cityId: string | undefined
): PopularCityPreset | null => {
  if (!cityId?.trim()) return null;
  const id = cityId.trim().toLowerCase();
  return (
    getPopularCitiesForRegion(region).find((preset) => preset.id === id) ??
    null
  );
};

export const pickPresetAddressSample = (
  preset: PopularCityPreset
): RegionalAddressSample =>
  preset.samples[Math.floor(Math.random() * preset.samples.length)];