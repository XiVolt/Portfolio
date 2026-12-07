import type { MetadataRoute } from "next"
import { profile, projects } from "@/lib/content"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: profile.site, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...projects
      .filter((p) => p.page)
      .map((p) => ({
        url: `${profile.site}/projets/${p.slug}`,
        lastModified: now,
        changeFrequency: "yearly" as const,
        priority: p.featured ? 0.8 : 0.5,
      })),
  ]
}
