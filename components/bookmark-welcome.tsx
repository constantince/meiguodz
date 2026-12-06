"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Bookmark, X } from "lucide-react";

const STORAGE_KEY = "meiguodz-bookmark-welcome-dismissed";

export const BookmarkWelcome = () => {
  const t = useTranslations("bookmarkWelcome");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      setVisible(localStorage.getItem(STORAGE_KEY) !== "1");
    } catch {
      setVisible(true);
    }
  }, []);

  const handleDismiss = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="note"
      className="mb-2 flex items-start gap-2.5 rounded-lg border border-amber-200/80 bg-amber-50/90 px-3 py-2 text-sm text-foreground dark:border-amber-900/50 dark:bg-amber-950/25"
    >
      <Bookmark
        className="size-4 shrink-0 text-amber-700 dark:text-amber-400 mt-0.5"
        aria-hidden
      />
      <p className="flex-1 min-w-0 text-pretty leading-snug text-foreground/90">
        {t("message")}
      </p>
      <button
        type="button"
        onClick={handleDismiss}
        className="shrink-0 rounded-md p-1 text-muted-foreground hover:text-foreground hover:bg-background/60 transition-colors"
        aria-label={t("dismissAria")}
      >
        <X className="size-4" aria-hidden />
      </button>
    </div>
  );
};