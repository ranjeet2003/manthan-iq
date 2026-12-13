import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { courses } from "@/data/courses";
import { articles } from "@/data/current-affairs";

// Static content: use fixed dates (Cache Components disallows reading the
// current time during prerendering). Update when content changes.
const CONTENT_UPDATED = "2026-12-12";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const staticRoutes: { path: string; priority: number; freq: "daily" | "weekly" | "monthly" | "yearly" }[] = [
    { path: "", priority: 1, freq: "daily" },
    { path: "/courses", priority: 0.9, freq: "weekly" },
    { path: "/test-series", priority: 0.8, freq: "weekly" },
    { path: "/current-affairs", priority: 0.9, freq: "daily" },
    { path: "/study-material", priority: 0.8, freq: "weekly" },
    { path: "/about", priority: 0.5, freq: "monthly" },
    { path: "/contact", priority: 0.5, freq: "monthly" },
    { path: "/privacy-policy", priority: 0.2, freq: "yearly" },
    { path: "/terms-and-conditions", priority: 0.2, freq: "yearly" },
    { path: "/refund-policy", priority: 0.2, freq: "yearly" },
  ];

  return [
    ...staticRoutes.map((r) => ({
      url: `${base}${r.path}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: r.freq,
      priority: r.priority,
    })),
    ...courses.map((c) => ({
      url: `${base}/courses/${c.slug}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...articles.map((a) => ({
      url: `${base}/current-affairs/${a.slug}`,
      lastModified: a.date,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
