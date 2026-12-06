import { NextRequest, NextResponse } from "next/server";
import { isAllowedGrabMailProxyPath } from "@/lib/grabmail/allowed-proxy-paths";

const GRABMAIL_ORIGIN = "https://grabmail.io/api";

const proxyToGrabMail = async (
  request: NextRequest,
  pathSegments: string[]
): Promise<NextResponse> => {
  if (!isAllowedGrabMailProxyPath(pathSegments)) {
    return NextResponse.json({ message: "Forbidden path" }, { status: 403 });
  }

  const path = pathSegments.map((segment) => encodeURIComponent(segment)).join("/");
  const search = request.nextUrl.search;
  const targetUrl = `${GRABMAIL_ORIGIN}/${path}${search}`;

  const forwardHeaders = new Headers();
  forwardHeaders.set(
    "Accept",
    request.headers.get("accept") ?? "application/json"
  );

  const method = request.method.toUpperCase();

  let upstream: Response;
  try {
    upstream = await fetch(targetUrl, {
      method,
      headers: forwardHeaders,
      cache: "no-store",
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "GrabMail upstream request failed";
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
  return proxyToGrabMail(request, path ?? []);
};

export const DELETE = async (request: NextRequest, context: RouteContext) => {
  const { path } = await context.params;
  return proxyToGrabMail(request, path ?? []);
};