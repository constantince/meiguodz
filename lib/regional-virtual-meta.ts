import type { AddressCountryCode, AddressRegion } from "./address-data";

export type RegionalAddressSample = {
  street: string;
  city: string;
  state: string;
  zipCode: string;
};

export type RegionalVirtualMeta = {
  /** randomuser.me 国籍参数；不支持时仅用本地样本随机化 */
  randomUserNat?: string;
  countryCode: AddressCountryCode;
  countryName: string;
  samples: RegionalAddressSample[];
};

export const pickRegionalAddressSample = (
  samples: RegionalAddressSample[]
): RegionalAddressSample =>
  samples[Math.floor(Math.random() * samples.length)];

export const RANDOM_USER_REGION_META: Record<
  Exclude<AddressRegion, "us">,
  RegionalVirtualMeta
> = {
  jp: {
    countryCode: "JP",
    countryName: "Japan",
    samples: [
      {
        street: "1-1 Marunouchi",
        city: "Chiyoda",
        state: "Tokyo",
        zipCode: "100-0005",
      },
      {
        street: "2-2-2 Umeda",
        city: "Kita",
        state: "Osaka",
        zipCode: "530-0001",
      },
    ],
  },
  gb: {
    randomUserNat: "gb",
    countryCode: "GB",
    countryName: "United Kingdom",
    samples: [
      {
        street: "10 Downing Street",
        city: "London",
        state: "Greater London",
        zipCode: "SW1A 2AA",
      },
    ],
  },
  it: {
    countryCode: "IT",
    countryName: "Italy",
    samples: [
      {
        street: "Via del Corso 1",
        city: "Roma",
        state: "Lazio",
        zipCode: "00186",
      },
      {
        street: "Via Dante 12",
        city: "Milano",
        state: "Lombardy",
        zipCode: "20123",
      },
    ],
  },
  ru: {
    countryCode: "RU",
    countryName: "Russia",
    samples: [
      {
        street: "Red Square 1",
        city: "Moscow",
        state: "Moscow",
        zipCode: "109012",
      },
      {
        street: "Nevsky Prospekt 28",
        city: "Saint Petersburg",
        state: "Saint Petersburg",
        zipCode: "191186",
      },
    ],
  },
  ar: {
    countryCode: "AR",
    countryName: "Argentina",
    samples: [
      {
        street: "Av. de Mayo 825",
        city: "Buenos Aires",
        state: "Ciudad Autonoma de Buenos Aires",
        zipCode: "C1084AAQ",
      },
    ],
  },
  tw: {
    countryCode: "TW",
    countryName: "Taiwan",
    samples: [
      {
        street: "No. 1, Sec. 1, Zhongxiao W. Rd",
        city: "Taipei",
        state: "Taipei City",
        zipCode: "100",
      },
      {
        street: "No. 85, Wufu 4th Rd",
        city: "Kaohsiung",
        state: "Kaohsiung City",
        zipCode: "806",
      },
    ],
  },
  de: {
    randomUserNat: "de",
    countryCode: "DE",
    countryName: "Germany",
    samples: [
      {
        street: "Pariser Platz 1",
        city: "Berlin",
        state: "Berlin",
        zipCode: "10117",
      },
    ],
  },
  es: {
    randomUserNat: "es",
    countryCode: "ES",
    countryName: "Spain",
    samples: [
      {
        street: "Plaza Mayor 1",
        city: "Madrid",
        state: "Comunidad de Madrid",
        zipCode: "28012",
      },
    ],
  },
  cn: {
    countryCode: "CN",
    countryName: "China",
    samples: [
      {
        street: "1 Chang'an Avenue",
        city: "Beijing",
        state: "Beijing",
        zipCode: "100006",
      },
      {
        street: "168 Nanjing West Road",
        city: "Shanghai",
        state: "Shanghai",
        zipCode: "200003",
      },
    ],
  },
  tr: {
    randomUserNat: "tr",
    countryCode: "TR",
    countryName: "Turkey",
    samples: [
      {
        street: "Ataturk Bulvari 1",
        city: "Ankara",
        state: "Ankara",
        zipCode: "06420",
      },
      {
        street: "Istiklal Caddesi 50",
        city: "Istanbul",
        state: "Istanbul",
        zipCode: "34433",
      },
    ],
  },
  ca: {
    randomUserNat: "ca",
    countryCode: "CA",
    countryName: "Canada",
    samples: [
      {
        street: "111 Wellington Street",
        city: "Ottawa",
        state: "Ontario",
        zipCode: "K1A 0A6",
      },
    ],
  },
  kr: {
    countryCode: "KR",
    countryName: "South Korea",
    samples: [
      {
        street: "231 Teheran-ro",
        city: "Seoul",
        state: "Seoul",
        zipCode: "06142",
      },
      {
        street: "35 Haeundaehaebyeon-ro",
        city: "Busan",
        state: "Busan",
        zipCode: "48099",
      },
    ],
  },
  sg: {
    countryCode: "SG",
    countryName: "Singapore",
    samples: [
      {
        street: "1 Raffles Place",
        city: "Singapore",
        state: "Central Region",
        zipCode: "048616",
      },
    ],
  },
  nl: {
    randomUserNat: "nl",
    countryCode: "NL",
    countryName: "Netherlands",
    samples: [
      {
        street: "Dam 1",
        city: "Amsterdam",
        state: "Noord-Holland",
        zipCode: "1012 JS",
      },
    ],
  },
  th: {
    countryCode: "TH",
    countryName: "Thailand",
    samples: [
      {
        street: "999 Rama I Road",
        city: "Bangkok",
        state: "Bangkok",
        zipCode: "10330",
      },
      {
        street: "120 Moo 1 Nimmanhaemin Road",
        city: "Chiang Mai",
        state: "Chiang Mai",
        zipCode: "50200",
      },
    ],
  },
  vn: {
    countryCode: "VN",
    countryName: "Vietnam",
    samples: [
      {
        street: "26 Le Loi",
        city: "Ho Chi Minh City",
        state: "Ho Chi Minh City",
        zipCode: "700000",
      },
      {
        street: "1 Dinh Tien Hoang",
        city: "Hanoi",
        state: "Hanoi",
        zipCode: "100000",
      },
    ],
  },
  au: {
    randomUserNat: "au",
    countryCode: "AU",
    countryName: "Australia",
    samples: [
      {
        street: "1 Macquarie Street",
        city: "Sydney",
        state: "New South Wales",
        zipCode: "2000",
      },
    ],
  },
  hk: {
    countryCode: "HK",
    countryName: "Hong Kong",
    samples: [
      {
        street: "1 Queen's Road Central",
        city: "Central",
        state: "Hong Kong Island",
        zipCode: "",
      },
      {
        street: "88 Queensway",
        city: "Admiralty",
        state: "Hong Kong Island",
        zipCode: "",
      },
    ],
  },
  fr: {
    randomUserNat: "fr",
    countryCode: "FR",
    countryName: "France",
    samples: [
      {
        street: "55 Rue du Faubourg Saint-Honore",
        city: "Paris",
        state: "Ile-de-France",
        zipCode: "75008",
      },
    ],
  },
  my: {
    countryCode: "MY",
    countryName: "Malaysia",
    samples: [
      {
        street: "Jalan Ampang 88",
        city: "Kuala Lumpur",
        state: "Wilayah Persekutuan",
        zipCode: "50450",
      },
      {
        street: "10 Lebuh Pantai",
        city: "George Town",
        state: "Penang",
        zipCode: "10300",
      },
    ],
  },
  ph: {
    countryCode: "PH",
    countryName: "Philippines",
    samples: [
      {
        street: "Roxas Boulevard 1",
        city: "Manila",
        state: "Metro Manila",
        zipCode: "1000",
      },
      {
        street: "MJ Cuenco Avenue 12",
        city: "Cebu City",
        state: "Cebu",
        zipCode: "6000",
      },
    ],
  },
};