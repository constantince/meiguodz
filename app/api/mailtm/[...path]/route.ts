import { NextRequest, NextResponse } from "next/server";
import { isAllowedMailTmProxyPath } from "@/lib/mailtm/allowed-proxy-paths";
import {
  getMailTmUpstreamHost,
  getMailTmUpstreamOrigin,
  isDirectMailTmUpstream,
} from "@/lib/mailtm/upstream-config";

const proxyToMailTm = async (
  request: NextRequest,
  pathSegments: string[]
): Promise<NextResponse> => {
  const mailtmOrigin = getMailTmUpstreamOrigin();
  const upstreamHost = getMailTmUpstreamHost(mailtmOrigin);

  if (!isAllowedMailTmProxyPath(pathSegments)) {
    return NextResponse.json({ message: "Forbidden path" }, { status: 403 });
  }

  const path = pathSegments.map((segment) => encodeURIComponent(segment)).join("/");
  const search = request.nextUrl.search;
  const targetUrl = `${mailtmOrigin}/${path}${search}`;

  const forwardHeaders = new Headers();
  const authorization = request.headers.get("authorization");
  if (authorization) {
    forwardHeaders.set("Authorization", authorization);
  }
  const proxySecret = process.env.MAILTM_PROXY_SECRET;
  if (proxySecret) {
    forwardHeaders.set("X-Mailtm-Proxy-Secret", proxySecret);
  }
  forwardHeaders.set("User-Agent", "meiguodz-mailtm-proxy/1.0");
  forwardHeaders.set(
    "Accept",
    request.headers.get("accept") ?? "application/ld+json"
  );

  const method = request.method.toUpperCase();
  const hasBody = method !== "GET" && method !== "HEAD";

  if (hasBody) {
    forwardHeaders.set(
      "Content-Type",
      request.headers.get("content-type") ?? "application/json"
    );
  }

  let upstream: Response;
  try {
    upstream = await fetch(targetUrl, {
      method,
      headers: forwardHeaders,
      body: hasBody ? await request.text() : undefined,
      cache: "no-store",
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Mail.tm upstream request failed";
    return NextResponse.json({ message }, { status: 502 });
  }

  const body = await upstream.arrayBuffer();
  const responseHeaders = new Headers();
  responseHeaders.set("X-Mailtm-Upstream-Host", upstreamHost);

  const contentType = upstream.headers.get("content-type");
  if (contentType) {
    responseHeaders.set("Content-Type", contentType);
  }

  if (upstream.status === 403 && body.byteLength === 0) {
    const direct = isDirectMailTmUpstream(mailtmOrigin);
    return NextResponse.json(
      {
        message: direct
          ? "Mail.tm 拒绝了 Vercel 出口 IP。请部署 Cloudflare Worker，并在 Vercel 设置 MAILTM_UPSTREAM_ORIGIN 为 Worker 根地址后 Redeploy。"
          : `经上游 ${upstreamHost} 请求 Mail.tm 仍返回 403。请用浏览器或 curl 直接访问 ${mailtmOrigin}/domains?page=1 自检 Worker；若 Worker 也 403，需更换非机房 IP 的代理。排错：GET /api/mailtm-status`,
        upstreamHost,
        direct,
      },
      { status: 502, headers: responseHeaders }
    );
  }

  if (upstream.status === 401) {
    return NextResponse.json(
      {
        message:
          "上游代理未授权（401）。若 Worker 设置了 MAILTM_PROXY_SECRET，请与 Vercel 的 MAILTM_PROXY_SECRET 保持一致。",
        upstreamHost,
      },
      { status: 502, headers: responseHeaders }
    );
  }

  return new NextResponse(body, {
    status: upstream.status,
    headers: responseHeaders,
  });
};

type RouteContext = { params: Promise<{ path: string[] }> };

export const dynamic = "force-dynamic";

export const GET = async (request: NextRequest, context: RouteContext) => {
  const { path } = await context.params;
  return proxyToMailTm(request, path ?? []);
};

export const POST = async (request: NextRequest, context: RouteContext) => {
  const { path } = await context.params;
  return proxyToMailTm(request, path ?? []);
};

export const PATCH = async (request: NextRequest, context: RouteContext) => {
  const { path } = await context.params;
  return proxyToMailTm(request, path ?? []);
};

export const DELETE = async (request: NextRequest, context: RouteContext) => {
  const { path } = await context.params;
  return proxyToMailTm(request, path ?? []);
};