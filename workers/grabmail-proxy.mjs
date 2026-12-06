/**
 * GrabMail 上游代理（可选，部署在 Cloudflare Workers 等）。
 * 若 Vercel 直连 grabmail.io 受限，可设置环境变量 GRABMAIL_UPSTREAM_PROXY 指向此 Worker。
 *
 * 部署：npx wrangler deploy workers/grabmail-proxy.mjs --name meiguodz-grabmail
 */
const UPSTREAM = "https://grabmail.io/api";

const ALLOWED = (segments) => {
  if (segments[0] !== "v1") return false;
  if (segments[1] === "mailbox" && segments.length === 2) return true;
  if (segments[1] === "message" && segments.length === 3) return true;
  return false;
};

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const prefix = "/api/grabmail/";
    if (!url.pathname.startsWith(prefix)) {
      return new Response("Not found", { status: 404 });
    }
    const rest = url.pathname.slice(prefix.length);
    const segments = rest.split("/").filter(Boolean);
    if (!ALLOWED(segments)) {
      return new Response(JSON.stringify({ message: "Forbidden path" }), {
        status: 403,
        headers: { "Content-Type": "application/json" },
      });
    }
    const target = `${UPSTREAM}/${segments.map(encodeURIComponent).join("/")}${url.search}`;
    const headers = new Headers();
    headers.set("Accept", request.headers.get("Accept") ?? "application/json");
    headers.set("User-Agent", "meiguodz-grabmail-proxy/1.0");
    return fetch(target, {
      method: request.method,
      headers,
    });
  },
};