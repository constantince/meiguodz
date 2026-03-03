// 常见英文名（美国）- 仅作 API 失败时的 fallback
const FIRST_NAMES = [
  "James", "Michael", "Robert", "David", "William", "John", "Richard",
  "Joseph", "Thomas", "Charles", "Mary", "Patricia", "Jennifer", "Linda",
  "Elizabeth", "Barbara", "Susan", "Jessica", "Sarah", "Karen",
  "Emily", "Ashley", "Amanda", "Michelle", "Stephanie",
];

const LAST_NAMES = [
  "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller",
  "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Wilson",
  "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin",
  "Lee", "Thompson", "White", "Harris", "Clark", "Lewis",
];

const EMAIL_DOMAINS = [
  "gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "icloud.com",
  "mail.com", "protonmail.com", "aol.com", "ymail.com",
];

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export interface VirtualIdentity {
  fullName: string;
  phone: string;
  email: string;
  dateOfBirth: string;
}

/**
 * 从 randomuser.me API 解析身份信息
 */
function parseRandomUserToIdentity(
  user: {
    name?: { first?: string; last?: string };
    email?: string;
    phone?: string;
    cell?: string;
    dob?: { date?: string };
  },
): VirtualIdentity {
  const firstName = user.name?.first ?? "Unknown";
  const lastName = user.name?.last ?? "User";
  const fullName = `${firstName} ${lastName}`;
  const phone = user.phone ?? user.cell ?? "";
  const email = user.email ?? "";
  const dobDate = user.dob?.date ?? "";
  const dateOfBirth =
    dobDate.length >= 10 ? dobDate.slice(0, 10) : dobDate;

  return {
    fullName,
    phone,
    email,
    dateOfBirth: dateOfBirth || "1980-01-01",
  };
}

/**
 * 服务端：通过 randomuser.me API 生成虚拟身份信息
 * API 失败时 fallback 到本地生成
 */
export async function generateVirtualIdentityServer(): Promise<VirtualIdentity> {
  try {
    const response = await fetch(
      "https://randomuser.me/api/?nat=us&results=1",
      { next: { revalidate: 0 } },
    );

    if (!response.ok) return generateVirtualIdentityFallback();

    const data = await response.json();
    const results = data.results ?? [];
    const user = results[0];

    if (user) {
      return parseRandomUserToIdentity(user);
    }
  } catch {
    // Fallback to local
  }
  return generateVirtualIdentityFallback();
}

/**
 * 本地生成虚拟身份（仅作 API 失败时的 fallback）
 */
export function generateVirtualIdentityFallback(): VirtualIdentity {
  const firstName = randomElement(FIRST_NAMES);
  const lastName = randomElement(LAST_NAMES);
  const fullName = `${firstName} ${lastName}`;

  const areaCode = randomInt(200, 999);
  const prefix = randomInt(200, 999);
  const lineNumber = randomInt(1000, 9999);
  const phone = `(${areaCode}) ${prefix}-${lineNumber}`;

  const baseEmail = `${firstName.toLowerCase()}.${lastName.toLowerCase()}`;
  const suffix = randomInt(1, 999);
  const email = `${baseEmail}${suffix}@${randomElement(EMAIL_DOMAINS)}`;

  const year = randomInt(1950, 2000);
  const month = randomInt(1, 12);
  const daysInMonth = new Date(year, month, 0).getDate();
  const day = randomInt(1, daysInMonth);
  const dateOfBirth = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  return {
    fullName,
    phone,
    email,
    dateOfBirth,
  };
}

/**
 * @deprecated 请使用 generateVirtualIdentityServer()
 * 保留用于向后兼容
 */
export function generateVirtualIdentity(): VirtualIdentity {
  return generateVirtualIdentityFallback();
}
