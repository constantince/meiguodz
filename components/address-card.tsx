"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Check, MapPin, ExternalLink, CreditCard } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { US_STATES, type GeneratedAddress } from "@/lib/address-data";
import type { VirtualIdentity } from "@/lib/identity-data";
import type { VirtualCreditCard } from "@/lib/virtual-credit-card";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const IDENTITY_KEYS: (keyof VirtualIdentity)[] = [
  "fullName",
  "gender",
  "age",
  "phone",
  "email",
  "dateOfBirth",
];

interface AddressCardProps {
  address: GeneratedAddress | null;
  identity?: VirtualIdentity | null;
  virtualCreditCard?: VirtualCreditCard | null;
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

export function AddressCard({
  address,
  identity,
  virtualCreditCard,
  locale: _locale,
}: AddressCardProps) {
  const t = useTranslations("addressCard");
  const tCommon = useTranslations("common");

  const identityLabels: Record<keyof VirtualIdentity, string> = {
    fullName: t("identityFullName"),
    gender: t("identityGender"),
    age: t("identityAge"),
    phone: t("identityPhone"),
    email: t("identityEmail"),
    dateOfBirth: t("identityDob"),
  };

  const formatIdentityDisplayValue = (
    key: keyof VirtualIdentity,
    id: VirtualIdentity,
  ): string => {
    if (key === "gender") {
      return id.gender === "female"
        ? t("identityGenderFemale")
        : t("identityGenderMale");
    }
    if (key === "age") {
      return String(id.age);
    }
    return String(id[key]);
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
    !address.countryCode ||
    address.countryCode === "US"
      ? address.stateCode && /^[A-Za-z]{2}$/.test(address.stateCode.trim())
        ? address.stateCode.trim().toUpperCase()
        : null
      : null;
  const stateInfo = stateCodeNormalized
    ? US_STATES.find((s) => s.value === stateCodeNormalized)
    : null;
  const stateDisplay = stateInfo?.label ?? address.state;
  const isUkAddress = address.countryCode === "GB";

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
              className="inline-flex items-center gap-1 text-xs"
            >
              <MapPin className="size-3" aria-hidden />
              {address.isReal
                ? t("realAddress")
                : isUkAddress
                  ? t("ukVirtualAddress")
                  : t("virtualAddress")}
            </Badge>
          </div>

          <div className="flex flex-col gap-4">
            <div className="rounded-lg border border-sky-200/80 dark:border-sky-800/60 bg-sky-50/90 dark:bg-sky-950/35 p-4 space-y-1">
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
                      {isUkAddress ? t("county") : t("state")}
                    </p>
                    <CopyButton
                      text={address.state}
                      label={isUkAddress ? t("county") : t("state")}
                      copiedText={tCommon("copied")}
                      copyTextTemplate={copyLabel}
                    />
                  </div>
                  <p className="text-foreground font-medium font-mono text-sm break-words">
                    {stateDisplay}
                    {!isUkAddress && stateCodeNormalized ? (
                      <span className="text-xs text-muted-foreground ml-1">
                        （{stateCodeNormalized}）
                      </span>
                    ) : null}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      {isUkAddress ? t("postcode") : t("zipCode")}
                    </p>
                    <CopyButton
                      text={address.zipCode}
                      label={isUkAddress ? t("postcode") : t("zipCode")}
                      copiedText={tCommon("copied")}
                      copyTextTemplate={copyLabel}
                    />
                  </div>
                  <p className="text-foreground font-medium font-mono text-sm break-words">
                    {address.zipCode}
                  </p>
                </div>
              </div>

              <div className="rounded-md bg-background/70 dark:bg-background/40 p-3 border border-sky-200/60 dark:border-sky-800/50">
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

            {identity && (
              <div className="rounded-lg border border-violet-200/80 dark:border-violet-800/60 bg-violet-50/90 dark:bg-violet-950/35 p-4">
                <p className="text-xs font-bold text-foreground uppercase tracking-wider mb-3">
                  {t("virtualIdentity")}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1">
                  {IDENTITY_KEYS.map((key) => (
                    <div key={key} className="py-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="text-xs font-bold text-foreground uppercase tracking-wider">
                          {identityLabels[key]}
                        </p>
                        <CopyButton
                          text={formatIdentityDisplayValue(key, identity)}
                          label={identityLabels[key]}
                          copiedText={tCommon("copied")}
                          copyTextTemplate={copyLabel}
                        />
                      </div>
                      <p className="text-foreground font-medium font-mono text-sm break-words">
                        {formatIdentityDisplayValue(key, identity)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {virtualCreditCard && (
              <div className="rounded-lg border border-amber-200/80 dark:border-amber-900/50 bg-amber-50/90 dark:bg-amber-950/30 p-4">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <CreditCard
                      className="size-4 text-amber-700 dark:text-amber-400 shrink-0"
                      aria-hidden
                    />
                    <p className="text-xs font-bold text-foreground uppercase tracking-wider truncate">
                      {t("virtualCreditCard")}
                    </p>
                  </div>
                  <Badge variant="outline" className="text-[10px] shrink-0 border-amber-300 dark:border-amber-700">
                    {t("virtualCreditBadge")}
                  </Badge>
                </div>
                <div className="space-y-3">
                  <div className="py-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-xs font-bold text-foreground uppercase tracking-wider">
                        {t("cardNumber")}
                      </p>
                      <CopyButton
                        text={virtualCreditCard.numberDigits}
                        label={t("cardNumber")}
                        copiedText={tCommon("copied")}
                        copyTextTemplate={copyLabel}
                      />
                    </div>
                    <p className="text-foreground font-medium font-mono text-sm tracking-wide break-all">
                      {virtualCreditCard.numberFormatted}
                    </p>
                  </div>
                  <div className="py-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-xs font-bold text-foreground uppercase tracking-wider">
                        {t("cardHolder")}
                      </p>
                      <CopyButton
                        text={virtualCreditCard.holderName}
                        label={t("cardHolder")}
                        copiedText={tCommon("copied")}
                        copyTextTemplate={copyLabel}
                      />
                    </div>
                    <p className="text-foreground font-medium font-mono text-sm break-words">
                      {virtualCreditCard.holderName}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div>
                      <div className="flex items-center gap-1 mb-0.5 flex-wrap">
                        <p className="text-xs font-bold text-foreground uppercase tracking-wider">
                          {t("cardExpiry")}
                        </p>
                        <CopyButton
                          text={virtualCreditCard.expiry}
                          label={t("cardExpiry")}
                          copiedText={tCommon("copied")}
                          copyTextTemplate={copyLabel}
                        />
                      </div>
                      <p className="text-foreground font-medium font-mono text-sm">
                        {virtualCreditCard.expiry}
                      </p>
                    </div>
                    <div>
                      <div className="flex items-center gap-1 mb-0.5 flex-wrap">
                        <p className="text-xs font-bold text-foreground uppercase tracking-wider">
                          {t("cardCvv")}
                        </p>
                        <CopyButton
                          text={virtualCreditCard.cvv}
                          label={t("cardCvv")}
                          copiedText={tCommon("copied")}
                          copyTextTemplate={copyLabel}
                        />
                      </div>
                      <p className="text-foreground font-medium font-mono text-sm">
                        {virtualCreditCard.cvv}
                      </p>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <p className="text-xs font-bold text-foreground uppercase tracking-wider mb-0.5">
                        {t("cardBrand")}
                      </p>
                      <p className="text-foreground font-medium text-sm">
                        {virtualCreditCard.brand}
                      </p>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
                  {t("virtualCreditCardHint")}
                </p>
              </div>
            )}
          </div>

          {address.isReal && !isUkAddress && (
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
