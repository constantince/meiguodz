import { routing } from "@/i18n/routing";

/** 经服务端 307 跳转至博客，用于顶栏等需要整页刷新的入口 */
export const getBlogRedirectHref = (locale: string, slug?: string) => {
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  const tail = slug ? `/go/blog/${encodeURIComponent(slug)}` : "/go/blog";
  return `${prefix}${tail}`;
};