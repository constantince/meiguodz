"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Copy,
  Check,
  MapPin,
  ExternalLink,
  CreditCard,
} from "lucide-react";
import { AddressLocaleGuideDialog } from "@/components/address-locale-guide-dialog";
import { useCallback, useState } from "react";
import { useTranslations } from "next-intl";
import { US_STATES, type GeneratedAddress } from "@/lib/address-data";
import { regionFromCountryCode } from "@/lib/address-region-from-code";
import {
  REGION_SUBDIVISION_FIELD_KIND,
  getSubdivisionDisplayName,
  matchSubdivision,
  type SubdivisionFieldKind,
} from "@/lib/region-subdivisions";
import { getRegionMeta } from "@/lib/address-regions";
import { IdentityTempMail } from "@/components/identity-temp-mail";
import type { VirtualIdentity } from "@/lib/identity-data";
import type { VirtualCreditCard } from "@/lib/virtual-credit-card";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const IDENTITY_KEYS: Exclude<keyof VirtualIdentity, "fullNameNative">[] = [
  "fullName",
  "gender",
  "age",
  "phone",
  "email",
  "username",
  "password",
  "securityQuestion",
  "securityAnswer",
  "dateOfBirth",
];

interface AddressCardProps {
  address: GeneratedAddress | null;
  identity?: VirtualIdentity | null;
  virtualCreditCard?: VirtualCreditCard | null;
  locale: string;
  onIdentityEmailChange?: (email: string) => void;
}

const subdivisionMessageKey = (
  kind: SubdivisionFieldKind
):
  | "state"
  | "province"
  | "prefecture"
  | "county"
  | "regionAdmin"
  | "districtAdmin" => {
  switch (kind) {
    case "usState":
      return "state";
    case "province":
      return "province";
    case "prefecture":
      return "prefecture";
    case "county":
      return "county";
    case "region":
      return "regionAdmin";
    case "district":
      return "districtAdmin";
    default:
      return "province";
  }
};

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
  locale,
  onIdentityEmailChange,
}: AddressCardProps) {
  const t = useTranslations("addressCard");
  const tCommon = useTranslations("common");
  const [tempMailActive, setTempMailActive] = useState(false);

  const handleTempMailActiveChange = useCallback((active: boolean) => {
    setTempMailActive(active);
  }, []);

  type IdentityDisplayKey = Exclude<keyof VirtualIdentity, "fullNameNative">;

  const identityLabels: Record<IdentityDisplayKey, string> = {
    fullName: t("identityFullName"),
    gender: t("identityGender"),
    age: t("identityAge"),
    phone: t("identityPhone"),
    email: t("identityEmail"),
    username: t("identityUsername"),
    password: t("identityPassword"),
    securityQuestion: t("identitySecurityQuestion"),
    securityAnswer: t("identitySecurityAnswer"),
    dateOfBirth: t("identityDob"),
  };

  const formatIdentityDisplayValue = (
    key: IdentityDisplayKey,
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
    if (key === "fullName") {
      return id.fullName;
    }
    const value = id[key];
    if (value === undefined || value === null) return "—";
    return String(value);
  };

  const copyLabel = (lbl: string) =>
    tCommon("copied") === "Copied"
      ? `${tCommon("copy")} ${lbl}`
      : `${tCommon("copy")}${lbl}`;

  const getIdentityFieldColClass = (key: IdentityDisplayKey): string => {
    if (key === "fullName") {
      return "col-span-1 sm:col-span-2 lg:col-span-3";
    }
    if (key === "securityQuestion") {
      return "col-span-1 sm:col-span-2 lg:col-span-3";
    }
    if (key === "email" && tempMailActive) {
      return "col-span-1 sm:col-span-2 lg:col-span-3";
    }
    return "col-span-1";
  };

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

  const addressRegion = regionFromCountryCode(address.countryCode);
  const isUsAddress = addressRegion === "us";
  const subdivisionKind = REGION_SUBDIVISION_FIELD_KIND[addressRegion];
  const showSubdivisionField = subdivisionKind !== "none";
  const subdivisionLabel = t(subdivisionMessageKey(subdivisionKind));

  const stateCodeNormalized =
    isUsAddress &&
    address.stateCode &&
    /^[A-Za-z]{2}$/.test(address.stateCode.trim())
      ? address.stateCode.trim().toUpperCase()
      : null;
  const stateInfo = stateCodeNormalized
    ? US_STATES.find((s) => s.value === stateCodeNormalized)
    : null;

  let stateDisplay = stateInfo?.label ?? address.state;
  if (!isUsAddress && address.countryCode) {
    const matched = matchSubdivision(
      addressRegion as Exclude<typeof addressRegion, "us">,
      address.state
    );
    if (matched) {
      stateDisplay = getSubdivisionDisplayName(matched, locale);
    }
  }
  if (locale === "zh" && stateInfo) {
    const usMeta = US_STATES.find((s) => s.value === stateInfo.value);
    if (usMeta) stateDisplay = usMeta.labelZh;
  }

  const isUkAddress = address.countryCode === "GB";
  const regionMeta = getRegionMeta(addressRegion);
  const countryDisplay =
    locale === "zh"
      ? regionMeta?.labelZh
      : regionMeta?.labelEn;
  const showPostcodeField =
    addressRegion !== "hk" || Boolean(address.zipCode?.trim());
  const postalLabel =
    isUsAddress ? t("zipCode") : isUkAddress ? t("postcode") : t("postcode");
  const regionalStateCode =
    !isUsAddress && address.stateCode && showSubdivisionField
      ? address.stateCode.trim()
      : null;

  return (
    <Card className="border border-border/70 bg-card shadow-sm overflow-hidden">
      <div className="h-1 bg-primary/80 w-full" />
      <CardContent className="pt-2 pb-4 sm:pt-3 sm:pb-5">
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

              {countryDisplay && !isUsAddress ? (
                <div className="py-1.5">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-0.5">
                    {t("country")}
                  </p>
                  <p className="text-foreground font-medium font-mono text-sm break-words">
                    {countryDisplay}
                    {address.countryCode ? (
                      <span className="text-xs text-muted-foreground ml-1">
                        （{address.countryCode}）
                      </span>
                    ) : null}
                  </p>
                </div>
              ) : null}

              <div
                className={`grid grid-cols-1 gap-2 py-1.5 ${
                  showSubdivisionField && showPostcodeField
                    ? "md:grid-cols-3"
                    : showSubdivisionField || showPostcodeField
                      ? "md:grid-cols-2"
                      : "md:grid-cols-1"
                }`}
              >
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
                {showSubdivisionField ? (
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        {subdivisionLabel}
                      </p>
                      <CopyButton
                        text={address.state}
                        label={subdivisionLabel}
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
                      ) : regionalStateCode ? (
                        <span className="text-xs text-muted-foreground ml-1">
                          （{regionalStateCode}）
                        </span>
                      ) : null}
                    </p>
                  </div>
                ) : null}
                {showPostcodeField ? (
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        {postalLabel}
                      </p>
                      <CopyButton
                        text={address.zipCode}
                        label={postalLabel}
                        copiedText={tCommon("copied")}
                        copyTextTemplate={copyLabel}
                      />
                    </div>
                    <p className="text-foreground font-medium font-mono text-sm break-words">
                      {address.zipCode || "—"}
                    </p>
                  </div>
                ) : null}
              </div>

              <div className="rounded-md bg-background/70 dark:bg-background/40 p-3 border border-sky-200/60 dark:border-sky-800/50">
                <div className="flex items-center gap-2 mb-0.5">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {t("fullAddress")}
                  </p>
                  {address.localeGuide ? (
                    <AddressLocaleGuideDialog
                      locale={locale}
                      guide={address.localeGuide}
                      renderCopyButton={(text, label) => (
                        <CopyButton
                          text={text}
                          label={label}
                          copiedText={tCommon("copied")}
                          copyTextTemplate={copyLabel}
                        />
                      )}
                    />
                  ) : null}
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
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-3">
                  {IDENTITY_KEYS.map((key) => (
                    <div
                      key={key}
                      className={`min-w-0 py-0.5 ${getIdentityFieldColClass(key)} ${
                        key === "email" && tempMailActive
                          ? "rounded-md border border-emerald-500/40 bg-emerald-500/5 px-2 -mx-2"
                          : ""
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="text-xs font-bold text-foreground uppercase tracking-wider">
                          {identityLabels[key]}
                        </p>
                        {key === "email" && tempMailActive ? (
                          <span className="text-[10px] font-medium text-emerald-700 dark:text-emerald-400 normal-case tracking-normal">
                            {t("identityEmailLive")}
                          </span>
                        ) : null}
                        {!(key === "fullName" && identity.fullNameNative) ? (
                          <CopyButton
                            text={formatIdentityDisplayValue(key, identity)}
                            label={identityLabels[key]}
                            copiedText={tCommon("copied")}
                            copyTextTemplate={copyLabel}
                          />
                        ) : null}
                      </div>
                      {key === "fullName" && identity.fullNameNative ? (
                        <div className="grid grid-cols-2 gap-3 sm:gap-4">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 mb-0.5">
                              <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wide">
                                {t("identityFullNameNative")}
                              </p>
                              <CopyButton
                                text={identity.fullNameNative}
                                label={t("identityFullNameNative")}
                                copiedText={tCommon("copied")}
                                copyTextTemplate={copyLabel}
                              />
                            </div>
                            <p className="text-foreground font-medium font-mono text-sm break-words">
                              {identity.fullNameNative}
                            </p>
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 mb-0.5">
                              <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wide">
                                {t("identityFullNameEnglish")}
                              </p>
                              <CopyButton
                                text={identity.fullName}
                                label={t("identityFullNameEnglish")}
                                copiedText={tCommon("copied")}
                                copyTextTemplate={copyLabel}
                              />
                            </div>
                            <p className="text-foreground font-medium font-mono text-sm break-words">
                              {identity.fullName}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <p className="text-foreground font-medium font-mono text-sm break-words">
                          {formatIdentityDisplayValue(key, identity)}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
                {onIdentityEmailChange ? (
                  <IdentityTempMail
                    identity={identity}
                    onIdentityEmailChange={onIdentityEmailChange}
                    onTempMailActiveChange={handleTempMailActiveChange}
                  />
                ) : null}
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
