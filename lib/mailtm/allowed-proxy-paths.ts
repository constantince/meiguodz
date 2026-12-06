/** Mail.tm 代理仅允许这些 API 根路径，避免被滥用为通用开放代理 */
const ALLOWED_ROOTS = new Set(["domains", "accounts", "token", "messages"]);

export const isAllowedMailTmProxyPath = (pathSegments: string[]): boolean => {
  const root = pathSegments[0];
  if (!root) {
    return false;
  }
  return ALLOWED_ROOTS.has(root);
};