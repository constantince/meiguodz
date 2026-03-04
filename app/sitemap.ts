import type { MetadataRoute } from "next";
import { US_STATES } from "@/lib/address-data";

const BASE_URL = "https://meiguodz.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [];

  // 默认中文（无前缀）
  routes.push({
    url: BASE_URL,
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 1,
  });
  routes.push({
    url: `${BASE_URL}/about`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  });
  routes.push({
    url: `${BASE_URL}/disclaimer`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  });
  routes.push({
    url: `${BASE_URL}/privacy`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  });
  for (const state of US_STATES) {
    routes.push({
      url: `${BASE_URL}/${state.value.toLowerCase()}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  // 英文（/en 前缀）
  routes.push({
    url: `${BASE_URL}/en`,
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 1,
  });
  routes.push({
    url: `${BASE_URL}/en/about`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  });
  routes.push({
    url: `${BASE_URL}/en/disclaimer`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  });
  routes.push({
    url: `${BASE_URL}/en/privacy`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  });
  for (const state of US_STATES) {
    routes.push({
      url: `${BASE_URL}/en/${state.value.toLowerCase()}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  return routes;
}
