// 地址生成工具函数

export type Country = "US" | "CA";
export type AddressType = "virtual" | "real" | "tax-free";

export interface Address {
  name: string;
  gender: string;
  phone: string;
  address: string;
  state: string;
  city: string;
  street: string;
  country: Country;
  type: AddressType;
}

// 免税州列表（美国）
const TAX_FREE_STATES = ["AK", "DE", "MT", "NH", "OR"];

// 加拿大偏远省份
const REMOTE_PROVINCES = ["NL", "NT", "NU", "YT"];

// 州/省坐标数据
const STATE_COORDINATES: Record<string, Array<{ lat: number; lng: number }>> = {
  // US States
  AL: [
    { lat: 32.377716, lng: -86.300568 },
    { lat: 33.520661, lng: -86.80249 },
  ],
  AK: [
    { lat: 61.216583, lng: -149.899597 },
    { lat: 58.301598, lng: -134.419998 },
  ],
  AZ: [
    { lat: 33.448376, lng: -112.074036 },
    { lat: 34.048927, lng: -111.093735 },
  ],
  AR: [
    { lat: 34.746483, lng: -92.289597 },
    { lat: 36.082157, lng: -94.171852 },
  ],
  CA: [
    { lat: 36.778259, lng: -119.417931 },
    { lat: 34.052235, lng: -118.243683 },
  ],
  CO: [
    { lat: 39.739235, lng: -104.99025 },
    { lat: 38.833881, lng: -104.821365 },
  ],
  CT: [
    { lat: 41.76371, lng: -72.685097 },
    { lat: 41.308273, lng: -72.927887 },
  ],
  DE: [
    { lat: 39.739072, lng: -75.539787 },
    { lat: 38.774055, lng: -75.139351 },
  ],
  FL: [
    { lat: 30.332184, lng: -81.655647 },
    { lat: 25.761681, lng: -80.191788 },
  ],
  GA: [
    { lat: 33.749001, lng: -84.387985 },
    { lat: 32.083541, lng: -81.099831 },
  ],
  HI: [
    { lat: 21.306944, lng: -157.858337 },
    { lat: 19.896767, lng: -155.582779 },
  ],
  ID: [
    { lat: 43.615021, lng: -116.202316 },
    { lat: 47.677683, lng: -116.780466 },
  ],
  IL: [
    { lat: 41.878113, lng: -87.629799 },
    { lat: 40.633125, lng: -89.398529 },
  ],
  IN: [
    { lat: 39.768402, lng: -86.158066 },
    { lat: 41.593369, lng: -87.346427 },
  ],
  IA: [
    { lat: 41.586834, lng: -93.625 },
    { lat: 42.5, lng: -94.166672 },
  ],
  KS: [
    { lat: 39.099728, lng: -94.578568 },
    { lat: 37.687176, lng: -97.330055 },
  ],
  KY: [
    { lat: 38.252666, lng: -85.758453 },
    { lat: 37.839333, lng: -84.27002 },
  ],
  LA: [
    { lat: 30.695366, lng: -91.187393 },
    { lat: 29.951065, lng: -90.071533 },
  ],
  ME: [
    { lat: 44.310623, lng: -69.77949 },
    { lat: 43.661471, lng: -70.255325 },
  ],
  MD: [
    { lat: 38.978447, lng: -76.49218 },
    { lat: 39.290386, lng: -76.61219 },
  ],
  MA: [
    { lat: 42.360081, lng: -71.058884 },
    { lat: 42.313373, lng: -71.057083 },
  ],
  MI: [
    { lat: 42.732536, lng: -84.555534 },
    { lat: 42.331429, lng: -83.045753 },
  ],
  MN: [
    { lat: 44.953703, lng: -93.089958 },
    { lat: 44.977753, lng: -93.265015 },
  ],
  MS: [
    { lat: 32.298756, lng: -90.184807 },
    { lat: 32.366806, lng: -88.703705 },
  ],
  MO: [
    { lat: 38.576702, lng: -92.173516 },
    { lat: 38.627003, lng: -90.199402 },
  ],
  MT: [
    { lat: 46.878717, lng: -113.996586 },
    { lat: 45.783287, lng: -108.50069 },
  ],
  NE: [
    { lat: 41.256538, lng: -95.934502 },
    { lat: 40.813618, lng: -96.702595 },
  ],
  NV: [
    { lat: 39.163914, lng: -119.767403 },
    { lat: 36.114647, lng: -115.172813 },
  ],
  NH: [
    { lat: 43.208137, lng: -71.538063 },
    { lat: 42.99564, lng: -71.454789 },
  ],
  NJ: [
    { lat: 40.058323, lng: -74.405663 },
    { lat: 39.364285, lng: -74.422928 },
  ],
  NM: [
    { lat: 35.084385, lng: -106.650421 },
    { lat: 32.319939, lng: -106.763653 },
  ],
  NY: [
    { lat: 40.712776, lng: -74.005974 },
    { lat: 43.299427, lng: -74.217933 },
  ],
  NC: [
    { lat: 35.779591, lng: -78.638176 },
    { lat: 35.227085, lng: -80.843124 },
  ],
  ND: [
    { lat: 46.825905, lng: -100.778275 },
    { lat: 46.877186, lng: -96.789803 },
  ],
  OH: [
    { lat: 39.961178, lng: -82.998795 },
    { lat: 41.499321, lng: -81.694359 },
  ],
  OK: [
    { lat: 35.46756, lng: -97.516426 },
    { lat: 36.15398, lng: -95.992775 },
  ],
  OR: [
    { lat: 44.046236, lng: -123.022029 },
    { lat: 45.505917, lng: -122.675049 },
  ],
  PA: [
    { lat: 40.273191, lng: -76.886701 },
    { lat: 39.952583, lng: -75.165222 },
  ],
  RI: [
    { lat: 41.824009, lng: -71.412834 },
    { lat: 41.580095, lng: -71.477429 },
  ],
  SC: [
    { lat: 34.00071, lng: -81.034814 },
    { lat: 32.776474, lng: -79.931051 },
  ],
  SD: [
    { lat: 44.366787, lng: -100.35376 },
    { lat: 43.544595, lng: -96.731103 },
  ],
  TN: [
    { lat: 36.162663, lng: -86.781601 },
    { lat: 35.149532, lng: -90.048981 },
  ],
  TX: [
    { lat: 30.267153, lng: -97.743057 },
    { lat: 29.760427, lng: -95.369804 },
  ],
  UT: [
    { lat: 40.76078, lng: -111.891045 },
    { lat: 37.774929, lng: -111.920414 },
  ],
  VT: [
    { lat: 44.260059, lng: -72.575386 },
    { lat: 44.475883, lng: -73.212074 },
  ],
  VA: [
    { lat: 37.540726, lng: -77.43605 },
    { lat: 36.852924, lng: -75.977982 },
  ],
  WA: [
    { lat: 47.606209, lng: -122.332069 },
    { lat: 47.252876, lng: -122.44429 },
  ],
  WV: [
    { lat: 38.34982, lng: -81.632622 },
    { lat: 39.629527, lng: -79.955896 },
  ],
  WI: [
    { lat: 43.073051, lng: -89.40123 },
    { lat: 43.038902, lng: -87.906471 },
  ],
  WY: [
    { lat: 41.140259, lng: -104.820236 },
    { lat: 44.276569, lng: -105.507391 },
  ],
  // Canadian Provinces
  AB: [
    { lat: 51.044733, lng: -114.071883 },
    { lat: 53.546124, lng: -113.493823 },
  ],
  BC: [
    { lat: 49.282729, lng: -123.120738 },
    { lat: 48.428421, lng: -123.365644 },
  ],
  MB: [
    { lat: 49.895137, lng: -97.138374 },
    { lat: 50.445211, lng: -96.823611 },
  ],
  NB: [
    { lat: 45.963589, lng: -66.643115 },
    { lat: 46.510712, lng: -67.255044 },
  ],
  NL: [
    { lat: 53.135509, lng: -57.660435 },
    { lat: 50.445211, lng: -57.1 },
  ],
  NS: [
    { lat: 44.648862, lng: -63.57532 },
    { lat: 45.010474, lng: -63.416817 },
  ],
  ON: [
    { lat: 51.253775, lng: -85.323214 },
    { lat: 43.653225, lng: -79.383186 },
  ],
  PE: [
    { lat: 46.23824, lng: -63.131074 },
    { lat: 46.492424, lng: -63.793013 },
  ],
  QC: [
    { lat: 46.813878, lng: -71.20798 },
    { lat: 45.501689, lng: -73.567256 },
  ],
  SK: [
    { lat: 52.939915, lng: -106.450863 },
    { lat: 50.445211, lng: -104.618896 },
  ],
  NT: [
    { lat: 64.825544, lng: -115.82534 },
    { lat: 61.251955, lng: -114.352482 },
  ],
  NU: [
    { lat: 64.282327, lng: -76.614813 },
    { lat: 70.299598, lng: -83.107562 },
  ],
  YT: [
    { lat: 64.282327, lng: -135.0 },
    { lat: 64.0, lng: -138.0 },
  ],
};

// 州名映射
const STATE_ABBREVIATIONS: Record<string, string> = {
  Alabama: "AL",
  Alaska: "AK",
  Arizona: "AZ",
  Arkansas: "AR",
  California: "CA",
  Colorado: "CO",
  Connecticut: "CT",
  Delaware: "DE",
  Florida: "FL",
  Georgia: "GA",
  Hawaii: "HI",
  Idaho: "ID",
  Illinois: "IL",
  Indiana: "IN",
  Iowa: "IA",
  Kansas: "KS",
  Kentucky: "KY",
  Louisiana: "LA",
  Maine: "ME",
  Maryland: "MD",
  Massachusetts: "MA",
  Michigan: "MI",
  Minnesota: "MN",
  Mississippi: "MS",
  Missouri: "MO",
  Montana: "MT",
  Nebraska: "NE",
  Nevada: "NV",
  "New Hampshire": "NH",
  "New Jersey": "NJ",
  "New Mexico": "NM",
  "New York": "NY",
  "North Carolina": "NC",
  "North Dakota": "ND",
  Ohio: "OH",
  Oklahoma: "OK",
  Oregon: "OR",
  Pennsylvania: "PA",
  "Rhode Island": "RI",
  "South Carolina": "SC",
  "South Dakota": "SD",
  Tennessee: "TN",
  Texas: "TX",
  Utah: "UT",
  Vermont: "VT",
  Virginia: "VA",
  Washington: "WA",
  "West Virginia": "WV",
  Wisconsin: "WI",
  Wyoming: "WY",
  Alberta: "AB",
  "British Columbia": "BC",
  Manitoba: "MB",
  "New Brunswick": "NB",
  "Newfoundland and Labrador": "NL",
  "Nova Scotia": "NS",
  Ontario: "ON",
  "Prince Edward Island": "PE",
  Quebec: "QC",
  Saskatchewan: "SK",
  "Northwest Territories": "NT",
  Nunavut: "NU",
  Yukon: "YT",
};

// 获取随机位置
function getRandomLocationInState(state: string): { lat: number; lng: number } {
  const coordsArray = STATE_COORDINATES[state];
  if (!coordsArray) {
    return { lat: 39.8283, lng: -98.5795 };
  }
  const randomCity =
    coordsArray[Math.floor(Math.random() * coordsArray.length)];
  const lat = randomCity.lat + (Math.random() - 0.5) * 0.1;
  const lng = randomCity.lng + (Math.random() - 0.5) * 0.1;
  return { lat, lng };
}

// 格式化地址
function formatAddress(
  address: any,
  state: string,
  country: Country,
): { full: string; city: string; street: string } {
  const stateAbbr = STATE_ABBREVIATIONS[address.state] || state;
  let formattedAddress = "";
  let city = address.city || "";
  let street = "";

  if (address.house_number && address.road && address.city) {
    street = `${address.house_number} ${address.road}`;
    if (country === "US") {
      formattedAddress =
        `${address.house_number} ${address.road}, ${address.city}, ${stateAbbr} ${address.postcode || ""}, United States`.trim();
    } else if (country === "CA") {
      formattedAddress =
        `${address.house_number} ${address.road}, ${address.city}, ${stateAbbr} ${address.postcode || ""}, Canada`.trim();
    }
  } else {
    street = address.road || "";
    formattedAddress =
      `${address.city || ""}, ${stateAbbr} ${address.postcode || ""}, ${country === "US" ? "United States" : "Canada"}`.trim();
  }

  return { full: formattedAddress, city, street };
}

// 生成随机姓名（参考 function.js）
function getRandomName(): string {
  const firstNames = [
    "John",
    "Jane",
    "Alex",
    "Emily",
    "Chris",
    "Katie",
    "Mike",
    "Laura",
    "David",
    "Sarah",
  ];
  const lastNames = [
    "Smith",
    "Johnson",
    "Brown",
    "Williams",
    "Jones",
    "Garcia",
    "Miller",
    "Davis",
    "Rodriguez",
    "Martinez",
  ];
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  return `${firstName} ${lastName}`;
}

// 生成虚拟地址（不调用 API，使用本地随机生成）
function generateVirtualAddress(state: string, country: Country): Address {
  const streets = [
    "Main St",
    "Oak Ave",
    "Park Blvd",
    "Maple Dr",
    "Cedar Ln",
    "Elm St",
    "Pine Rd",
    "Birch Way",
  ];
  const cities = [
    "Springfield",
    "Franklin",
    "Georgetown",
    "Madison",
    "Washington",
    "Jefferson",
    "Lincoln",
    "Jackson",
  ];

  const streetNum = Math.floor(Math.random() * 9999) + 1;
  const street = streets[Math.floor(Math.random() * streets.length)];
  const city = cities[Math.floor(Math.random() * cities.length)];
  const zipCode =
    country === "US"
      ? Math.floor(Math.random() * 90000) + 10000
      : `${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))} ${Math.floor(Math.random() * 9)}${Math.floor(Math.random() * 9)}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${Math.floor(Math.random() * 9)}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`;

  const address = `${streetNum} ${street}, ${city}, ${state} ${zipCode}, ${country === "US" ? "United States" : "Canada"}`;

  return {
    name: "",
    gender: "",
    phone: "",
    address,
    state,
    city,
    street: `${streetNum} ${street}`,
    country,
    type: "virtual",
  };
}

// 生成电话号码
function generatePhoneNumber(country: Country, state: string): string {
  // 简化的区号生成逻辑
  const areaCodes: Record<string, string[]> = {
    CA: ["213", "310", "323", "408", "415", "510", "530", "559", "562", "619"],
    NY: ["212", "315", "347", "516", "518", "585", "607", "631", "646", "716"],
    TX: ["210", "214", "254", "281", "325", "346", "409", "430", "432", "469"],
    FL: ["239", "305", "321", "352", "386", "407", "561", "727", "754", "772"],
    DE: ["302"],
    NH: ["603"],
    MT: ["406"],
    OR: ["458", "503", "541", "971"],
    AK: ["907"],
    AB: ["403", "587", "825"],
    BC: ["236", "250", "604", "672", "778"],
    ON: ["226", "249", "289", "343", "365", "416", "437", "519"],
  };

  const codes = areaCodes[state] || ["000"];
  const areaCode = codes[Math.floor(Math.random() * codes.length)];
  const exchangeCode = Math.floor(200 + Math.random() * 700)
    .toString()
    .padStart(3, "0");
  const lineNumber = Math.floor(1000 + Math.random() * 9000)
    .toString()
    .padStart(4, "0");
  return `(${areaCode}) ${exchangeCode}-${lineNumber}`;
}

// 从 API 获取真实地址
async function fetchRealAddress(
  state: string,
  country: Country,
  isTaxFree: boolean = false,
): Promise<Address | null> {
  let targetState = state;

  // 如果是免税州地址，随机选择一个免税州
  if (isTaxFree && country === "US") {
    targetState =
      TAX_FREE_STATES[Math.floor(Math.random() * TAX_FREE_STATES.length)];
  }

  // 限制尝试次数，避免等待过久
  const maxAttempts = 20; // 增加到 20 次，与 function.js 一致
  for (let i = 0; i < maxAttempts; i++) {
    try {
      const location = getRandomLocationInState(targetState);
      const apiUrl = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${location.lat}&lon=${location.lng}&zoom=18&addressdetails=1`;

      // 添加请求延迟，避免请求过快（OpenStreetMap 建议每秒最多 1 个请求）
      // 只在重试时添加延迟，第一次请求立即执行
      if (i > 0) {
        await new Promise((resolve) => setTimeout(resolve, 100));
      }

      // 添加超时控制（减少到 5 秒，加快响应）
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 秒超时

      const response = await fetch(apiUrl, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
          Accept: "application/json",
        },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      if (!response.ok) {
        // 如果是速率限制，等待一下再继续
        if (response.status === 429) {
          await new Promise((resolve) => setTimeout(resolve, 1000));
        }
        continue;
      }

      const data = await response.json();
      // 检查 API 返回的错误
      if (data.error) {
        continue;
      }

      if (data && data.address) {
        if (data.address.country_code === "us" && country === "US") {
          if (
            data.address.house_number &&
            data.address.road &&
            data.address.city
          ) {
            const formatted = formatAddress(data.address, targetState, country);

            return {
              name: "",
              gender: "",
              phone: "",
              address: formatted.full,
              state: targetState,
              city: formatted.city,
              street: formatted.street,
              country,
              type: isTaxFree ? "tax-free" : "real",
            };
          }
        } else if (data.address.country_code === "ca" && country === "CA") {
          if (REMOTE_PROVINCES.includes(targetState)) {
            const formatted = formatAddress(data.address, targetState, country);
            return {
              name: "",
              gender: "",
              phone: "",
              address: formatted.full,
              state: targetState,
              city: formatted.city,
              street: formatted.street,
              country,
              type: "real",
            };
          } else if (
            data.address.house_number &&
            data.address.road &&
            data.address.city
          ) {
            const formatted = formatAddress(data.address, targetState, country);
            return {
              name: "",
              gender: "",
              phone: "",
              address: formatted.full,
              state: targetState,
              city: formatted.city,
              street: formatted.street,
              country,
              type: "real",
            };
          }
        }
      }
    } catch (error) {
      // 如果是超时错误，继续尝试
      if (error instanceof Error && error.name === "AbortError") {
        continue;
      }
      // 其他错误也继续尝试
    }
  }

  return null;
}

// 主生成函数
export async function generateAddress(
  country: Country = "US",
  state: string = "CA",
  type: AddressType = "virtual",
): Promise<Address> {
  // 暂时只生成虚拟地址，不调用真实地址 API
  return generateVirtualAddress(state, country);
  
  // 以下代码暂时注释，等需要真实地址时再启用
  /*
  if (type === "virtual") {
    // 虚拟地址：不调用 API，快速生成
    return generateVirtualAddress(state, country);
  } else if (type === "tax-free") {
    // 免税州地址：调用 API 获取真实地址
    const address = await fetchRealAddress(state, country, true);
    if (address) return address;
    // 如果失败，继续尝试生成虚拟地址作为回退
    const fallback = generateVirtualAddress(TAX_FREE_STATES[0], country);
    return { ...fallback, type: "virtual" };
  } else {
    // 真实地址：调用 API 获取真实地址（对应 function.js 的逻辑）
    const address = await fetchRealAddress(state, country, false);
    if (address) return address;
    // 如果失败，继续尝试生成虚拟地址作为回退
    const fallback = generateVirtualAddress(state, country);
    return { ...fallback, type: "virtual" };
  }
  */
}

// 获取所有州/省列表
export function getStates(
  country: Country,
): Array<{ full: string; abbr: string }> {
  const states = [
    { full: "Alabama", abbr: "AL", country: "US" },
    { full: "Alaska", abbr: "AK", country: "US" },
    { full: "Arizona", abbr: "AZ", country: "US" },
    { full: "Arkansas", abbr: "AR", country: "US" },
    { full: "California", abbr: "CA", country: "US" },
    { full: "Colorado", abbr: "CO", country: "US" },
    { full: "Connecticut", abbr: "CT", country: "US" },
    { full: "Delaware", abbr: "DE", country: "US" },
    { full: "Florida", abbr: "FL", country: "US" },
    { full: "Georgia", abbr: "GA", country: "US" },
    { full: "Hawaii", abbr: "HI", country: "US" },
    { full: "Idaho", abbr: "ID", country: "US" },
    { full: "Illinois", abbr: "IL", country: "US" },
    { full: "Indiana", abbr: "IN", country: "US" },
    { full: "Iowa", abbr: "IA", country: "US" },
    { full: "Kansas", abbr: "KS", country: "US" },
    { full: "Kentucky", abbr: "KY", country: "US" },
    { full: "Louisiana", abbr: "LA", country: "US" },
    { full: "Maine", abbr: "ME", country: "US" },
    { full: "Maryland", abbr: "MD", country: "US" },
    { full: "Massachusetts", abbr: "MA", country: "US" },
    { full: "Michigan", abbr: "MI", country: "US" },
    { full: "Minnesota", abbr: "MN", country: "US" },
    { full: "Mississippi", abbr: "MS", country: "US" },
    { full: "Missouri", abbr: "MO", country: "US" },
    { full: "Montana", abbr: "MT", country: "US" },
    { full: "Nebraska", abbr: "NE", country: "US" },
    { full: "Nevada", abbr: "NV", country: "US" },
    { full: "New Hampshire", abbr: "NH", country: "US" },
    { full: "New Jersey", abbr: "NJ", country: "US" },
    { full: "New Mexico", abbr: "NM", country: "US" },
    { full: "New York", abbr: "NY", country: "US" },
    { full: "North Carolina", abbr: "NC", country: "US" },
    { full: "North Dakota", abbr: "ND", country: "US" },
    { full: "Ohio", abbr: "OH", country: "US" },
    { full: "Oklahoma", abbr: "OK", country: "US" },
    { full: "Oregon", abbr: "OR", country: "US" },
    { full: "Pennsylvania", abbr: "PA", country: "US" },
    { full: "Rhode Island", abbr: "RI", country: "US" },
    { full: "South Carolina", abbr: "SC", country: "US" },
    { full: "South Dakota", abbr: "SD", country: "US" },
    { full: "Tennessee", abbr: "TN", country: "US" },
    { full: "Texas", abbr: "TX", country: "US" },
    { full: "Utah", abbr: "UT", country: "US" },
    { full: "Vermont", abbr: "VT", country: "US" },
    { full: "Virginia", abbr: "VA", country: "US" },
    { full: "Washington", abbr: "WA", country: "US" },
    { full: "West Virginia", abbr: "WV", country: "US" },
    { full: "Wisconsin", abbr: "WI", country: "US" },
    { full: "Wyoming", abbr: "WY", country: "US" },
    { full: "Alberta", abbr: "AB", country: "CA" },
    { full: "British Columbia", abbr: "BC", country: "CA" },
    { full: "Manitoba", abbr: "MB", country: "CA" },
    { full: "New Brunswick", abbr: "NB", country: "CA" },
    { full: "Newfoundland and Labrador", abbr: "NL", country: "CA" },
    { full: "Nova Scotia", abbr: "NS", country: "CA" },
    { full: "Ontario", abbr: "ON", country: "CA" },
    { full: "Prince Edward Island", abbr: "PE", country: "CA" },
    { full: "Quebec", abbr: "QC", country: "CA" },
    { full: "Saskatchewan", abbr: "SK", country: "CA" },
    { full: "Northwest Territories", abbr: "NT", country: "CA" },
    { full: "Nunavut", abbr: "NU", country: "CA" },
    { full: "Yukon", abbr: "YT", country: "CA" },
  ];

  return states
    .filter((s) => s.country === country)
    .map((s) => ({ full: s.full, abbr: s.abbr }));
}
