const DEFAULT_EXTERNAL_FETCH_MS = 8_000;

export const fetchWithTimeout = async (
  input: RequestInfo | URL,
  init?: RequestInit & { timeoutMs?: number }
): Promise<Response> => {
  const timeoutMs = init?.timeoutMs ?? DEFAULT_EXTERNAL_FETCH_MS;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const { timeoutMs: _omit, ...fetchInit } = init ?? {};

  try {
    return await fetch(input, {
      ...fetchInit,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
};