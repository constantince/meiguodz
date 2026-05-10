import type { VirtualIdentity } from "./identity-data";

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** Luhn 校验（16 位数字字符串） */
const isValidLuhn = (digits: string): boolean => {
  if (!/^\d+$/.test(digits)) return false;
  let sum = 0;
  let alt = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = parseInt(digits[i]!, 10);
    if (alt) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alt = !alt;
  }
  return sum % 10 === 0;
};

/** 生成通过 Luhn 的 16 位 Visa 号（首位 4） */
const generateVisaPanDigits = (): string => {
  const body: string[] = ["4"];
  for (let i = 0; i < 14; i++) {
    body.push(String(randomInt(0, 9)));
  }
  for (let check = 0; check <= 9; check++) {
    const candidate = body.join("") + check;
    if (isValidLuhn(candidate)) return candidate;
  }
  return "4532015112830366";
};

export type VirtualCreditCard = {
  /** 连续 16 位，复制用 */
  numberDigits: string;
  /** 四位分组展示 */
  numberFormatted: string;
  holderName: string;
  expiry: string;
  cvv: string;
  brand: string;
};

/**
 * 虚拟信用卡：随机但符合 Luhn 的卡号，仅供测试/演示，无任何支付能力。
 */
export const generateVirtualCreditCard = (
  identity: VirtualIdentity
): VirtualCreditCard => {
  const numberDigits = generateVisaPanDigits();
  const numberFormatted = numberDigits.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
  const month = String(randomInt(1, 12)).padStart(2, "0");
  const year = String(randomInt(28, 35));
  const cvv = String(randomInt(100, 999));

  return {
    numberDigits,
    numberFormatted,
    holderName: identity.fullName.toUpperCase(),
    expiry: `${month}/${year}`,
    cvv,
    brand: "Visa",
  };
};
