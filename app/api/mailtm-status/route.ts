import { NextResponse } from "next/server";
import {
  getMailTmUpstreamHost,
  getMailTmUpstreamOrigin,
  isDirectMailTmUpstream,
} from "@/lib/mailtm/upstream-config";

export const dynamic = "force-dynamic";

const probeDomains = async (origin: string): Promise<{
  ok: boolean;
  status: number;
  bodyBytes: number;
}> => {
  const headers = new Headers({
    Accept: "application/ld+json",
    "User-Agent": "meiguodz-mailtm-proxy/1.0",
  });
  const secret = process.env.MAILTM_PROXY_SECRET;
  if (secret) {
    headers.set("X-Mailtm-Proxy-Secret", secret);
  }

  const response = await fetch(`${origin}/domains?page=1`, {
    headers,
    cache: "no-store",
  });
  const body = await response.arrayBuffer();
  return {
    ok: response.ok,
    status: response.status,
    bodyBytes: body.byteLength,
  };
};

/** 生产排错：看 Vercel 是否读到 Worker 上游、上游是否真的能访问 Mail.tm */
export const GET = async () => {
  const upstreamOrigin = getMailTmUpstreamOrigin();
  const upstreamHost = getMailTmUpstreamHost(upstreamOrigin);
  const envSet = Boolean(process.env.MAILTM_UPSTREAM_ORIGIN?.trim());
  const usingDirect = isDirectMailTmUpstream(upstreamOrigin);

  let upstreamProbe: Awaited<ReturnType<typeof probeDomains>> | null = null;
  let probeError: string | null = null;

  try {
    upstreamProbe = await probeDomains(upstreamOrigin);
  } catch (error) {
    probeError =
      error instanceof Error ? error.message : "Upstream probe request failed";
  }

  const hints: string[] = [];

  if (!envSet) {
    hints.push(
      "未设置 MAILTM_UPSTREAM_ORIGIN，Vercel 会直连 api.mail.tm，通常返回空 403。"
    );
  }

  if (envSet && usingDirect) {
    hints.push(
      "MAILTM_UPSTREAM_ORIGIN 无效或仍指向 api.mail.tm，请填写 Cloudflare Worker 的根 URL（无 /api/mailtm 后缀）。"
    );
  }

  if (upstreamProbe?.status === 401) {
    hints.push(
      "上游返回 401：Worker 配置了 MAILTM_PROXY_SECRET，但 Vercel 未配置或密钥不一致。"
    );
  }

  if (upstreamProbe?.status === 403 && upstreamProbe.bodyBytes > 0) {
    hints.push(
      "上游返回 403 且有正文：多为 Worker 路径不对（请直接 curl Worker 的 /domains?page=1）。"
    );
  }

  if (upstreamProbe?.status === 403 && upstreamProbe.bodyBytes === 0) {
    hints.push(
      "上游返回空 403：Mail.tm 可能也封了该机房 IP，可换一台非 Vercel 的代理（或住宅/VPS 出口）。"
    );
  }

  if (upstreamProbe?.ok) {
    hints.push("上游探测成功，若 /api/mailtm 仍失败请确认已 Redeploy Vercel。");
  }

  return NextResponse.json({
    envMailtmUpstreamOriginSet: envSet,
    upstreamHost,
    usingDirectApiMailTm: usingDirect,
    proxySecretConfigured: Boolean(process.env.MAILTM_PROXY_SECRET),
    upstreamProbe,
    probeError,
    hints,
    workerSelfTest: envSet
      ? `curl "${upstreamOrigin}/domains?page=1" -H "Accept: application/ld+json"`
      : null,
  });
};