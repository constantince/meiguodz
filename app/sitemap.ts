import { MetadataRoute } from "next";
import { US_STATES } from "@/lib/address-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://meiguodz.com";

  const stateUrls: MetadataRoute.Sitemap = US_STATES.map((s) => ({
    url: `${baseUrl}/${s.value.toLowerCase()}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    ...stateUrls,
  ];
}
