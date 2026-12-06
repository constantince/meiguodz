import { GRABMAIL_PUBLIC_DOMAINS } from "./constants";
import {
  GrabMailError,
  type TempMailFrom,
  type TempMailMessageDetail,
  type TempMailMessageSummary,
} from "./types";

const API_BASE = "/api/grabmail";

type GrabMailApiMessageSummary = {
  id: string;
  from: string;
  subject: string;
  date: string;
  seen: boolean;
  attachments: number;
};

type GrabMailApiMailboxResponse = {
  address: string;
  count: number;
  messages: GrabMailApiMessageSummary[];
};

type GrabMailApiMessageDetail = {
  id: string;
  from: string;
  to: string;
  subject: string;
  date: string;
  text?: string | null;
  html?: string | null;
};

const parseErrorMessage = async (response: Response): Promise<string> => {
  try {
    const data = (await response.json()) as {
      message?: string;
      error?: string;
    };
    return data.message ?? data.error ?? `HTTP ${response.status}`;
  } catch {
    return `HTTP ${response.status}`;
  }
};

const grabMailFetch = async <T>(
  path: string,
  options: RequestInit = {}
): Promise<T> => {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      Accept: "application/json",
      ...(options.headers as Record<string, string> | undefined),
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const message = await parseErrorMessage(response);
    throw new GrabMailError(message, response.status);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
};

export const parseFromField = (from: string): TempMailFrom => {
  const trimmed = from.trim();
  const angle = trimmed.match(/^(.+?)\s*<([^>]+)>$/);
  if (angle) {
    return { name: angle[1].trim(), address: angle[2].trim() };
  }
  return { address: trimmed };
};

const mapSummary = (item: GrabMailApiMessageSummary): TempMailMessageSummary => ({
  id: item.id,
  subject: item.subject ?? "",
  intro: item.subject ?? "",
  from: parseFromField(item.from ?? ""),
  seen: Boolean(item.seen),
  hasAttachments: (item.attachments ?? 0) > 0,
  createdAt: item.date,
});

export const fetchMailbox = async (
  address: string
): Promise<{ items: TempMailMessageSummary[]; total: number }> => {
  const params = new URLSearchParams({ address });
  const data = await grabMailFetch<GrabMailApiMailboxResponse>(
    `/v1/mailbox?${params.toString()}`
  );
  const items = (data.messages ?? []).map(mapSummary);
  return { items, total: data.count ?? items.length };
};

export const fetchMessageDetail = async (
  mailbox: string,
  messageId: string
): Promise<TempMailMessageDetail> => {
  const params = new URLSearchParams({ mailbox });
  const data = await grabMailFetch<GrabMailApiMessageDetail>(
    `/v1/message/${encodeURIComponent(messageId)}?${params.toString()}`
  );
  const summary = mapSummary({
    id: data.id,
    from: data.from,
    subject: data.subject,
    date: data.date,
    seen: true,
    attachments: 0,
  });
  const htmlParts =
    typeof data.html === "string" && data.html.length > 0 ? [data.html] : [];
  return {
    ...summary,
    text: data.text ?? undefined,
    html: htmlParts.length > 0 ? htmlParts : undefined,
  };
};

export const deleteMessage = async (
  mailbox: string,
  messageId: string
): Promise<void> => {
  const params = new URLSearchParams({ mailbox });
  await grabMailFetch<void>(
    `/v1/message/${encodeURIComponent(messageId)}?${params.toString()}`,
    { method: "DELETE" }
  );
};

export const createRandomLocalPart = (): string => {
  const bytes = new Uint8Array(6);
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
};

export const provisionGrabMailAddress = (): string => {
  const domain =
    GRABMAIL_PUBLIC_DOMAINS[
      Math.floor(Math.random() * GRABMAIL_PUBLIC_DOMAINS.length)
    ];
  return `mg-${createRandomLocalPart()}@${domain}`;
};