import type { VirtualIdentity } from "./identity-data";

const SECURITY_QUESTIONS = [
  "What was the name of your first pet?",
  "What city were you born in?",
  "What is your mother's maiden name?",
  "What was the model of your first car?",
  "What is the name of your elementary school?",
  "What was your childhood nickname?",
];

const PASSWORD_CHARS =
  "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*";

const randomInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const randomElement = <T,>(arr: T[]): T =>
  arr[Math.floor(Math.random() * arr.length)];

export const generateStrongPassword = (length = 16): string => {
  const chars = PASSWORD_CHARS.split("");
  let password = [
    randomElement("ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")),
    randomElement("abcdefghijklmnopqrstuvwxyz".split("")),
    randomElement("0123456789".split("")),
    randomElement("!@#$%&*".split("")),
  ];
  while (password.length < length) {
    password.push(randomElement(chars));
  }
  for (let i = password.length - 1; i > 0; i -= 1) {
    const j = randomInt(0, i);
    [password[i], password[j]] = [password[j], password[i]];
  }
  return password.join("");
};

const deriveUsername = (identity: VirtualIdentity): string => {
  const fromEmail = identity.email.split("@")[0]?.trim();
  if (fromEmail && fromEmail.length >= 4) return fromEmail;
  const base = identity.fullName
    .toLowerCase()
    .replace(/\s+/g, ".")
    .replace(/[^a-z0-9.]/g, "");
  return `${base || "user.test"}${randomInt(10, 9999)}`;
};

const generateSecurityAnswer = (): string => {
  const words = [
    "Maple",
    "River",
    "Sunset",
    "Orion",
    "BlueSky",
    "Harbor",
    "Pine",
    "Marble",
  ];
  return `${randomElement(words)}${randomInt(10, 99)}`;
};

/** 为注册场景补充用户名、强密码与安全问答 */
export const attachIdentityAccountExtras = (
  identity: VirtualIdentity
): VirtualIdentity => ({
  ...identity,
  username: deriveUsername(identity),
  password: generateStrongPassword(),
  securityQuestion: randomElement(SECURITY_QUESTIONS),
  securityAnswer: generateSecurityAnswer(),
});