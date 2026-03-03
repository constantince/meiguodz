"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const isHomePage = (pathname: string) => pathname === "/" || /^\/[a-z]{2}$/.test(pathname);

interface HeaderBrandingProps {
  title: string;
  subtitle: string;
}

export function HeaderBranding({ title, subtitle }: HeaderBrandingProps) {
  const pathname = usePathname();
  const isHome = isHomePage(pathname);

  const content = (
    <>
      <Image
        src="/apple-touch-icon.png"
        alt=""
        width={40}
        height={40}
        className="rounded-lg shrink-0"
      />
      <div>
        <h1 className="text-xl font-bold text-foreground tracking-tight text-balance">
          {title}
        </h1>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>
    </>
  );

  if (isHome) {
    return (
      <div className="flex items-center gap-3 cursor-default" aria-hidden="true">
        {content}
      </div>
    );
  }

  return (
    <Link
      href="/"
      className="flex items-center gap-3 hover:opacity-80 transition-opacity"
      aria-label="返回首页"
    >
      {content}
    </Link>
  );
}
