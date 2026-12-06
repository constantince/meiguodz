"use client";

import { useTranslations } from "next-intl";
import type { TempMailMessageSummary } from "@/lib/grabmail/types";

type TempMailNewMailNoticeProps = {
  namespace: "identityTempMail" | "tempMail";
  pendingNewMail: TempMailMessageSummary | null;
  pendingNewMailCount: number;
  className?: string;
};

export const TempMailNewMailNotice = ({
  namespace,
  pendingNewMail,
  pendingNewMailCount,
  className = "",
}: TempMailNewMailNoticeProps) => {
  const t = useTranslations(namespace);

  if (!pendingNewMail) return null;

  const subject = pendingNewMail.subject || t("noSubject");
  const promptText =
    pendingNewMailCount > 1
      ? t("newMailAlertPlural", { count: pendingNewMailCount })
      : t("newMailAlert", { subject });

  return (
    <p
      className={`text-sm font-medium text-destructive ${className}`}
      role="status"
      aria-live="assertive"
    >
      {promptText}
    </p>
  );
};