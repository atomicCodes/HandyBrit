import type { MetadataRoute } from "next";
import { getMetadataBase } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getMetadataBase().origin;
  const lastModified = new Date();

  return [
    {
      url: base,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/gallery`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
