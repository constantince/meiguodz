"use client";

import { useTranslations } from "next-intl";
import { ExternalLink } from "lucide-react";
import { CHROME_EXTENSION_URL, EDGE_EXTENSION_URL } from "@/lib/site-links";

type ExtensionLinksProps = {
  variant?: "header" | "footer";
};

export const ExtensionLinks = ({ variant = "footer" }: ExtensionLinksProps) => {
  const t = useTranslations("common");

  if (variant === "footer") {
    return (
      <div className="hidden sm:contents">
        <a
          href={CHROME_EXTENSION_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground transition-colors font-medium"
        >
          {t("chromeExtension")}
        </a>
        <a
          href={EDGE_EXTENSION_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground transition-colors font-medium"
        >
          {t("edgeExtension")}
        </a>
      </div>
    );
  }

  return (
    <div className="hidden sm:flex items-center gap-0.5 flex-wrap justify-end">
      <a
        href={CHROME_EXTENSION_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1 px-2 py-1 rounded-md hover:bg-muted transition-colors shrink-0"
        aria-label={t("chromeExtension")}
        title={t("chromeExtension")}
      >
        <ExternalLink className="size-4 text-muted-foreground shrink-0" />
        <span className="text-xs text-muted-foreground hidden sm:inline max-w-[5rem] truncate">
          {t("chromeExtension")}
        </span>
      </a>
      <a
        href={EDGE_EXTENSION_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1 px-2 py-1 rounded-md hover:bg-muted transition-colors shrink-0"
        aria-label={t("edgeExtension")}
        title={t("edgeExtension")}
      >
        <ExternalLink className="size-4 text-muted-foreground shrink-0" />
        <span className="text-xs text-muted-foreground hidden sm:inline max-w-[5rem] truncate">
          {t("edgeExtension")}
        </span>
      </a>
    </div>
  );
};
