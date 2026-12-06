"use client";

import { useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { CircleHelp } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { AddressLocaleGuide } from "@/lib/address-locale-guide";

type AddressLocaleGuideDialogProps = {
  locale: string;
  guide: AddressLocaleGuide;
  renderCopyButton: (text: string, label: string) => ReactNode;
};

export const AddressLocaleGuideDialog = ({
  locale,
  guide,
  renderCopyButton,
}: AddressLocaleGuideDialogProps) => {
  const t = useTranslations("addressCard");
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-6 text-muted-foreground hover:text-primary"
          aria-label={t("localeGuideHelpAria")}
        >
          <CircleHelp className="size-3.5" aria-hidden />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg max-h-[min(90vh,32rem)] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t("localeGuideTitle")}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pr-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">
            {guide.rows.map((row) => {
              const fieldLabel =
                locale === "zh"
                  ? `${row.labelZh} · ${row.labelEn}`
                  : `${row.labelEn} · ${row.labelZh}`;
              return (
                <div key={row.key} className="min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-xs font-medium text-muted-foreground leading-snug">
                      {fieldLabel}
                    </p>
                    {renderCopyButton(row.value, row.labelEn)}
                  </div>
                  <p className="text-foreground font-medium font-mono text-sm break-words">
                    {row.value}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="space-y-3 pt-2 border-t border-border">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <p className="text-xs font-medium text-muted-foreground">
                  {t("localeGuideFormattedLocal")}
                </p>
                {renderCopyButton(
                  guide.formattedLocal,
                  t("localeGuideFormattedLocal")
                )}
              </div>
              <pre className="text-sm font-mono whitespace-pre-wrap break-words leading-relaxed bg-muted/40 rounded-md p-3 border border-border">
                {guide.formattedLocal}
              </pre>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <p className="text-xs font-medium text-muted-foreground">
                  {t("localeGuideFormattedWestern")}
                </p>
                {renderCopyButton(
                  guide.formattedWestern,
                  t("localeGuideFormattedWestern")
                )}
              </div>
              <p className="text-sm font-mono break-words leading-relaxed bg-muted/40 rounded-md p-3 border border-border">
                {guide.formattedWestern}
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};