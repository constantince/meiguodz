// lib/addressGenerator.ts
// 地址生成器核心逻辑

// 州坐标数据（从 function.js 提取）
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
    { lat: 32.320, lng: -90.207 },
    { lat: 30.267, lng: -89.750 },
  ],
  MO: [
    { lat: 38.576702, lng: -92.173516 },
    { lat: 38.627003, lng: -90.199402 },
  ],
  MT: [
    { lat: 46.5891, lng: -112.0391 },  // Helena
    { lat: 45.6770, lng: -111.0429 },  // Bozeman
    { lat: 46.8721, lng: -113.9940 },  // Missoula
    { lat: 45.7847, lng: -108.5007 },  // Billings
    { lat: 47.5002, lng: -111.3008 },  // Great Falls
  ],
  NE: [
    { lat: 40.8136, lng: -96.7026 },
    { lat: 41.2565, lng: -95.9345 },
  ],
  NV: [
    { lat: 39.1611, lng: -119.7539 },
    { lat: 36.1699, lng: -115.1398 },
  ],
  NH: [
    { lat: 43.2081, lng: -71.5376 },  // Concord
    { lat: 42.9956, lng: -71.4548 },  // Manchester
    { lat: 43.1937, lng: -71.5724 },  // Nashua
    { lat: 43.2220, lng: -71.5500 },  // Hooksett
  ],
  NJ: [
    { lat: 40.2206, lng: -74.7597 },
    { lat: 40.7178, lng: -74.0431 },
  ],
  NM: [
    { lat: 35.0844, lng: -106.6504 },
    { lat: 35.2219, lng: -101.8313 },
  ],
  NY: [
    { lat: 42.6526, lng: -73.7562 },
    { lat: 40.7128, lng: -74.0060 },
  ],
  NC: [
    { lat: 35.2271, lng: -80.8431 },
    { lat: 35.7796, lng: -78.6382 },
  ],
  ND: [
    { lat: 46.8772, lng: -96.7898 },   // Fargo
    { lat: 46.8083, lng: -100.7837 },  // Bismarck
    { lat: 46.8260, lng: -96.8290 },   // West Fargo
    { lat: 48.2325, lng: -101.2963 },  // Minot
    { lat: 47.9253, lng: -97.0329 },   // Grand Forks
  ],
  OH: [
    { lat: 39.9612, lng: -82.9988 },
    { lat: 41.4993, lng: -81.6944 },
  ],
  OK: [
    { lat: 35.4823, lng: -97.5349 },
    { lat: 36.1540, lng: -95.9928 },
  ],
  OR: [
    { lat: 45.5152, lng: -122.6784 },  // Portland
    { lat: 45.5231, lng: -122.6765 },  // Portland downtown
    { lat: 45.5400, lng: -122.6550 },  // Portland NE
    { lat: 45.4940, lng: -122.6330 },  // Portland SE
    { lat: 44.9429, lng: -123.0351 },  // Salem
    { lat: 44.0521, lng: -123.0868 },  // Eugene
    { lat: 45.4871, lng: -122.8037 },  // Beaverton
    { lat: 45.4215, lng: -122.6765 },  // Lake Oswego
  ],
  PA: [
    { lat: 40.2737, lng: -76.8844 },
    { lat: 40.4406, lng: -79.9959 },
  ],
  RI: [
    { lat: 41.8236, lng: -71.4222 },
    { lat: 41.4901, lng: -71.3128 },
  ],
  SC: [
    { lat: 34.0007, lng: -81.0348 },
    { lat: 32.7765, lng: -79.9311 },
  ],
  SD: [
    { lat: 43.5446, lng: -96.7311 },   // Sioux Falls
    { lat: 44.3668, lng: -100.3538 },  // Pierre
    { lat: 44.0805, lng: -103.2310 },  // Rapid City
    { lat: 42.7875, lng: -96.9293 },   // Vermillion
    { lat: 44.4892, lng: -98.2018 },   // Huron
    { lat: 45.4642, lng: -98.4865 },   // Aberdeen
  ],
  TN: [
    { lat: 36.1627, lng: -86.7816 },
    { lat: 35.1495, lng: -90.0490 },
  ],
  TX: [
    { lat: 30.2672, lng: -97.7431 },
    { lat: 29.7604, lng: -95.3698 },
  ],
  UT: [
    { lat: 40.7608, lng: -111.8910 },
    { lat: 40.2338, lng: -111.6585 },
  ],
  VT: [
    { lat: 44.2601, lng: -72.5754 },  // Montpelier
    { lat: 44.4759, lng: -73.2121 },  // Burlington
    { lat: 43.6106, lng: -72.9726 },  // Rutland
    { lat: 42.8509, lng: -72.5579 },  // Brattleboro
  ],
  VA: [
    { lat: 37.5407, lng: -77.4360 },
    { lat: 36.8529, lng: -75.9780 },
  ],
  WA: [
    { lat: 47.0379, lng: -122.9007 },
    { lat: 47.6062, lng: -122.3321 },
  ],
  WV: [
    { lat: 38.3498, lng: -81.6326 },
    { lat: 39.2638, lng: -81.5616 },
  ],
  WI: [
    { lat: 43.0731, lng: -89.4012 },
    { lat: 44.2619, lng: -88.4154 },
  ],
  WY: [
    { lat: 41.1399, lng: -104.8202 },  // Cheyenne
    { lat: 41.1471, lng: -104.8207 },  // Cheyenne
    { lat: 43.0750, lng: -107.2903 },  // Casper
    { lat: 41.5878, lng: -109.2029 },  // Rock Springs
    { lat: 44.0169, lng: -107.9554 },  // Sheridan
    { lat: 41.2681, lng: -110.9635 },  // Evanston
  ],
  // Canadian Provinces
  AB: [
    { lat: 53.5461, lng: -113.4938 },
    { lat: 51.0447, lng: -114.0719 },
  ],
  BC: [
    { lat: 48.4284, lng: -123.3656 },
    { lat: 49.2827, lng: -123.1207 },
  ],
  MB: [
    { lat: 49.8951, lng: -97.1384 },
    { lat: 49.8998, lng: -97.1375 },
  ],
  NB: [
    { lat: 45.9636, lng: -66.6431 },
    { lat: 46.0878, lng: -64.7782 },
  ],
  NL: [
    { lat: 47.5615, lng: -52.7126 },
    { lat: 48.5082, lng: -58.5467 },
  ],
  NS: [
    { lat: 44.6488, lng: -63.5753 },
    { lat: 44.6516, lng: -63.5827 },
  ],
  ON: [
    { lat: 45.4215, lng: -75.6972 },
    { lat: 43.6532, lng: -79.3832 },
  ],
  PE: [
    { lat: 46.2382, lng: -63.1311 },
    { lat: 46.2650, lng: -63.1200 },
  ],
  QC: [
    { lat: 46.8139, lng: -71.2080 },
    { lat: 45.5017, lng: -73.5673 },
  ],
  SK: [
    { lat: 50.4452, lng: -104.6189 },
    { lat: 52.1332, lng: -106.6700 },
  ],
  NT: [
    { lat: 62.4540, lng: -114.3718 },
    { lat: 64.8255, lng: -147.7225 },
  ],
  NU: [
    { lat: 63.7467, lng: -68.5170 },
    { lat: 64.0685, lng: -139.0684 },
  ],
  YT: [
    { lat: 60.7212, lng: -135.0568 },
    { lat: 64.0685, lng: -139.0684 },
  ],
};

// 州名称映射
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
  // Canadian Provinces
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

// 获取州内的随机位置（城市中心附近，提高有门牌号地址的概率）
function getRandomLocationInState(state: string): { lat: number; lng: number } {
  const cities = STATE_COORDINATES[state.toUpperCase()];
  if (!cities || cities.length === 0) {
    return { lat: 34.052235, lng: -118.243683 };
  }
  const randomCity = cities[Math.floor(Math.random() * cities.length)];
  // 缩小偏移至约 1km，更集中于城市建成区
  const lat = randomCity.lat + (Math.random() - 0.5) * 0.01;
  const lng = randomCity.lng + (Math.random() - 0.5) * 0.01;
  return { lat, lng };
}

// 格式化地址
function formatAddress(
  address: any,
  state: string,
  country: string
): {
  country: string;
  state: string;
  city: string;
  street: string;
  address: string;
} {
  const stateAbbr = STATE_ABBREVIATIONS[address.state] || state;
  let formattedAddress = "";
  let city = "";
  let street = "";

  // 提取城市信息（支持多种字段）
  city =
    address.city ||
    address.town ||
    address.village ||
    address.hamlet ||
    address.suburb ||
    address.municipality ||
    address.county ||
    "";

  // 提取街道信息
  if (address.house_number && address.road) {
    street = `${address.house_number} ${address.road}`;
    if (city && address.postcode) {
      formattedAddress = `${street}, ${city}, ${stateAbbr} ${address.postcode}, ${
        country === "US" ? "United States" : "Canada"
      }`;
    } else {
      formattedAddress = `${street}, ${stateAbbr}, ${
        country === "US" ? "United States" : "Canada"
      }`;
    }
  } else {
    // 对于部分地址（如偏远省份）
    if (city && address.postcode) {
      formattedAddress = `${city}, ${stateAbbr} ${address.postcode}, ${
        country === "US" ? "United States" : "Canada"
      }`;
    } else {
      formattedAddress = `${stateAbbr}, ${
        country === "US" ? "United States" : "Canada"
      }`;
    }
  }

  return {
    country,
    state: stateAbbr,
    city,
    street,
    address: formattedAddress,
  };
}

// 获取真实地址
export async function fetchRealAddress(
  state: string,
  country: string = "US",
  isTaxFree: boolean = false
): Promise<{
  country: string;
  state: string;
  city: string;
  street: string;
  address: string;
} | null> {
  const remoteProvinces = ["NL", "NT", "NU", "YT"]; // 加拿大偏远省份
  const maxAttempts = 8; // 增加尝试次数，提高稀疏州成功率

  for (let i = 0; i < maxAttempts; i++) {
    try {
      const location = getRandomLocationInState(state);
      const zoom = 18; // 建筑级
      console.log("[Nominatim] 入参 经纬度: lat=", location.lat, "lon=", location.lng);

      const apiUrl = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${location.lat}&lon=${location.lng}&zoom=${zoom}&addressdetails=1`;

      // 添加超时控制（8秒）
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 8000);

        const response = await fetch(apiUrl, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (compatible; AddressGenerator/1.0; https://meiguodz.com)",
          Accept: "application/json",
        },
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (response.status === 429) {
          console.log("[Nominatim] 返回: 429 限流，等待 5 秒后重试");
          await new Promise((resolve) => setTimeout(resolve, 5000));
          continue;
        }

        if (!response.ok) {
          console.log("[Nominatim] 返回: status=", response.status, response.statusText);
          continue;
        }

        let data;
        try {
          data = await response.json();
        } catch (parseErr) {
          console.log("[Nominatim] 返回: JSON 解析失败");
          continue;
        }
        const addr = data?.address ?? {};
        const city =
          addr.city ?? addr.town ?? addr.village ?? addr.hamlet ?? addr.suburb ?? addr.municipality ?? "";
        console.log("[Nominatim] 返回: city=", city, "| road=", addr.road ?? "", "| state=", addr.state ?? "", "| house_number=", addr.house_number ?? "");

        if (data && data.address) {
          const countryCode = data.address.country_code?.toLowerCase();
          const expectedCountry = country.toLowerCase();

          if (countryCode === expectedCountry) {
            if (countryCode === "us") {
              if (
                data.address.house_number &&
                data.address.road &&
                (data.address.city ||
                  data.address.town ||
                  data.address.village ||
                  data.address.hamlet ||
                  data.address.suburb ||
                  data.address.municipality)
              ) {
                return formatAddress(data.address, state, country);
              }
            } else if (countryCode === "ca") {
              if (remoteProvinces.includes(state)) {
                return formatAddress(data.address, state, country);
              } else if (
                data.address.house_number &&
                data.address.road &&
                (data.address.city ||
                  data.address.town ||
                  data.address.village ||
                  data.address.hamlet ||
                  data.address.suburb ||
                  data.address.municipality)
              ) {
                return formatAddress(data.address, state, country);
              }
            }
          }
        }
    } catch (error: any) {
      console.log("[Nominatim] 返回: 请求异常", error?.name ?? "Error", error?.message ?? "");
      if (error.name === "AbortError") {
        continue;
      }
      // 其他错误也继续尝试
    }

    // Nominatim 硬性要求 1 次/秒，每次尝试后等待 1.2 秒
    if (i < maxAttempts - 1) {
      await new Promise((resolve) => setTimeout(resolve, 1200));
    }
  }

  return null;
}

// 获取所有州列表
export function getStates(): Array<{
  full: string;
  abbr: string;
  country: string;
}> {
  return [
    // US States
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
    // Canadian Provinces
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
}
