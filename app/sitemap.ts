import type { MetadataRoute } from "next";
import { US_STATES } from "@/lib/address-data";
import { ADDRESS_REGIONS } from "@/lib/address-regions";
import { getAllBlogPosts } from "@/lib/blog";

const BASE_URL = "https://meiguodz.com";

const getLocalizedUrl = (path = "") => ({
  zh: `${BASE_URL}${path}`,
  en: `${BASE_URL}/en${path}`,
});

const getStaticAlternates = (path = "") => {
  const urls = getLocalizedUrl(path);

  return {
    languages: {
      "zh-CN": urls.zh,
      en: urls.en,
      "x-default": urls.zh,
    },
  };
};

const getStateAlternates = (state: string) => {
  const statePath = state.toLowerCase();

  return {
    languages: {
      "zh-CN": `${BASE_URL}/us/${statePath}`,
      en: `${BASE_URL}/en/us/${statePath}`,
      "x-default": `${BASE_URL}/us/${statePath}`,
    },
  };
};

const getCountryAlternates = (slug: string) => ({
  languages: {
    "zh-CN": `${BASE_URL}/${slug}`,
    en: `${BASE_URL}/en/${slug}`,
    "x-default": `${BASE_URL}/${slug}`,
  },
});

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [];
  const lastModified = new Date();

  // 默认中文（无前缀）
  routes.push({
    url: BASE_URL,
    lastModified,
    changeFrequency: "daily",
    priority: 1,
    alternates: getStaticAlternates(),
  });
  for (const region of ADDRESS_REGIONS) {
    if (!region.routeSlug) continue;
    routes.push({
      url: `${BASE_URL}/${region.routeSlug}`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.95,
      alternates: getCountryAlternates(region.routeSlug),
    });
  }
  routes.push({
    url: `${BASE_URL}/temp-mail`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.85,
    alternates: getStaticAlternates("/temp-mail"),
  });
  routes.push({
    url: `${BASE_URL}/about`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
    alternates: getStaticAlternates("/about"),
  });
  routes.push({
    url: `${BASE_URL}/disclaimer`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
    alternates: getStaticAlternates("/disclaimer"),
  });
  routes.push({
    url: `${BASE_URL}/privacy`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
    alternates: getStaticAlternates("/privacy"),
  });
  routes.push({
    url: `${BASE_URL}/blog`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.75,
    alternates: getStaticAlternates("/blog"),
  });
  for (const post of getAllBlogPosts()) {
    routes.push({
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly",
      priority: 0.65,
      alternates: getStaticAlternates(`/blog/${post.slug}`),
    });
  }
  for (const state of US_STATES) {
    routes.push({
      url: `${BASE_URL}/us/${state.value.toLowerCase()}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: getStateAlternates(state.value),
    });
  }

  // 英文（/en 前缀）
  routes.push({
    url: `${BASE_URL}/en`,
    lastModified,
    changeFrequency: "daily",
    priority: 1,
    alternates: getStaticAlternates(),
  });
  for (const region of ADDRESS_REGIONS) {
    if (!region.routeSlug) continue;
    routes.push({
      url: `${BASE_URL}/en/${region.routeSlug}`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.95,
      alternates: getCountryAlternates(region.routeSlug),
    });
  }
  routes.push({
    url: `${BASE_URL}/en/temp-mail`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.85,
    alternates: getStaticAlternates("/temp-mail"),
  });
  routes.push({
    url: `${BASE_URL}/en/about`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
    alternates: getStaticAlternates("/about"),
  });
  routes.push({
    url: `${BASE_URL}/en/disclaimer`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
    alternates: getStaticAlternates("/disclaimer"),
  });
  routes.push({
    url: `${BASE_URL}/en/privacy`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
    alternates: getStaticAlternates("/privacy"),
  });
  routes.push({
    url: `${BASE_URL}/en/blog`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.75,
    alternates: getStaticAlternates("/blog"),
  });
  for (const post of getAllBlogPosts()) {
    routes.push({
      url: `${BASE_URL}/en/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly",
      priority: 0.65,
      alternates: getStaticAlternates(`/blog/${post.slug}`),
    });
  }
  for (const state of US_STATES) {
    routes.push({
      url: `${BASE_URL}/en/us/${state.value.toLowerCase()}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: getStateAlternates(state.value),
    });
  }

  return routes;
}
