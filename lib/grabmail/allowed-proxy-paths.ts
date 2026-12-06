/** GrabMail 代理仅允许 v1/mailbox 与 v1/message/* */
export const isAllowedGrabMailProxyPath = (
  pathSegments: string[]
): boolean => {
  if (pathSegments[0] !== "v1") {
    return false;
  }
  const resource = pathSegments[1];
  if (resource === "mailbox") {
    return pathSegments.length === 2;
  }
  if (resource === "message") {
    return pathSegments.length === 3 && Boolean(pathSegments[2]);
  }
  return false;
};