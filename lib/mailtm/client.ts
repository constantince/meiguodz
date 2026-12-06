import {
  MailTmError,
  type MailTmAccount,
  type MailTmDomain,
  type MailTmHydraCollection,
  type MailTmMessageDetail,
  type MailTmMessageSummary,
  type MailTmToken,
} from "./types";

/** 浏览器经同源 API 转发，避免 Mail.tm 对前端域名的 CORS 限制 */
const API_BASE = "/api/mailtm";

const parseErrorMessage = async (response: Response): Promise<string> => {
  try {
    const data = (await response.json()) as {
      message?: string;
      detail?: string;
      "hydra:description"?: string;
    };
    return (
      data.message ??
      data.detail ??
      data["hydra:description"] ??
      `HTTP ${response.status}`
    );
  } catch {
    return `HTTP ${response.status}`;
  }
};

const mailTmFetch = async <T>(
  path: string,
  options: RequestInit = {}
): Promise<T> => {
  const method = (options.method ?? "GET").toUpperCase();
  const headers: Record<string, string> = {
    Accept: "application/ld+json",
    ...(options.headers as Record<string, string> | undefined),
  };
  if (method !== "GET" && method !== "HEAD") {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const message = await parseErrorMessage(response);
    throw new MailTmError(message, response.status);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
};

export const fetchActiveDomains = async (): Promise<MailTmDomain[]> => {
  const data = await mailTmFetch<MailTmHydraCollection<MailTmDomain>>(
    "/domains?page=1"
  );
  return (data["hydra:member"] ?? []).filter((item) => item.isActive);
};

export const createMailTmAccount = async (
  address: string,
  password: string
): Promise<MailTmAccount> => {
  return mailTmFetch<MailTmAccount>("/accounts", {
    method: "POST",
    body: JSON.stringify({ address, password }),
  });
};

export const fetchMailTmToken = async (
  address: string,
  password: string
): Promise<MailTmToken> => {
  return mailTmFetch<MailTmToken>("/token", {
    method: "POST",
    body: JSON.stringify({ address, password }),
  });
};

export const fetchMessages = async (
  token: string,
  page = 1
): Promise<{ items: MailTmMessageSummary[]; total: number }> => {
  const data = await mailTmFetch<MailTmHydraCollection<MailTmMessageSummary>>(
    `/messages?page=${page}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return {
    items: data["hydra:member"] ?? [],
    total: data["hydra:totalItems"] ?? 0,
  };
};

export const fetchMessageDetail = async (
  token: string,
  messageId: string
): Promise<MailTmMessageDetail> => {
  return mailTmFetch<MailTmMessageDetail>(`/messages/${messageId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const deleteMailTmAccount = async (
  token: string,
  accountId: string
): Promise<void> => {
  await mailTmFetch<void>(`/accounts/${accountId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const createRandomLocalPart = (): string => {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let part = "mg";
  for (let i = 0; i < 10; i += 1) {
    part += chars[Math.floor(Math.random() * chars.length)];
  }
  return part;
};

export const generateMailPassword = (): string => {
  const chars =
    "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#";
  let password = "";
  for (let i = 0; i < 16; i += 1) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }
  return password;
};

export const provisionMailTmMailbox = async (): Promise<{
  accountId: string;
  address: string;
  password: string;
  token: string;
}> => {
  const domains = await fetchActiveDomains();
  const domain = domains.find((item) => !item.isPrivate) ?? domains[0];
  if (!domain) {
    throw new Error("No active Mail.tm domain available");
  }

  const localPart = createRandomLocalPart();
  const address = `${localPart}@${domain.domain}`;
  const password = generateMailPassword();

  const account = await createMailTmAccount(address, password);
  const tokenResponse = await fetchMailTmToken(address, password);

  return {
    accountId: account.id,
    address,
    password,
    token: tokenResponse.token,
  };
};

export const refreshMailTmToken = async (
  address: string,
  password: string
): Promise<string> => {
  const tokenResponse = await fetchMailTmToken(address, password);
  return tokenResponse.token;
};