import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { artikel } from "@/data/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...artikel.map((a) => ({
      url: `${site.url}/artikel/${a.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
