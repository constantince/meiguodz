import type { AddressRegion } from "./address-data";
import {
  computeAgeFromIsoDate,
  type VirtualGender,
  type VirtualIdentity,
} from "./identity-data";

const randomInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const randomElement = <T,>(arr: T[]): T =>
  arr[Math.floor(Math.random() * arr.length)];

type IdentityNameEntry = {
  english: string;
  /** 当地文字姓名；英语国家可省略 */
  native?: string;
};

type RegionalIdentityPool = {
  names: IdentityNameEntry[];
  phone: () => string;
  emailDomains: string[];
};

const POOLS: Record<Exclude<AddressRegion, "us">, RegionalIdentityPool> = {
  jp: {
    names: [
      { native: "田中 太郎", english: "Taro Tanaka" },
      { native: "佐藤 花子", english: "Hanako Sato" },
      { native: "鈴木 健太", english: "Kenta Suzuki" },
      { native: "高橋 美咲", english: "Misaki Takahashi" },
      { native: "伊藤 葵", english: "Aoi Ito" },
      { native: "渡辺 翔太", english: "Shota Watanabe" },
      { native: "山本 陽菜", english: "Hina Yamamoto" },
      { native: "中村 大輝", english: "Daiki Nakamura" },
    ],
    phone: () =>
      `0${randomElement(["70", "80", "90"])}-${randomInt(1000, 9999)}-${randomInt(1000, 9999)}`,
    emailDomains: ["gmail.com", "yahoo.co.jp", "outlook.jp", "icloud.com"],
  },
  cn: {
    names: [
      { native: "王伟", english: "Wei Wang" },
      { native: "李娜", english: "Na Li" },
      { native: "张明", english: "Ming Zhang" },
      { native: "刘芳", english: "Fang Liu" },
      { native: "陈磊", english: "Lei Chen" },
      { native: "赵静", english: "Jing Zhao" },
      { native: "杨洋", english: "Yang Yang" },
      { native: "黄婷", english: "Ting Huang" },
    ],
    phone: () =>
      `1${randomElement(["3", "5", "7", "8", "9"])}${randomInt(100000000, 999999999)}`,
    emailDomains: ["163.com", "qq.com", "126.com", "gmail.com"],
  },
  tw: {
    names: [
      { native: "陳怡君", english: "Yi-Chun Chen" },
      { native: "林志豪", english: "Chih-Hao Lin" },
      { native: "王淑芬", english: "Shu-Fen Wang" },
      { native: "張家豪", english: "Chia-Hao Chang" },
      { native: "劉雅婷", english: "Ya-Ting Liu" },
      { native: "蔡柏睿", english: "Bo-Rui Tsai" },
      { native: "吳佳穎", english: "Chia-Ying Wu" },
      { native: "許建宏", english: "Chien-Hung Hsu" },
    ],
    phone: () =>
      `09${randomInt(10, 99)}-${randomInt(100, 999)}-${randomInt(100, 999)}`,
    emailDomains: ["gmail.com", "yahoo.com.tw", "hotmail.com", "pchome.com.tw"],
  },
  hk: {
    names: [
      { native: "陳嘉豪", english: "Ka Ho Chan" },
      { native: "黃美玲", english: "Mei Ling Wong" },
      { native: "李志強", english: "Chi Keung Lee" },
      { native: "張敏儀", english: "Man Yee Cheung" },
      { native: "何俊傑", english: "Chun Kit Ho" },
      { native: "林詠珊", english: "Wing Shan Lam" },
    ],
    phone: () => `${randomInt(5100, 6999)} ${randomInt(1000, 9999)}`,
    emailDomains: ["gmail.com", "yahoo.com.hk", "hotmail.com", "outlook.com"],
  },
  kr: {
    names: [
      { native: "김민준", english: "Min-jun Kim" },
      { native: "이서연", english: "Seo-yeon Lee" },
      { native: "박지우", english: "Ji-woo Park" },
      { native: "최도윤", english: "Do-yun Choi" },
      { native: "정하윤", english: "Ha-yoon Jung" },
      { native: "강준서", english: "Jun-seo Kang" },
    ],
    phone: () => `010-${randomInt(1000, 9999)}-${randomInt(1000, 9999)}`,
    emailDomains: ["gmail.com", "naver.com", "daum.net", "kakao.com"],
  },
  ru: {
    names: [
      { native: "Иван Иванов", english: "Ivan Ivanov" },
      { native: "Анна Смирнова", english: "Anna Smirnova" },
      { native: "Дмитрий Кузнецов", english: "Dmitry Kuznetsov" },
      { native: "Елена Попова", english: "Elena Popova" },
      { native: "Алексей Волков", english: "Alexei Volkov" },
      { native: "Ольга Соколова", english: "Olga Sokolova" },
    ],
    phone: () =>
      `+7 ${randomInt(900, 999)} ${randomInt(100, 999)}-${randomInt(10, 99)}-${randomInt(10, 99)}`,
    emailDomains: ["gmail.com", "mail.ru", "yandex.ru", "outlook.com"],
  },
  th: {
    names: [
      { native: "สมชาย ใจดี", english: "Somchai Jaidee" },
      { native: "สิริพร วงศ์สุวรรณ", english: "Siriporn Wongsawan" },
      { native: "กิตติศักดิ์ บุญมี", english: "Kittisak Boonma" },
      { native: "วรัญญา รัตนา", english: "Waranya Rattana" },
      { native: "อนันต์ ทองไชย", english: "Anan Thongchai" },
      { native: "พรทิพย์ แสงทอง", english: "Pornthip Saetang" },
    ],
    phone: () =>
      `0${randomElement(["8", "9"])}-${randomInt(1000, 9999)}-${randomInt(1000, 9999)}`,
    emailDomains: ["gmail.com", "hotmail.com", "yahoo.com", "outlook.com"],
  },
  vn: {
    names: [
      { native: "Nguyễn Minh Anh", english: "Minh Anh Nguyen" },
      { native: "Trần Đức Huy", english: "Duc Huy Tran" },
      { native: "Lê Thị Lan", english: "Thi Lan Le" },
      { native: "Phạm Quốc Tuấn", english: "Quoc Tuan Pham" },
      { native: "Hoàng Thu Hương", english: "Thu Huong Hoang" },
      { native: "Võ Gia Linh", english: "Gia Linh Vo" },
    ],
    phone: () =>
      `0${randomElement(["3", "7", "8", "9"])}${randomInt(10000000, 99999999)}`,
    emailDomains: ["gmail.com", "yahoo.com", "outlook.com", "vnn.vn"],
  },
  de: {
    names: [
      { native: "Hans Müller", english: "Hans Muller" },
      { native: "Emma Schmidt", english: "Emma Schmidt" },
      { native: "Leon Fischer", english: "Leon Fischer" },
      { native: "Mia Wagner", english: "Mia Wagner" },
      { native: "Finn Hoffmann", english: "Finn Hoffmann" },
      { native: "Hannah Becker", english: "Hannah Becker" },
    ],
    phone: () => `+49 ${randomInt(150, 179)} ${randomInt(1000000, 9999999)}`,
    emailDomains: ["gmail.com", "gmx.de", "web.de", "outlook.de"],
  },
  fr: {
    names: [
      { native: "Louis Martin", english: "Louis Martin" },
      { native: "Chloé Dubois", english: "Chloe Dubois" },
      { native: "Gabriel Bernard", english: "Gabriel Bernard" },
      { native: "Léa Petit", english: "Lea Petit" },
      { native: "Hugo Moreau", english: "Hugo Moreau" },
      { native: "Camille Laurent", english: "Camille Laurent" },
    ],
    phone: () =>
      `+33 ${randomElement(["6", "7"])} ${randomInt(10, 99)} ${randomInt(10, 99)} ${randomInt(10, 99)} ${randomInt(10, 99)}`,
    emailDomains: ["gmail.com", "orange.fr", "free.fr", "outlook.fr"],
  },
  es: {
    names: [
      { native: "Hugo García", english: "Hugo Garcia" },
      { native: "Lucía Fernández", english: "Lucia Fernandez" },
      { native: "Pablo Rodríguez", english: "Pablo Rodriguez" },
      { native: "Sofía Martínez", english: "Sofia Martinez" },
      { native: "Daniel López", english: "Daniel Lopez" },
      { native: "María Sánchez", english: "Maria Sanchez" },
    ],
    phone: () =>
      `+34 ${randomInt(600, 699)} ${randomInt(10, 99)} ${randomInt(10, 99)} ${randomInt(10, 99)}`,
    emailDomains: ["gmail.com", "hotmail.es", "outlook.es", "yahoo.es"],
  },
  it: {
    names: [
      { native: "Leonardo Rossi", english: "Leonardo Rossi" },
      { native: "Giulia Ferrari", english: "Giulia Ferrari" },
      { native: "Francesco Russo", english: "Francesco Russo" },
      { native: "Sofia Romano", english: "Sofia Romano" },
      { native: "Lorenzo Colombo", english: "Lorenzo Colombo" },
      { native: "Aurora Ricci", english: "Aurora Ricci" },
    ],
    phone: () =>
      `+39 ${randomInt(320, 399)} ${randomInt(1000000, 9999999)}`,
    emailDomains: ["gmail.com", "libero.it", "outlook.it", "yahoo.it"],
  },
  nl: {
    names: [
      { native: "Daan de Jong", english: "Daan de Jong" },
      { native: "Sophie van Dijk", english: "Sophie van Dijk" },
      { native: "Sem Bakker", english: "Sem Bakker" },
      { native: "Julia Jansen", english: "Julia Jansen" },
      { native: "Lucas Visser", english: "Lucas Visser" },
      { native: "Anna de Vries", english: "Anna de Vries" },
    ],
    phone: () => `+31 6${randomInt(10000000, 99999999)}`,
    emailDomains: ["gmail.com", "ziggo.nl", "kpnmail.nl", "outlook.com"],
  },
  tr: {
    names: [
      { native: "Mehmet Yılmaz", english: "Mehmet Yilmaz" },
      { native: "Ayşe Demir", english: "Ayse Demir" },
      { native: "Mustafa Kaya", english: "Mustafa Kaya" },
      { native: "Zeynep Çelik", english: "Zeynep Celik" },
      { native: "Emre Öztürk", english: "Emre Ozturk" },
      { native: "Elif Şahin", english: "Elif Sahin" },
    ],
    phone: () =>
      `+90 ${randomInt(530, 559)} ${randomInt(100, 999)} ${randomInt(10, 99)} ${randomInt(10, 99)}`,
    emailDomains: ["gmail.com", "hotmail.com", "outlook.com", "yahoo.com"],
  },
  my: {
    names: [
      { native: "Ahmad bin Abdullah", english: "Ahmad Abdullah" },
      { native: "Siti Nurul Hassan", english: "Siti Nurul Hassan" },
      { native: "陈伟杰", english: "Wei Jie Tan" },
      { native: "Priya d/o Raj", english: "Priya Raj" },
      { native: "Muhammad Hafiz Ibrahim", english: "Muhammad Hafiz Ibrahim" },
      { native: "李盈盈", english: "Li Ying Wong" },
    ],
    phone: () =>
      `01${randomElement(["0", "1", "2", "3", "6", "7", "8", "9"])}-${randomInt(100, 999)} ${randomInt(1000, 9999)}`,
    emailDomains: ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com"],
  },
  gb: {
    names: [
      { english: "Oliver Smith" },
      { english: "Amelia Jones" },
      { english: "George Williams" },
      { english: "Isla Brown" },
      { english: "Harry Taylor" },
      { english: "Emily Davies" },
    ],
    phone: () => `+44 ${randomInt(7400, 7999)} ${randomInt(100000, 999999)}`,
    emailDomains: ["gmail.com", "outlook.com", "yahoo.co.uk", "icloud.com"],
  },
  ca: {
    names: [
      { english: "Liam Tremblay" },
      { english: "Emma Wilson" },
      { english: "Noah Gagnon" },
      { english: "Olivia Roy" },
      { english: "Lucas MacDonald" },
      { english: "Sophia Lee" },
    ],
    phone: () =>
      `+1 ${randomInt(204, 905)}-${randomInt(200, 999)}-${randomInt(1000, 9999)}`,
    emailDomains: ["gmail.com", "shaw.ca", "bell.net", "yahoo.ca"],
  },
  au: {
    names: [
      { english: "Charlotte Smith" },
      { english: "Oliver Jones" },
      { english: "Amelia Wilson" },
      { english: "Jack Brown" },
      { english: "Isla Taylor" },
      { english: "William Anderson" },
    ],
    phone: () =>
      `+61 4${randomInt(10, 99)} ${randomInt(100, 999)} ${randomInt(100, 999)}`,
    emailDomains: ["gmail.com", "outlook.com", "yahoo.com.au", "bigpond.com"],
  },
  sg: {
    names: [
      { english: "Ryan Tan" },
      { english: "Chloe Lim" },
      { english: "Ethan Wong" },
      { english: "Aisha Rahman" },
      { english: "Jayden Ng" },
      { english: "Emily Goh" },
    ],
    phone: () => `+65 ${randomInt(8000, 9999)} ${randomInt(1000, 9999)}`,
    emailDomains: ["gmail.com", "yahoo.com.sg", "outlook.com", "hotmail.com"],
  },
  ph: {
    names: [
      { english: "Jose Santos" },
      { english: "Maria Reyes" },
      { english: "Juan Cruz" },
      { english: "Angela Bautista" },
      { english: "Mark Garcia" },
      { english: "Grace Mendoza" },
    ],
    phone: () =>
      `09${randomInt(10, 99)} ${randomInt(100, 999)} ${randomInt(1000, 9999)}`,
    emailDomains: ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com"],
  },
  ar: {
    names: [
      { english: "Santiago Gonzalez" },
      { english: "Valentina Fernandez" },
      { english: "Mateo Lopez" },
      { english: "Camila Rodriguez" },
      { english: "Benjamin Perez" },
      { english: "Martina Gomez" },
    ],
    phone: () =>
      `+54 ${randomInt(11, 11)} ${randomInt(3000, 5999)}-${randomInt(1000, 9999)}`,
    emailDomains: ["gmail.com", "yahoo.com.ar", "outlook.com", "hotmail.com"],
  },
};

const buildIdentity = (pool: RegionalIdentityPool): VirtualIdentity => {
  const nameEntry = randomElement(pool.names);
  const fullName = nameEntry.english;
  const fullNameNative = nameEntry.native?.trim() || undefined;
  const gender: VirtualGender = Math.random() < 0.5 ? "male" : "female";
  const phone = pool.phone();
  const [englishFirst = "user", englishLast = "test"] = fullName.split(/\s+/);
  const localPart = `${englishFirst}.${englishLast}`
    .toLowerCase()
    .replace(/\s+/g, ".")
    .replace(/[^a-z0-9.]/g, "");
  const email = `${localPart}${randomInt(1, 999)}@${randomElement(pool.emailDomains)}`;
  const year = randomInt(1975, 2002);
  const month = randomInt(1, 12);
  const day = randomInt(1, new Date(year, month, 0).getDate());
  const dateOfBirth = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  return {
    fullName,
    fullNameNative,
    gender,
    age: computeAgeFromIsoDate(dateOfBirth),
    phone,
    email,
    dateOfBirth,
  };
};

/** 按国家/地区生成本地虚拟身份（姓名、电话、邮箱格式与当地常用习惯一致） */
export const generateRegionalIdentityFallback = (
  region: Exclude<AddressRegion, "us">
): VirtualIdentity => buildIdentity(POOLS[region]);

/** randomuser 返回后，尽量为非英语国家补上本地姓名（若 API 仅给拉丁名则从池中配对） */
export const enrichIdentityWithNativeName = (
  region: Exclude<AddressRegion, "us">,
  identity: VirtualIdentity
): VirtualIdentity => {
  if (identity.fullNameNative?.trim()) return identity;

  const pool = POOLS[region];
  const match = pool.names.find(
    (entry) =>
      entry.english.localeCompare(identity.fullName, undefined, {
        sensitivity: "accent",
      }) === 0
  );
  if (match?.native) {
    return { ...identity, fullNameNative: match.native };
  }

  if (region === "gb" || region === "ca" || region === "au" || region === "sg" || region === "ph" || region === "ar") {
    return identity;
  }

  const guessed = pool.names.find((entry) => {
    const apiParts = identity.fullName.toLowerCase().split(/\s+/);
    const enParts = entry.english.toLowerCase().split(/\s+/);
    return apiParts.some((p) => enParts.includes(p));
  });
  if (guessed?.native) {
    return { ...identity, fullNameNative: guessed.native };
  }

  const fallback = randomElement(
    pool.names.filter((entry) => Boolean(entry.native))
  );
  if (fallback?.native) {
    return {
      ...identity,
      fullNameNative: fallback.native,
      fullName: fallback.english,
    };
  }

  return identity;
};