import { MetadataRoute } from "next";
import { US_STATES } from "@/lib/address-data";

const BASE_URL = "https://meiguodz.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/disclaimer",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const stateRoutes = US_STATES.map((state) => ({
    url: `${BASE_URL}/${state.value.toLowerCase()}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...routes, ...stateRoutes];
}
