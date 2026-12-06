"use client";

import { useCallback } from "react";
import { useTranslations } from "next-intl";
import { History, RotateCcw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  getRegionDisplayLabel,
} from "@/lib/address-regions";
import type { GenerationHistoryEntry } from "@/lib/generation-history";

type GenerationHistoryPanelProps = {
  locale: string;
  entries: GenerationHistoryEntry[];
  activeEntryId?: string | null;
  onRestore: (entry: GenerationHistoryEntry) => void;
  onClear: () => void;
  onRemove: (id: string) => void;
};

const formatSavedTime = (savedAt: number, locale: string) => {
  try {
    return new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : "en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(savedAt));
  } catch {
    return new Date(savedAt).toLocaleString();
  }
};

const displayIdentityName = (entry: GenerationHistoryEntry) =>
  entry.identity.fullNameNative
    ? `${entry.identity.fullNameNative} · ${entry.identity.fullName}`
    : entry.identity.fullName;

export const GenerationHistoryPanel = ({
  locale,
  entries,
  activeEntryId,
  onRestore,
  onClear,
  onRemove,
}: GenerationHistoryPanelProps) => {
  const t = useTranslations("generationHistory");

  const handleRestore = useCallback(
    (entry: GenerationHistoryEntry) => () => onRestore(entry),
    [onRestore]
  );

  const handleRemove = useCallback(
    (id: string) => (event: React.MouseEvent) => {
      event.stopPropagation();
      onRemove(id);
    },
    [onRemove]
  );

  if (entries.length === 0) return null;

  return (
    <section
      className="rounded-xl border border-border/70 bg-card shadow-sm p-3 sm:p-4"
      aria-labelledby="generation-history-heading"
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <History
            className="size-4 shrink-0 text-muted-foreground"
            aria-hidden
          />
          <div className="min-w-0">
            <h2
              id="generation-history-heading"
              className="text-sm font-semibold text-foreground tracking-tight"
            >
              {t("title")}
            </h2>
            <p className="text-xs text-muted-foreground text-pretty mt-0.5">
              {t("subtitle")}
            </p>
          </div>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="shrink-0 h-8 text-xs text-muted-foreground"
          onClick={onClear}
        >
          <Trash2 className="size-3.5 mr-1" aria-hidden />
          {t("clearAll")}
        </Button>
      </div>

      <ul className="flex flex-col gap-2">
        {entries.map((entry) => {
          const isActive = activeEntryId === entry.id;
          const regionLabel = getRegionDisplayLabel(entry.region, locale);

          return (
            <li
              key={entry.id}
              className={`flex items-stretch gap-1 rounded-lg border transition-colors ${
                isActive
                  ? "border-primary/40 bg-primary/10"
                  : "border-border/80 bg-background/60"
              }`}
            >
              <button
                type="button"
                onClick={handleRestore(entry)}
                className="min-w-0 flex-1 text-left px-3 py-2.5 rounded-l-lg hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
                    <time dateTime={new Date(entry.savedAt).toISOString()}>
                      {formatSavedTime(entry.savedAt, locale)}
                    </time>
                    <span aria-hidden>·</span>
                    <span>{regionLabel}</span>
                    {entry.mode === "real" ? (
                      <>
                        <span aria-hidden>·</span>
                        <span>{t("realBadge")}</span>
                      </>
                    ) : null}
                  </div>
                  <p className="text-sm font-medium text-foreground truncate">
                    {displayIdentityName(entry)}
                  </p>
                  <p className="text-xs text-muted-foreground font-mono truncate">
                    {t("dobLabel")}: {entry.identity.dateOfBirth} ·{" "}
                    {entry.address.city}
                  </p>
                  <p className="text-xs text-muted-foreground line-clamp-1">
                    {entry.address.fullAddress}
                  </p>
                  <span className="inline-flex items-center gap-1 text-[10px] font-medium text-primary uppercase tracking-wide pt-0.5">
                    <RotateCcw className="size-3" aria-hidden />
                    {isActive ? t("viewing") : t("restore")}
                  </span>
                </div>
              </button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="shrink-0 size-10 my-1 mr-1 text-muted-foreground hover:text-destructive"
                onClick={handleRemove(entry.id)}
                aria-label={t("removeAria")}
              >
                <Trash2 className="size-4" aria-hidden />
              </Button>
            </li>
          );
        })}
      </ul>
    </section>
  );
};