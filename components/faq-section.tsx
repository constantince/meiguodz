"use client";

import { useTranslations } from "next-intl";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const FAQ_KEYS = ["q1", "q2", "q3", "q4", "q5"] as const;

export function FaqSection() {
  const t = useTranslations("faq");
  return (
    <section className="mt-12">
      <div className="rounded-lg border border-border bg-card shadow-md overflow-hidden">
        <div className="h-1.5 bg-primary w-full" />
        <div className="px-6 pt-6 pb-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="rounded-full bg-primary/10 p-2">
              <HelpCircle className="size-4 text-primary" />
            </div>
            <span className="text-xs font-semibold tracking-widest uppercase text-primary">
              {t("title")}
            </span>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {FAQ_KEYS.map((key, i) => (
              <AccordionItem
                key={key}
                value={`item-${i}`}
                className="border-border"
              >
                <AccordionTrigger className="text-left text-foreground hover:text-primary hover:no-underline py-4">
                  {t(key)}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {t(`a${key.slice(1)}`)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
