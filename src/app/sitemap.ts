import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;
  const lastModified = new Date("2026-12-07T00:00:00.000Z");

  const coreRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/library", changeFrequency: "weekly", priority: 0.9 },
    { path: "/bundle", changeFrequency: "weekly", priority: 0.85 },
    { path: "/bundle/iconic-15-pack", changeFrequency: "weekly", priority: 0.85 },
    { path: "/bundle/hidden-shelf-pack", changeFrequency: "weekly", priority: 0.85 },
    { path: "/bundle/complete-29-library", changeFrequency: "weekly", priority: 0.85 },
    { path: "/bundle/timeless-classics-pack", changeFrequency: "weekly", priority: 0.85 },
    { path: "/about", changeFrequency: "monthly", priority: 0.7 },
    { path: "/faq", changeFrequency: "monthly", priority: 0.7 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.6 },
    { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
    { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/refund-policy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/delivery-policy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/copyright", changeFrequency: "monthly", priority: 0.4 },
  ];

  return coreRoutes.map((route) => ({
    url: `${baseUrl}${route.path || "/"}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}

