import { NextRequest, NextResponse } from "next/server";
import { isAllowedMailTmProxyPath } from "@/lib/mailtm/allowed-proxy-paths";

/** 默认直连 api.mail.tm；在 Vercel 上会被拒，需指向 Cloudflare Worker 等（见 workers/mailtm-proxy.mjs） */
const MAILTM_ORIGIN =
  process.env.MAILTM_UPSTREAM_ORIGIN?.replace(/\/$/, "") ??
  "https://api.mail.tm";

const proxyToMailTm = async (
  request: NextRequest,
  pathSegments: string[]
): Promise<NextResponse> => {
  if (!isAllowedMailTmProxyPath(pathSegments)) {
    return NextResponse.json({ message: "Forbidden path" }, { status: 403 });
  }

  const path = pathSegments.map((segment) => encodeURIComponent(segment)).join("/");
  const search = request.nextUrl.search;
  const targetUrl = `${MAILTM_ORIGIN}/${path}${search}`;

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
  const contentType = upstream.headers.get("content-type");
  if (contentType) {
    responseHeaders.set("Content-Type", contentType);
  }

  if (
    upstream.status === 403 &&
    body.byteLength === 0 &&
    MAILTM_ORIGIN === "https://api.mail.tm"
  ) {
    return NextResponse.json(
      {
        message:
          "Mail.tm blocked this hosting IP (common on Vercel). Deploy workers/mailtm-proxy.mjs to Cloudflare Workers and set MAILTM_UPSTREAM_ORIGIN to that Worker URL, then redeploy.",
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