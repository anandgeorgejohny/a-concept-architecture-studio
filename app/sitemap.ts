import type { MetadataRoute } from "next";
import { projects } from "@/lib/data";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://a-concept-architecture-studio.vercel.app";
  const routes = ["", "/projects", "/services", "/studio", "/contact", "/privacy"].map((r) => ({
    url: `${base}${r}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: r === "" ? 1 : 0.8,
  }));
  const projectRoutes = projects.map((p) => ({
    url: `${base}/projects/${p.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7,
  }));
  return [...routes, ...projectRoutes];
}
