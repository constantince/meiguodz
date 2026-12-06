/**
 * Mail.tm 上游代理（部署在 Cloudflare Workers 等非 Vercel 环境）。
 * Mail.tm 会拒绝 Vercel 数据中心 IP，生产环境请在 Vercel 设置：
 *   MAILTM_UPSTREAM_ORIGIN=https://<你的-worker>.workers.dev
 * 可选：MAILTM_PROXY_SECRET（Worker 与 Vercel 使用相同密钥）
 *
 * 部署示例：npx wrangler deploy workers/mailtm-proxy.mjs --name meiguodz-mailtm
 */

const MAILTM_ORIGIN = "https://api.mail.tm";
const ALLOWED_ROOTS = new Set(["domains", "accounts", "token", "messages"]);

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204 });
    }

    const expectedSecret = env.MAILTM_PROXY_SECRET;
    if (expectedSecret) {
      const provided = request.headers.get("X-Mailtm-Proxy-Secret");
      if (provided !== expectedSecret) {
        return new Response("Unauthorized", { status: 401 });
      }
    }

    const url = new URL(request.url);
    const path = url.pathname.replace(/^\/+/, "");
    const root = path.split("/")[0] ?? "";
    if (!ALLOWED_ROOTS.has(root)) {
      return new Response("Forbidden", { status: 403 });
    }

    const targetUrl = `${MAILTM_ORIGIN}/${path}${url.search}`;
    const headers = new Headers();
    const authorization = request.headers.get("Authorization");
    if (authorization) {
      headers.set("Authorization", authorization);
    }
    headers.set(
      "Accept",
      request.headers.get("Accept") ?? "application/ld+json"
    );
    headers.set("User-Agent", "meiguodz-mailtm-proxy/1.0");

    const method = request.method.toUpperCase();
    const hasBody = method !== "GET" && method !== "HEAD";
    if (hasBody) {
      headers.set(
        "Content-Type",
        request.headers.get("Content-Type") ?? "application/json"
      );
    }

    return fetch(targetUrl, {
      method,
      headers,
      body: hasBody ? await request.text() : undefined,
    });
  },
};