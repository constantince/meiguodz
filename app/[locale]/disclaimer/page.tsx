import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { ThemeToggle } from "@/components/theme-toggle";
import { LocaleSwitcher } from "@/components/locale-switcher";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "disclaimer" });
  return {
    title: t("title"),
    description: t("intro"),
  };
}

export default async function DisclaimerPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations("disclaimer");
  const tCommon = await getTranslations("common");
  const tFooter = await getTranslations("footer");

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-2xl px-6 py-5 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
            aria-label={tCommon("backHome")}
          >
            <Image
              src="/apple-touch-icon.png"
              alt=""
              width={40}
              height={40}
              className="rounded-lg shrink-0"
            />
            <div>
              <h1 className="text-xl font-bold text-foreground tracking-tight text-balance">
                {tCommon("siteName")}
              </h1>
              <p className="text-sm text-muted-foreground">
                {tCommon("subtitle")}
              </p>
            </div>
          </Link>
          <div className="flex items-center gap-1">
            <LocaleSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-2xl w-full px-6 py-10 flex-1">
        <div className="rounded-lg border border-border bg-card shadow-md overflow-hidden">
          <div className="h-1.5 bg-primary w-full" />
          <article className="px-6 pt-6 pb-6 text-sm">
            <h2 className="text-lg font-bold mb-4 text-primary">
              {t("title")}
            </h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              {t("intro")}
            </p>

            <h3 className="text-base font-semibold text-foreground mb-2">
              {t("section1Title")}
            </h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              {t("section1Text")}
            </p>

            <h3 className="text-base font-semibold text-foreground mb-2">
              {t("section2Title")}
            </h3>
            <ul className="list-disc pl-5 text-muted-foreground mb-4 space-y-1">
              <li>{t("section2Item1")}</li>
              <li>{t("section2Item2")}</li>
            </ul>

            <h3 className="text-base font-semibold text-foreground mb-2">
              {t("section3Title")}
            </h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              {t("section3Text")}
            </p>

            <h3 className="text-base font-semibold text-foreground mb-2">
              {t("section4Title")}
            </h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              {t("section4Text")}
            </p>

            <h3 className="text-base font-semibold text-foreground mb-2">
              {t("section5Title")}
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {t("section5Text")}
            </p>
          </article>
        </div>
      </main>

      <footer className="border-t border-border mt-auto">
        <div className="mx-auto max-w-2xl px-6 py-6 text-center">
          <p className="text-xs text-muted-foreground text-balance mb-4">
            {tFooter("disclaimerText")}
          </p>
          <div className="flex justify-center gap-6 text-sm text-muted-foreground flex-wrap">
            <a
              href="https://chromewebstore.google.com/detail/%E7%BE%8E%E5%9B%BD%E5%9C%B0%E5%9D%80%E7%94%9F%E6%88%90%E5%99%A8/jnjplppoebjchnioelgfpjomdlchaonc"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors font-medium"
            >
              {tCommon("chromeExtension")}
            </a>
            <Link
              href="/disclaimer"
              className="text-foreground font-medium transition-colors"
            >
              {tCommon("disclaimer")}
            </Link>
            <Link href="/about" className="hover:text-foreground transition-colors">
              {tCommon("about")}
            </Link>
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              {tCommon("privacy")}
            </Link>
            <a
              href="https://climate.stripe.com/hurcRu"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              {tCommon("donate")}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
