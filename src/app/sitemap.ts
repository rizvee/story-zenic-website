import type { MetadataRoute } from "next";
import { IS_INDEXABLE_PRODUCTION, PRODUCTION_SITE_URL } from "@/lib/seo";
import { getAllProjects } from "@/sanity/lib/data";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!IS_INDEXABLE_PRODUCTION || !PRODUCTION_SITE_URL) {
    return [];
  }

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${PRODUCTION_SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${PRODUCTION_SITE_URL}/portfolio`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${PRODUCTION_SITE_URL}/services`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${PRODUCTION_SITE_URL}/process`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${PRODUCTION_SITE_URL}/contact`, changeFrequency: "monthly", priority: 0.7 },
  ];

  const projects = await getAllProjects();
  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${PRODUCTION_SITE_URL}/portfolio/${project.slug}`,
    lastModified: project.publishedAt ? new Date(project.publishedAt) : undefined,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...projectRoutes];
}
