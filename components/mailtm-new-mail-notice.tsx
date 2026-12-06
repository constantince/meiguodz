"use client";

import { useTranslations } from "next-intl";
import type { MailTmMessageSummary } from "@/lib/mailtm/types";

type MailTmNewMailNoticeProps = {
  namespace: "identityTempMail" | "tempMail";
  pendingNewMail: MailTmMessageSummary | null;
  pendingNewMailCount: number;
  className?: string;
};

export const MailTmNewMailNotice = ({
  namespace,
  pendingNewMail,
  pendingNewMailCount,
  className = "",
}: MailTmNewMailNoticeProps) => {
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