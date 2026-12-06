import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { TempMailPageClient } from "@/components/temp-mail-page-client";
import { TempMailPageShell } from "@/components/temp-mail-page-shell";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "tempMail" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function TempMailPage() {
  return (
    <TempMailPageShell>
      <TempMailPageClient />
    </TempMailPageShell>
  );
}