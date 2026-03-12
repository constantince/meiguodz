"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Check, MapPin, ExternalLink } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { US_STATES, type GeneratedAddress } from "@/lib/address-data";
import type { VirtualIdentity } from "@/lib/identity-data";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const IDENTITY_KEYS: (keyof VirtualIdentity)[] = [
  "fullName",
  "phone",
  "email",
  "dateOfBirth",
];

interface AddressCardProps {
  address: GeneratedAddress | null;
  identity?: VirtualIdentity | null;
  locale: string;
}

function CopyButton({
  text,
  label,
  copiedText,
  copyTextTemplate,
  className,
}: {
  text: string;
  label: string;
  copiedText: string;
  copyTextTemplate: (label: string) => string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleCopy}
          className={`h-6 w-6 hover:bg-muted ${className}`}
          aria-label={copyTextTemplate(label)}
        >
          {copied ? (
            <Check className="size-3 text-green-500" />
          ) : (
            <Copy className="size-3 text-muted-foreground" />
          )}
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <span>{copied ? copiedText : copyTextTemplate(label)}</span>
      </TooltipContent>
    </Tooltip>
  );
}

export function AddressCard({ address, identity, locale }: AddressCardProps) {
  const t = useTranslations("addressCard");
  const tCommon = useTranslations("common");

  const identityLabels: Record<keyof VirtualIdentity, string> = {
    fullName: t("identityFullName"),
    phone: t("identityPhone"),
    email: t("identityEmail"),
    dateOfBirth: t("identityDob"),
  };

  const copyLabel = (lbl: string) =>
    tCommon("copied") === "Copied"
      ? `${tCommon("copy")} ${lbl}`
      : `${tCommon("copy")}${lbl}`;

  if (!address) {
    return (
      <Card className="border-dashed border-2 bg-muted/30">
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <div className="rounded-full bg-primary/10 p-4 mb-4">
            <MapPin className="size-8 text-primary" />
          </div>
          <p className="text-muted-foreground text-lg font-medium">
            {t("noAddress")}
          </p>
          <p className="text-muted-foreground/70 text-sm mt-1">{t("hint")}</p>
        </CardContent>
      </Card>
    );
  }

  const stateCodeNormalized =
    address.stateCode && /^[A-Za-z]{2}$/.test(address.stateCode.trim())
      ? address.stateCode.trim().toUpperCase()
      : null;
  const stateInfo = stateCodeNormalized
    ? US_STATES.find((s) => s.value === stateCodeNormalized)
    : null;
  const stateDisplay = stateInfo?.label ?? address.state;

  return (
    <Card className="border border-border bg-card shadow-md overflow-hidden">
      <div className="h-1.5 bg-primary w-full" />
      <CardContent className="pt-6 pb-5">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="rounded-full bg-primary/10 p-2">
                <MapPin className="size-4 text-primary" />
              </div>
              <span className="text-xs font-semibold tracking-widest uppercase text-primary">
                {t("result")}
              </span>
            </div>
            <Badge
              variant={address.isReal ? "default" : "secondary"}
              className="text-xs"
            >
              {address.isReal ? t("realAddress") : t("virtualAddress")}
            </Badge>
          </div>

          <div className="flex flex-col gap-1">
            {identity && (
              <div className="border-b border-border pb-3 mb-2">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  {t("virtualIdentity")}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1">
                  {IDENTITY_KEYS.map((key) => (
                    <div key={key} className="py-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          {identityLabels[key]}
                        </p>
                        <CopyButton
                          text={identity[key]}
                          label={identityLabels[key]}
                          copiedText={tCommon("copied")}
                          copyTextTemplate={copyLabel}
                        />
                      </div>
                      <p className="text-foreground font-medium font-mono text-sm break-words">
                        {identity[key]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="py-1.5">
              <div className="flex items-center gap-2 mb-0.5">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {t("street")}
                </p>
                <CopyButton
                  text={address.street}
                  label={t("street")}
                  copiedText={tCommon("copied")}
                  copyTextTemplate={copyLabel}
                />
              </div>
              <p className="text-foreground font-medium font-mono text-sm break-words">
                {address.street}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 py-1.5">
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {t("city")}
                  </p>
                  <CopyButton
                    text={address.city}
                    label={t("city")}
                    copiedText={tCommon("copied")}
                    copyTextTemplate={copyLabel}
                  />
                </div>
                <p className="text-foreground font-medium font-mono text-sm break-words">
                  {address.city}
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {t("state")}
                  </p>
                  <CopyButton
                    text={address.state}
                    label={t("state")}
                    copiedText={tCommon("copied")}
                    copyTextTemplate={copyLabel}
                  />
                </div>
                <p className="text-foreground font-medium font-mono text-sm break-words">
                  {stateDisplay}
                  {stateCodeNormalized ? (
                    <span className="text-xs text-muted-foreground ml-1">
                      （{stateCodeNormalized}）
                    </span>
                  ) : null}
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {t("zipCode")}
                  </p>
                  <CopyButton
                    text={address.zipCode}
                    label={t("zipCode")}
                    copiedText={tCommon("copied")}
                    copyTextTemplate={copyLabel}
                  />
                </div>
                <p className="text-foreground font-medium font-mono text-sm break-words">
                  {address.zipCode}
                </p>
              </div>
            </div>

            <div className="rounded-lg bg-muted/50 p-3 border border-border py-1.5">
              <div className="flex items-center gap-2 mb-0.5">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {t("fullAddress")}
                </p>
                <CopyButton
                  text={address.fullAddress}
                  label={t("fullAddress")}
                  copiedText={tCommon("copied")}
                  copyTextTemplate={copyLabel}
                />
              </div>
              <p className="text-foreground font-medium font-mono text-sm leading-relaxed break-words">
                {address.fullAddress}
              </p>
            </div>
          </div>

          {address.isReal && (
            <div className="flex items-start gap-2 text-xs text-muted-foreground bg-blue-50 dark:bg-blue-950/30 p-3 rounded-md border border-blue-100 dark:border-blue-900/50">
              <ExternalLink className="size-3.5 mt-0.5 shrink-0 text-blue-500" />
              <p>
                {t("realAddressTip")}
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    address.fullAddress,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline font-medium mx-1"
                >
                  Google Maps
                </a>
                {t("or")}
                <a
                  href="https://www.smarty.com/products/single-address"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline font-medium mx-1"
                >
                  USPS
                </a>
                {t("verifyOn")}
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
