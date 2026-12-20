import type { ReactNode } from "react";
import { getBlogRedirectHref } from "@/lib/blog-nav";

type BlogMarkdownProps = {
  content: string;
  locale: string;
};

const resolveInternalHref = (href: string, locale: string) => {
  if (href === "/blog") return getBlogRedirectHref(locale);
  if (href.startsWith("/blog/")) {
    return getBlogRedirectHref(locale, href.slice("/blog/".length));
  }
  return href;
};

const renderInline = (text: string, keyPrefix: string, locale: string) => {
  const parts: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let i = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("**")) {
      parts.push(
        <strong key={`${keyPrefix}-b-${i}`} className="font-semibold text-foreground">
          {token.slice(2, -2)}
        </strong>,
      );
    } else {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const [, label, href] = linkMatch;
        const isInternal = href.startsWith("/");
        if (isInternal) {
          parts.push(
            <a
              key={`${keyPrefix}-l-${i}`}
              href={resolveInternalHref(href, locale)}
              className="text-primary underline underline-offset-2 hover:opacity-90"
            >
              {label}
            </a>,
          );
        } else {
          parts.push(
            <a
              key={`${keyPrefix}-l-${i}`}
              href={href}
              className="text-primary underline underline-offset-2 hover:opacity-90"
              target="_blank"
              rel="noopener noreferrer"
            >
              {label}
            </a>,
          );
        }
      }
    }
    lastIndex = match.index + token.length;
    i += 1;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
};

export const BlogMarkdown = ({ content, locale }: BlogMarkdownProps) => {
  const lines = content.split(/\r?\n/);
  const nodes: ReactNode[] = [];
  let listBuffer: string[] = [];
  let key = 0;

  const flushList = () => {
    if (listBuffer.length === 0) return;
    nodes.push(
      <ul
        key={`ul-${key++}`}
        className="list-disc pl-5 text-muted-foreground mb-4 space-y-1"
      >
        {listBuffer.map((item, idx) => (
          <li key={idx}>{renderInline(item, `li-${idx}`, locale)}</li>
        ))}
      </ul>,
    );
    listBuffer = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      flushList();
      continue;
    }
    if (trimmed.startsWith("- ")) {
      listBuffer.push(trimmed.slice(2));
      continue;
    }
    flushList();

    if (trimmed.startsWith("### ")) {
      nodes.push(
        <h3
          key={`h3-${key++}`}
          className="text-base font-semibold text-foreground mt-5 mb-2"
        >
          {trimmed.slice(4)}
        </h3>,
      );
      continue;
    }
    if (trimmed.startsWith("## ")) {
      nodes.push(
        <h2
          key={`h2-${key++}`}
          className="text-lg font-semibold text-foreground mt-6 mb-3"
        >
          {trimmed.slice(3)}
        </h2>,
      );
      continue;
    }
    if (trimmed.startsWith("# ")) {
      nodes.push(
        <h1
          key={`h1-${key++}`}
          className="text-xl font-bold text-foreground mt-2 mb-3"
        >
          {trimmed.slice(2)}
        </h1>,
      );
      continue;
    }

    nodes.push(
      <p key={`p-${key++}`} className="text-muted-foreground mb-4 leading-relaxed">
        {renderInline(trimmed, `p-${key}`, locale)}
      </p>,
    );
  }

  flushList();

  return <div className="blog-content">{nodes}</div>;
};