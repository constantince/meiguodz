"use client";

import { useTranslations } from "next-intl";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle, MapPinned } from "lucide-react";

const FAQ_KEYS = ["q1", "q2", "q3", "q4", "q5"] as const;

export type FaqItem = { q: string; a: string };

type FaqSectionProps = {
  /** 州落地页：仅展示简介，不展示常见问题 */
  introOnly?: boolean;
  stateSpotlight?: string;
  stateSpotlightTitle?: string;
  /** 本州中文/英文维基百科条目 */
  stateSpotlightWikiHref?: string;
  countryIntroTitle?: string;
  countryIntro?: string;
  countryFactsTitle?: string;
  countryFacts?: string[];
  countryFaqItems?: FaqItem[];
  countryWikipediaHref?: string;
};

export function FaqSection({
  introOnly = false,
  stateSpotlight,
  stateSpotlightTitle,
  stateSpotlightWikiHref,
  countryIntroTitle,
  countryIntro,
  countryFactsTitle,
  countryFacts,
  countryFaqItems,
  countryWikipediaHref,
}: FaqSectionProps) {
  const tFaq = useTranslations("faq");
  const tStatePage = useTranslations("statePage");

  if (
    introOnly &&
    stateSpotlight &&
    stateSpotlightTitle
  ) {
    return (
      <section
        id="country-intro"
        className="mt-12 scroll-mt-28"
        aria-labelledby="state-intro-heading"
      >
        <div className="rounded-lg border border-border bg-card shadow-md overflow-hidden">
          <div className="h-1.5 bg-primary w-full" />
          <div className="px-6 pt-6 pb-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="rounded-full bg-primary/10 p-2">
                <MapPinned className="size-4 text-primary" aria-hidden />
              </div>
              <span className="text-xs font-semibold tracking-widest uppercase text-primary">
                {tStatePage("introSectionLabel")}
              </span>
            </div>
            <h2
              id="state-intro-heading"
              className="text-base font-semibold text-foreground mb-3 text-balance"
            >
              {stateSpotlightTitle}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {stateSpotlight}
            </p>
            {stateSpotlightWikiHref ? (
              <p className="mt-5">
                <a
                  href={stateSpotlightWikiHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                  aria-label={tStatePage("wikipediaLinkAria")}
                >
                  {tStatePage("wikipediaLink")}
                  <span className="ml-1" aria-hidden>
                    ↗
                  </span>
                </a>
              </p>
            ) : null}
          </div>
        </div>
      </section>
    );
  }

  const faqItems: FaqItem[] =
    countryFaqItems && countryFaqItems.length > 0
      ? countryFaqItems
      : FAQ_KEYS.map((key) => ({
          q: tFaq(key),
          a: tFaq(`a${key.slice(1)}`),
        }));

  return (
    <section
      id={countryIntro && countryIntroTitle ? undefined : "country-intro"}
      className="mt-12 scroll-mt-28"
    >
      <div className="rounded-lg border border-border bg-card shadow-md overflow-hidden">
        <div className="h-1.5 bg-primary w-full" />
        <div className="px-6 pt-6 pb-2">
          {countryIntro && countryIntroTitle ? (
            <div id="country-intro" className="mb-8 scroll-mt-28">
              <div className="flex items-center gap-2 mb-4">
                <div className="rounded-full bg-primary/10 p-2">
                  <MapPinned className="size-4 text-primary" aria-hidden />
                </div>
                <span className="text-xs font-semibold tracking-widest uppercase text-primary">
                  {countryIntroTitle}
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {countryIntro}
              </p>
              {countryWikipediaHref ? (
                <p className="mt-5">
                  <a
                    href={countryWikipediaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                    aria-label={tStatePage("wikipediaLinkAria")}
                  >
                    {tStatePage("wikipediaLink")}
                    <span className="ml-1" aria-hidden>
                      ↗
                    </span>
                  </a>
                </p>
              ) : null}
              {countryFacts && countryFacts.length > 0 ? (
                <div className="mt-5 rounded-lg border border-border bg-muted/40 p-4">
                  {countryFactsTitle ? (
                    <h3 className="text-sm font-semibold text-foreground mb-3">
                      {countryFactsTitle}
                    </h3>
                  ) : null}
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {countryFacts.map((fact) => (
                      <li key={fact} className="flex gap-2 leading-relaxed">
                        <span className="mt-2 size-1.5 rounded-full bg-primary shrink-0" />
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          ) : null}
          <div className="flex items-center gap-2 mb-6">
            <div className="rounded-full bg-primary/10 p-2">
              <HelpCircle className="size-4 text-primary" />
            </div>
            <span className="text-xs font-semibold tracking-widest uppercase text-primary">
              {tFaq("title")}
            </span>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, i) => (
              <AccordionItem
                key={`faq-${i}`}
                value={`item-${i}`}
                className="border-border"
              >
                <AccordionTrigger className="text-left text-foreground hover:text-primary hover:no-underline py-4">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground whitespace-pre-line">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
