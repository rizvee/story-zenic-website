import { unstable_noStore as noStore } from "next/cache";
import { getServerSanityClient } from "./client";
import {
  ALL_PROJECTS_QUERY,
  HOME_DATA_QUERY,
  PROJECT_BY_SLUG_QUERY,
  RELATED_PROJECTS_QUERY,
  SERVICE_LINKS_QUERY,
} from "./queries";
import {
  resolveAllProjects,
  resolveHomeData,
  resolveProjectBySlug,
} from "./resolve-flagship";
import type {
  HomePageData,
  ProjectDetail,
  ProjectSummary,
  ServiceProjectLinks,
} from "./types";

/**
 * Review-only fallback is strictly disabled in Vercel Production so demo content
 * can never be silently injected into an approved production deployment.
 */
export const ALLOW_REVIEW_SHOWCASE_FALLBACK =
  process.env.VERCEL_ENV !== "production" &&
  process.env.NEXT_PUBLIC_DISABLE_REVIEW_FALLBACK !== "true";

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
  const data = await fetchFresh<{
    featuredProjects?: ProjectSummary[];
    serviceLinks?: ServiceProjectLinks | null;
  }>(HOME_DATA_QUERY);

  return resolveHomeData(
    Array.isArray(data?.featuredProjects) ? data.featuredProjects : [],
    data?.serviceLinks ?? null,
    { allowReviewFallback: ALLOW_REVIEW_SHOWCASE_FALLBACK }
  );
}

export async function getAllProjects(): Promise<ProjectSummary[]> {
  const [allData, homeData] = await Promise.all([
    fetchFresh<ProjectSummary[]>(ALL_PROJECTS_QUERY),
    fetchFresh<{ featuredProjects?: ProjectSummary[] }>(HOME_DATA_QUERY),
  ]);
  return resolveAllProjects(
    Array.isArray(allData) ? allData : [],
    Array.isArray(homeData?.featuredProjects) ? homeData.featuredProjects : [],
    { allowReviewFallback: ALLOW_REVIEW_SHOWCASE_FALLBACK }
  );
}

export async function getProjectBySlug(
  slug: string
): Promise<ProjectDetail | null> {
  if (!slug) return null;
  const cmsProject = await fetchFresh<ProjectDetail>(PROJECT_BY_SLUG_QUERY, {
    slug,
  });
  return resolveProjectBySlug(slug, cmsProject, {
    allowReviewFallback: ALLOW_REVIEW_SHOWCASE_FALLBACK,
  });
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
