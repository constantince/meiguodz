import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { AddressPage } from "@/components/address-page";
import { US_STATES } from "@/lib/address-data";

export const dynamic = "force-dynamic";

const VALID_STATES = new Set(US_STATES.map((s) => s.value.toLowerCase()));

const STATE_NAMES: Record<string, string> = Object.fromEntries(
  US_STATES.map((s) => [s.value.toLowerCase(), s.labelZh])
);

interface PageProps {
  params: Promise<{ state: string }>;
  searchParams: Promise<{ mode?: string; taxFree?: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { state } = await params;
  const stateLower = state.toLowerCase();
  if (!VALID_STATES.has(stateLower)) return {};

  const stateName = STATE_NAMES[stateLower] || state.toUpperCase();
  return {
    title: `${stateName}地址生成器 - 免费美国${stateName}真实地址生成`,
    description: `免费在线生成美国${stateName}真实地址与虚拟地址，支持${stateName}免税州地址生成。提供详细的街道、城市、州、邮编信息。`,
  };
}

export default async function StatePage({ params, searchParams }: PageProps) {
  const { state: stateParam } = await params;
  const { mode, taxFree } = await searchParams;

  const stateLower = stateParam.toLowerCase();
  if (!VALID_STATES.has(stateLower)) {
    redirect("/");
  }

  const stateCode = stateLower.toUpperCase();
  const addressMode = mode === "real" ? "real" : "virtual";
  const taxFreeOnly = taxFree === "1";

  return (
    <AddressPage
      stateCode={stateCode}
      mode={addressMode}
      taxFreeOnly={taxFreeOnly}
    />
  );
}
