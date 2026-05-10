"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Check, User } from "lucide-react";
import { useState } from "react";
import {
  type VirtualIdentity,
  computeAgeFromIsoDate,
} from "@/lib/identity-data";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface IdentityCardProps {
  identity: VirtualIdentity | null;
}

function CopyButton({
  text,
  label,
  className,
}: {
  text: string;
  label: string;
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
          aria-label={`复制${label}`}
        >
          {copied ? (
            <Check className="size-3 text-green-500" />
          ) : (
            <Copy className="size-3 text-muted-foreground" />
          )}
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <span>{copied ? "已复制" : `复制${label}`}</span>
      </TooltipContent>
    </Tooltip>
  );
}

const formatIdentityField = (
  key: keyof VirtualIdentity,
  id: VirtualIdentity,
): string => {
  if (key === "gender") {
    if (id.gender === "female") return "女";
    if (id.gender === "male") return "男";
    return "—";
  }
  if (key === "age") {
    if (typeof id.age === "number" && Number.isFinite(id.age)) {
      return String(id.age);
    }
    return String(computeAgeFromIsoDate(id.dateOfBirth));
  }
  return String(id[key]);
};

const FIELDS: { key: keyof VirtualIdentity; label: string }[] = [
  { key: "fullName", label: "姓名" },
  { key: "gender", label: "性别" },
  { key: "age", label: "年龄" },
  { key: "phone", label: "电话" },
  { key: "email", label: "邮箱" },
  { key: "dateOfBirth", label: "出生日期" },
];

export function IdentityCard({ identity }: IdentityCardProps) {
  if (!identity) {
    return (
      <Card className="border-dashed border-2 bg-muted/30">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <div className="rounded-full bg-primary/10 p-4 mb-4">
            <User className="size-8 text-primary" />
          </div>
          <p className="text-muted-foreground text-lg font-medium">
            尚未生成身份信息
          </p>
          <p className="text-muted-foreground/70 text-sm mt-1">
            点击「生成地址」后自动生成
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border border-border bg-card shadow-md overflow-hidden">
      <div className="h-1.5 bg-primary w-full" />
      <CardContent className="pt-8 pb-6">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <div className="rounded-full bg-primary/10 p-2">
              <User className="size-4 text-primary" />
            </div>
            <span className="text-xs font-semibold tracking-widest uppercase text-primary">
              虚拟身份信息
            </span>
          </div>

          <div className="flex flex-col gap-4">
            {FIELDS.map(({ key, label }) => (
              <div key={key}>
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {label}
                  </p>
                  <CopyButton
                    text={formatIdentityField(key, identity)}
                    label={label}
                  />
                </div>
                <p className="text-foreground font-medium font-mono break-words">
                  {formatIdentityField(key, identity)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
