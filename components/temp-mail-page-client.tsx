"use client";

import { useCallback, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  ArrowLeft,
  Copy,
  Check,
  Inbox,
  Loader2,
  Mail,
  Plus,
  RefreshCw,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MailTmNewMailNotice } from "@/components/mailtm-new-mail-notice";
import { useMailTmInbox } from "@/lib/mailtm/use-mailtm-inbox";

export const TempMailPageClient = () => {
  const t = useTranslations("tempMail");
  const tCommon = useTranslations("common");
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
    discardMailbox,
    refreshInbox,
    secondsUntilRefresh,
    selectMessage,
    pendingNewMail,
    pendingNewMailCount,
  } = useMailTmInbox();

  const [copied, setCopied] = useState(false);

  const handleCreateMailbox = useCallback(async () => {
    await createMailbox();
  }, [createMailbox]);

  const handleCopyAddress = useCallback(async () => {
    if (!session?.address) return;
    await navigator.clipboard.writeText(session.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [session?.address]);

  const formatFrom = (from: { name?: string; address: string }) =>
    from.name ? `${from.name} <${from.address}>` : from.address;

  const formatTime = (iso: string) => {
    try {
      return new Date(iso).toLocaleString();
    } catch {
      return iso;
    }
  };

  return (
    <div className="flex flex-col gap-4 max-w-4xl">
      <header className="space-y-2">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 -ml-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          <ArrowLeft className="size-4 shrink-0" aria-hidden />
          {tCommon("backHome")}
        </Link>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
            {t("pageTitle")}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">{t("pageSubtitle")}</p>
        </div>
      </header>

      <p className="text-sm text-muted-foreground text-pretty leading-relaxed">
        {t("intro")}
      </p>

      {error ? (
        <p
          role="alert"
          className="text-sm text-destructive rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2"
        >
          {error}
        </p>
      ) : null}

      <div className="rounded-xl border border-border bg-card p-4 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-foreground flex items-center gap-2">
            <Mail className="size-4 text-primary" aria-hidden />
            {t("mailboxTitle")}
          </h2>
          <div className="flex flex-wrap gap-2">
            {session ? (
              <>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={refreshInbox}
                  disabled={loadingMessages}
                >
                  {loadingMessages ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden />
                  ) : (
                    <RefreshCw className="size-4" aria-hidden />
                  )}
                  <span className="ml-1.5">{t("refresh")}</span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={discardMailbox}
                  disabled={loadingMailbox}
                >
                  <Trash2 className="size-4" aria-hidden />
                  <span className="ml-1.5">{t("discard")}</span>
                </Button>
              </>
            ) : null}
            <Button
              type="button"
              size="sm"
              onClick={handleCreateMailbox}
              disabled={loadingMailbox}
            >
              {loadingMailbox ? (
                <Loader2 className="size-4 animate-spin" aria-hidden />
              ) : (
                <Plus className="size-4" aria-hidden />
              )}
              <span className="ml-1.5">
                {session ? t("newMailbox") : t("createMailbox")}
              </span>
            </Button>
          </div>
        </div>

        {session ? (
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 rounded-lg bg-muted/40 px-3 py-2.5">
            <p className="font-mono text-sm break-all flex-1">{session.address}</p>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={handleCopyAddress}
              className="shrink-0"
            >
              {copied ? (
                <Check className="size-4 text-green-600" aria-hidden />
              ) : (
                <Copy className="size-4" aria-hidden />
              )}
              <span className="ml-1.5">
                {copied ? tCommon("copied") : tCommon("copy")}
              </span>
            </Button>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">{t("noMailbox")}</p>
        )}

        <p className="text-xs text-muted-foreground">
          {session
            ? t("refreshCountdown", { seconds: secondsUntilRefresh })
            : t("pollHint")}
        </p>
      </div>

      {session ? (
        <MailTmNewMailNotice
          namespace="tempMail"
          pendingNewMail={pendingNewMail}
          pendingNewMailCount={pendingNewMailCount}
        />
      ) : null}

      {session ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-[320px]">
          <section className="rounded-xl border border-border bg-card overflow-hidden flex flex-col">
            <div className="border-b border-border px-4 py-3 flex items-center justify-between gap-2 flex-wrap">
              <h3 className="text-sm font-semibold flex items-center gap-2">
                <Inbox className="size-4" aria-hidden />
                {t("inboxTitle")}
              </h3>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="tabular-nums" aria-live="polite">
                  {t("refreshCountdown", { seconds: secondsUntilRefresh })}
                </span>
                <span>{t("messageCount", { count: totalMessages })}</span>
              </div>
            </div>
            <ul className="divide-y divide-border overflow-y-auto max-h-[28rem] flex-1">
              {messages.length === 0 ? (
                <li className="px-4 py-8 text-center text-sm text-muted-foreground">
                  {loadingMessages ? t("loading") : t("emptyInbox")}
                </li>
              ) : (
                messages.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => selectMessage(item)}
                      className={`w-full text-left px-4 py-3 hover:bg-muted/50 transition-colors ${
                        selected?.id === item.id ? "bg-primary/10" : ""
                      }`}
                    >
                      <p className="text-sm font-medium truncate">
                        {item.subject || t("noSubject")}
                      </p>
                      <p className="text-xs text-muted-foreground truncate mt-0.5">
                        {formatFrom(item.from)}
                      </p>
                      <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
                        {item.intro}
                      </p>
                      <p className="text-[10px] text-muted-foreground mt-1">
                        {formatTime(item.createdAt)}
                      </p>
                    </button>
                  </li>
                ))
              )}
            </ul>
          </section>

          <section className="rounded-xl border border-border bg-card overflow-hidden flex flex-col">
            <div className="border-b border-border px-4 py-3">
              <h3 className="text-sm font-semibold">{t("readTitle")}</h3>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {!selected ? (
                <p className="text-sm text-muted-foreground text-center py-12">
                  {loadingDetail ? t("loading") : t("selectMessage")}
                </p>
              ) : (
                <div className="space-y-3">
                  <div>
                    <p className="text-lg font-semibold text-balance">
                      {selected.subject || t("noSubject")}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {t("fromLabel")}: {formatFrom(selected.from)}
                    </p>
                  </div>
                  {selected.html?.[0] ? (
                    <iframe
                      title={selected.subject || "email"}
                      sandbox=""
                      srcDoc={selected.html[0]}
                      className="w-full min-h-[16rem] rounded-md border border-border bg-white"
                    />
                  ) : (
                    <pre className="text-sm whitespace-pre-wrap font-mono bg-muted/30 rounded-md p-3 border border-border">
                      {selected.text || t("noBody")}
                    </pre>
                  )}
                </div>
              )}
            </div>
          </section>
        </div>
      ) : null}
    </div>
  );
};