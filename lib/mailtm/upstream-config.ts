const DEFAULT_MAILTM_ORIGIN = "https://api.mail.tm";

/** 去掉末尾斜杠，以及误填的同站代理路径 `/api/mailtm` */
export const normalizeMailTmUpstreamOrigin = (raw?: string): string => {
  if (!raw?.trim()) {
    return DEFAULT_MAILTM_ORIGIN;
  }

  let origin = raw.trim().replace(/\/+$/, "");
  origin = origin.replace(/\/api\/mailtm$/i, "");
  return origin;
};

export const getMailTmUpstreamOrigin = (): string =>
  normalizeMailTmUpstreamOrigin(process.env.MAILTM_UPSTREAM_ORIGIN);

export const isDirectMailTmUpstream = (origin: string): boolean =>
  origin === DEFAULT_MAILTM_ORIGIN;

export const getMailTmUpstreamHost = (origin: string): string => {
  try {
    return new URL(origin).host;
  } catch {
    return "invalid-upstream-url";
  }
};