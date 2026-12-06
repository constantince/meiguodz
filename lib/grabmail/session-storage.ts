import type { GrabMailSession } from "./types";

export const GRABMAIL_SESSION_STORAGE_KEY = "meiguodz-grabmail-session-v1";

const LEGACY_MAILTM_KEY = "meiguodz-mailtm-session-v1";

export const loadGrabMailSession = (): GrabMailSession | null => {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(GRABMAIL_SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GrabMailSession;
    if (!parsed?.address?.includes("@")) {
      return null;
    }
    return {
      address: parsed.address,
      createdAt: parsed.createdAt ?? Date.now(),
    };
  } catch {
    return null;
  }
};

export const saveGrabMailSession = (session: GrabMailSession): void => {
  try {
    localStorage.setItem(GRABMAIL_SESSION_STORAGE_KEY, JSON.stringify(session));
    localStorage.removeItem(LEGACY_MAILTM_KEY);
  } catch {
    // ignore quota / private mode
  }
};

export const clearGrabMailSession = (): void => {
  try {
    localStorage.removeItem(GRABMAIL_SESSION_STORAGE_KEY);
  } catch {
    // ignore
  }
};