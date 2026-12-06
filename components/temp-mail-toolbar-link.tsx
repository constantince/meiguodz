"use client";

import { useTranslations } from "next-intl";
import { Mail } from "lucide-react";
import { Link } from "@/i18n/navigation";

export const TempMailToolbarLink = () => {
  const t = useTranslations("common");

  return (
    <Link
      href="/temp-mail"
      className="inline-flex items-center gap-1.5 rounded-lg border border-border/70 bg-muted/30 px-2.5 py-2 text-xs font-medium text-foreground hover:bg-muted/60 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 whitespace-nowrap"
    >
      <Mail className="size-3.5 shrink-0" aria-hidden />
      <span>{t("tempMail")}</span>
    </Link>
  );
};