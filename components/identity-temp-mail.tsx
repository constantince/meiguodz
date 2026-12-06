"use client";

import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  ChevronDown,
  ChevronUp,
  Inbox,
  Loader2,
  MailCheck,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MailTmNewMailNotice } from "@/components/mailtm-new-mail-notice";
import { useMailTmInbox } from "@/lib/mailtm/use-mailtm-inbox";
import { loadMailTmSession } from "@/lib/mailtm/session-storage";
import type { VirtualIdentity } from "@/lib/identity-data";

type IdentityTempMailProps = {
  identity: VirtualIdentity;
  onIdentityEmailChange: (email: string) => void;
  onTempMailActiveChange?: (active: boolean) => void;
};

export const IdentityTempMail = ({
  identity,
  onIdentityEmailChange,
  onTempMailActiveChange,
}: IdentityTempMailProps) => {
  const t = useTranslations("identityTempMail");
  const {
    session,
    messages,
    totalMessages,
    selected,
    loadingMailbox,
    loadingMessages,
    loadingDetail,
    error,
    createMailbox,
    applyExistingSession,
    refreshInbox,
    secondsUntilRefresh,
    selectMessage,
    pendingNewMail,
    pendingNewMailCount,
  } = useMailTmInbox();

  const [inboxOpen, setInboxOpen] = useState(false);
  const [savedSessionAddress, setSavedSessionAddress] = useState<string | null>(
    null
  );

  const isLinked =
    Boolean(session?.address) && identity.email === session?.address;

  useEffect(() => {
    onTempMailActiveChange?.(isLinked);
  }, [isLinked, onTempMailActiveChange]);

  useEffect(() => {
    const saved = loadMailTmSession();
    setSavedSessionAddress(saved?.address ?? null);
  }, [session?.address]);

  useEffect(() => {
    if (pendingNewMail) {
      setInboxOpen(true);
    }
  }, [pendingNewMail]);

  const handleCreateAndLink = useCallback(async () => {
    const next = await createMailbox();
    if (next?.address) {
      onIdentityEmailChange(next.address);
      setInboxOpen(true);
    }
  }, [createMailbox, onIdentityEmailChange]);

  const handleLinkExisting = useCallback(async () => {
    const next = await applyExistingSession();
    if (next?.address) {
      onIdentityEmailChange(next.address);
      setInboxOpen(true);
    }
  }, [applyExistingSession, onIdentityEmailChange]);

  const formatFrom = (from: { name?: string; address: string }) =>
    from.name ? `${from.name} <${from.address}>` : from.address;

  return (
    <div className="mt-4 pt-4 border-t border-violet-200/70 dark:border-violet-800/50 space-y-3">
      {isLinked ? (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2 min-w-0">
            <MailCheck
              className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5"
              aria-hidden
            />
            <p className="text-xs text-foreground/90 leading-relaxed text-pretty">
              {t("activeHint")}
            </p>
          </div>
          <Badge
            variant="outline"
            className="shrink-0 border-emerald-500/50 text-emerald-700 dark:text-emerald-400 bg-emerald-500/10"
          >
            {t("activeBadge")}
          </Badge>
        </div>
      ) : (
        <div className="rounded-md bg-background/50 dark:bg-background/30 border border-violet-200/60 dark:border-violet-900/40 px-3 py-2.5">
          <p className="text-xs text-muted-foreground leading-relaxed text-pretty mb-2">
            {t("sampleHint")}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              size="sm"
              variant="default"
              className="h-8"
              disabled={loadingMailbox}
              onClick={handleCreateAndLink}
            >
              {loadingMailbox ? (
                <Loader2 className="size-3.5 animate-spin" aria-hidden />
              ) : (
                <Sparkles className="size-3.5" aria-hidden />
              )}
              <span className="ml-1.5">{t("createAndLink")}</span>
            </Button>
            {savedSessionAddress &&
            savedSessionAddress !== identity.email ? (
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="h-8"
                disabled={loadingMailbox}
                onClick={handleLinkExisting}
              >
                {t("useExisting")}
              </Button>
            ) : null}
          </div>
        </div>
      )}

      {error ? (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : null}

      {isLinked ? (
        <MailTmNewMailNotice
          namespace="identityTempMail"
          pendingNewMail={pendingNewMail}
          pendingNewMailCount={pendingNewMailCount}
        />
      ) : null}

      {isLinked ? (
        <div className="rounded-lg border border-border/80 bg-background/60 overflow-hidden">
          <button
            type="button"
            onClick={() => setInboxOpen((open) => !open)}
            className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left hover:bg-muted/40 transition-colors"
            aria-expanded={inboxOpen}
          >
            <span className="flex items-center gap-2 text-sm font-medium">
              <Inbox className="size-4 text-primary" aria-hidden />
              {t("inboxToggle")}
              <span className="text-muted-foreground font-normal">
                ({totalMessages})
              </span>
            </span>
            {inboxOpen ? (
              <ChevronUp className="size-4 shrink-0" aria-hidden />
            ) : (
              <ChevronDown className="size-4 shrink-0" aria-hidden />
            )}
          </button>

          {inboxOpen ? (
            <div className="border-t border-border px-3 py-3 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="h-8"
                  onClick={refreshInbox}
                  disabled={loadingMessages}
                >
                  {loadingMessages ? (
                    <Loader2 className="size-3.5 animate-spin" aria-hidden />
                  ) : null}
                  <span>{t("refresh")}</span>
                </Button>
                <span
                  className="text-xs text-muted-foreground tabular-nums"
                  aria-live="polite"
                >
                  {t("refreshCountdown", { seconds: secondsUntilRefresh })}
                </span>
                <Link
                  href="/temp-mail"
                  className="text-xs text-primary hover:underline underline-offset-2 inline-flex items-center h-8 px-2"
                >
                  {t("openFullPage")}
                </Link>
              </div>

              {messages.length === 0 ? (
                <p className="text-xs text-muted-foreground text-center py-4">
                  {loadingMessages ? t("loading") : t("emptyInbox")}
                </p>
              ) : (
                <ul className="space-y-2 max-h-48 overflow-y-auto">
                  {messages.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => selectMessage(item)}
                        className={`w-full text-left rounded-md border px-2.5 py-2 text-xs hover:bg-muted/50 ${
                          selected?.id === item.id
                            ? "border-primary/40 bg-primary/5"
                            : "border-border"
                        }`}
                      >
                        <p className="font-medium truncate">
                          {item.subject || t("noSubject")}
                        </p>
                        <p className="text-muted-foreground truncate mt-0.5">
                          {formatFrom(item.from)}
                        </p>
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {selected ? (
                <div className="rounded-md border border-border bg-muted/20 p-2.5 space-y-2">
                  <p className="text-xs font-semibold text-balance">
                    {selected.subject || t("noSubject")}
                  </p>
                  {loadingDetail ? (
                    <p className="text-xs text-muted-foreground">{t("loading")}</p>
                  ) : selected.html?.[0] ? (
                    <iframe
                      title={selected.subject || "email"}
                      sandbox=""
                      srcDoc={selected.html[0]}
                      className="w-full h-40 rounded border border-border bg-white"
                    />
                  ) : (
                    <pre className="text-[11px] whitespace-pre-wrap font-mono max-h-32 overflow-y-auto">
                      {selected.text || t("noBody")}
                    </pre>
                  )}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
};