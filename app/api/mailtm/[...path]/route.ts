import { NextRequest, NextResponse } from "next/server";

const MAILTM_ORIGIN = "https://api.mail.tm";

const proxyToMailTm = async (
  request: NextRequest,
  pathSegments: string[]
): Promise<NextResponse> => {
  const path = pathSegments.map((segment) => encodeURIComponent(segment)).join("/");
  const search = request.nextUrl.search;
  const targetUrl = `${MAILTM_ORIGIN}/${path}${search}`;

  const forwardHeaders = new Headers();
  const authorization = request.headers.get("authorization");
  if (authorization) {
    forwardHeaders.set("Authorization", authorization);
  }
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