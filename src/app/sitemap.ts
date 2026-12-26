import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://manaiakalani.github.io";
  return [
    { url: `${base}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/about/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/projects/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  ];
}
