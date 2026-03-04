import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { AddressPage } from "@/components/address-page";
import { US_STATES } from "@/lib/address-data";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";

export const dynamic = "force-dynamic";

const VALID_STATES = new Set(US_STATES.map((s) => s.value.toLowerCase()));

type Props = {
  params: Promise<{ locale: string; state: string }>;
  searchParams: Promise<{ mode?: string; taxFree?: string }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale, state } = await params;
  const stateLower = state.toLowerCase();
  if (!VALID_STATES.has(stateLower)) return {};

  const stateName =
    locale === "zh"
      ? US_STATES.find((s) => s.value.toLowerCase() === stateLower)?.labelZh
      : US_STATES.find((s) => s.value.toLowerCase() === stateLower)?.label;
  const name = stateName || state.toUpperCase();

  const t = await getTranslations({ locale, namespace: "common" });
  const siteName = t("siteName");

  return {
    title: locale === "zh" ? `${name}地址生成器` : `${name} Address Generator`,
    description:
      locale === "zh"
        ? `免费在线生成美国${name}真实地址与虚拟地址`
        : `Generate US ${name} real and virtual addresses online`,
  };
}

export default async function StatePage({
  params,
  searchParams,
}: Props) {
  const { locale, state: stateParam } = await params;
  const { mode, taxFree } = await searchParams;

  const stateLower = stateParam.toLowerCase();
  if (!VALID_STATES.has(stateLower)) {
    redirect(`/${locale}`);
  }

  const stateCode = stateLower.toUpperCase();
  const addressMode = mode === "real" ? "real" : "virtual";
  const taxFreeOnly = taxFree === "1";

  return (
    <AddressPage
      locale={locale}
      stateCode={stateCode}
      mode={addressMode}
      taxFreeOnly={taxFreeOnly}
    />
  );
}
