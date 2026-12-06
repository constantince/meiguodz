"use client";

import type { MouseEvent } from "react";
import { useTranslations } from "next-intl";
import { History } from "lucide-react";
type HistoryAnchorLinkProps = {
  variant?: "toolbar" | "header";
};

export const HistoryAnchorLink = ({
  variant = "toolbar",
}: HistoryAnchorLinkProps) => {
  const t = useTranslations("generationHistory");
  const isHeader = variant === "header";

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const section = document.getElementById("generation-history");
    if (!section) return;
    event.preventDefault();
    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <a
      href="/#generation-history"
      onClick={handleClick}
      className={
        isHeader
          ? "flex items-center gap-1.5 px-2 py-1 rounded-md hover:bg-muted transition-colors shrink-0 text-xs font-medium text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 whitespace-nowrap"
          : "inline-flex items-center gap-1.5 rounded-lg border border-border/70 bg-muted/30 px-2.5 py-2 text-xs font-medium text-foreground hover:bg-muted/60 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 whitespace-nowrap"
      }
      title={t("title")}
    >
      <History
        className={isHeader ? "size-4 shrink-0" : "size-3.5 shrink-0"}
        aria-hidden
      />
      <span className={isHeader ? "hidden md:inline truncate max-w-[7rem] lg:max-w-none" : ""}>
        {t("title")}
      </span>
    </a>
  );
};