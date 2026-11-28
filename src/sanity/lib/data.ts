import { unstable_noStore as noStore } from "next/cache";
import { getServerSanityClient } from "./client";
import {
  ALL_PROJECTS_QUERY,
  HOME_DATA_QUERY,
  PROJECT_BY_SLUG_QUERY,
  RELATED_PROJECTS_QUERY,
  SERVICE_LINKS_QUERY,
} from "./queries";
import type {
  HomePageData,
  ProjectDetail,
  ProjectSummary,
  ServiceProjectLinks,
} from "./types";

async function fetchFresh<T>(
  query: string,
  params: Record<string, unknown> = {}
): Promise<T | null> {
  noStore();
  const client = getServerSanityClient();
  if (!client) {
    return null;
  }

  return client.fetch<T>(query, params, {
    cache: "no-store",
    next: { revalidate: 0 },
  });
}

export async function getHomePageData(): Promise<HomePageData> {
  const data = await fetchFresh<HomePageData>(HOME_DATA_QUERY);
  if (!data) {
    return { featuredProjects: [], serviceLinks: null };
  }
  return {
    featuredProjects: Array.isArray(data.featuredProjects)
      ? data.featuredProjects.filter(Boolean)
      : [],
    serviceLinks: data.serviceLinks ?? null,
  };
}

export async function getAllProjects(): Promise<ProjectSummary[]> {
  const data = await fetchFresh<ProjectSummary[]>(ALL_PROJECTS_QUERY);
  return Array.isArray(data) ? data.filter(Boolean) : [];
}

export async function getProjectBySlug(
  slug: string
): Promise<ProjectDetail | null> {
  if (!slug) return null;
  return fetchFresh<ProjectDetail>(PROJECT_BY_SLUG_QUERY, { slug });
}

export async function getRelatedProjects(
  slug: string
): Promise<ProjectSummary[]> {
  const data = await fetchFresh<ProjectSummary[]>(RELATED_PROJECTS_QUERY, {
    slug,
  });
  return Array.isArray(data) ? data.filter(Boolean) : [];
}

export async function getServiceLinks(): Promise<ServiceProjectLinks | null> {
  return fetchFresh<ServiceProjectLinks>(SERVICE_LINKS_QUERY);
}
