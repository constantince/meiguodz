import type { MailTmSession } from "./types";

export const MAILTM_SESSION_STORAGE_KEY = "meiguodz-mailtm-session-v1";

export const loadMailTmSession = (): MailTmSession | null => {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(MAILTM_SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as MailTmSession;
    if (
      !parsed?.address ||
      !parsed.password ||
      !parsed.token ||
      !parsed.accountId
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
};

export const saveMailTmSession = (session: MailTmSession): void => {
  try {
    localStorage.setItem(MAILTM_SESSION_STORAGE_KEY, JSON.stringify(session));
  } catch {
    // ignore quota / private mode
  }
};

export const clearMailTmSession = (): void => {
  try {
    localStorage.removeItem(MAILTM_SESSION_STORAGE_KEY);
  } catch {
    // ignore
  }
};