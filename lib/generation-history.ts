import type {
  AddressMode,
  AddressRegion,
  GeneratedAddress,
} from "./address-data";
import type { VirtualIdentity } from "./identity-data";
import type { VirtualCreditCard } from "./virtual-credit-card";

export const GENERATION_HISTORY_STORAGE_KEY = "meiguodz-generation-history-v1";
export const GENERATION_HISTORY_MAX = 10;

export type GenerationHistoryEntry = {
  id: string;
  savedAt: number;
  region: AddressRegion;
  mode: AddressMode;
  address: GeneratedAddress;
  identity: VirtualIdentity;
  virtualCreditCard: VirtualCreditCard;
};

const fingerprintOf = (entry: Omit<GenerationHistoryEntry, "id" | "savedAt">) =>
  [
    entry.region,
    entry.mode,
    entry.address.fullAddress,
    entry.identity.email,
    entry.identity.dateOfBirth,
    entry.identity.fullName,
    entry.identity.fullNameNative ?? "",
  ].join("|");

export const createHistoryEntry = (input: {
  region: AddressRegion;
  mode: AddressMode;
  address: GeneratedAddress;
  identity: VirtualIdentity;
  virtualCreditCard: VirtualCreditCard;
}): GenerationHistoryEntry => ({
  id: `gen-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
  savedAt: Date.now(),
  ...input,
});

const isValidEntry = (value: unknown): value is GenerationHistoryEntry => {
  if (!value || typeof value !== "object") return false;
  const entry = value as GenerationHistoryEntry;
  return (
    typeof entry.id === "string" &&
    typeof entry.savedAt === "number" &&
    typeof entry.region === "string" &&
    typeof entry.address?.fullAddress === "string" &&
    typeof entry.identity?.fullName === "string" &&
    typeof entry.identity?.dateOfBirth === "string"
  );
};

export const loadGenerationHistory = (): GenerationHistoryEntry[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(GENERATION_HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidEntry);
  } catch {
    return [];
  }
};

const persistGenerationHistory = (entries: GenerationHistoryEntry[]) => {
  try {
    localStorage.setItem(
      GENERATION_HISTORY_STORAGE_KEY,
      JSON.stringify(entries.slice(0, GENERATION_HISTORY_MAX))
    );
  } catch {
    // quota or private mode
  }
};

/** 将当前生成结果写入历史（去重后插到最前，最多保留 GENERATION_HISTORY_MAX 条） */
export const appendGenerationHistory = (
  entry: GenerationHistoryEntry
): GenerationHistoryEntry[] => {
  if (typeof window === "undefined") return [];
  const fp = fingerprintOf(entry);
  const existing = loadGenerationHistory().filter(
    (item) => fingerprintOf(item) !== fp
  );
  const next = [entry, ...existing].slice(0, GENERATION_HISTORY_MAX);
  persistGenerationHistory(next);
  return next;
};

export const clearGenerationHistory = (): void => {
  try {
    localStorage.removeItem(GENERATION_HISTORY_STORAGE_KEY);
  } catch {
    // ignore
  }
};

export const removeGenerationHistoryEntry = (id: string): GenerationHistoryEntry[] => {
  const next = loadGenerationHistory().filter((item) => item.id !== id);
  persistGenerationHistory(next);
  return next;
};