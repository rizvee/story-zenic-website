import {
  NOCTURNE_OPTICS_DETAIL,
  NOCTURNE_OPTICS_SUMMARY,
  SHOWCASE_CONCEPT,
} from "@/lib/showcase-concept";
import type {
  HomePageData,
  ProjectDetail,
  ProjectSummary,
  ServiceProjectLinks,
} from "./types";

export interface ResolveShowcaseOptions {
  /**
   * Explicitly enabled ONLY for non-production review previews while the shared
   * Sanity review dataset must remain unmutated. Must be false in production.
   */
  allowReviewFallback: boolean;
}

function isStudioConcept(project: ProjectSummary | null | undefined): boolean {
  return Boolean(project?.editorialLabel && /studio concept/i.test(project.editorialLabel));
}

/**
 * Pure, deterministic resolver for flagship & portfolio data.
 *
 * Rules:
 * 1. If allowReviewFallback is false (production or disabled): never inject demo
 *    Nocturne content. The flagship is cmsFeatured[0] ?? null.
 * 2. If CMS already contains a project with slug === "nocturne-optics": CMS wins
 *    everywhere (Hero, Featured, Portfolio, Detail) with zero duplicates or stale clips.
 * 3. If CMS features a real cleared client project first (!Studio Concept): CMS wins
 *    as flagship and Nocturne is NOT prepended ahead of it.
 * 4. Otherwise (review preview with only legacy Studio Concepts or empty CMS):
 *    Nocturne Optics is prepended as the single authoritative flagship across all views.
 */
export function resolveHomeData(
  cmsFeatured: ProjectSummary[],
  serviceLinks: ServiceProjectLinks | null,
  options: ResolveShowcaseOptions
): HomePageData {
  const cleanFeatured = cmsFeatured.filter(Boolean);

  if (!options.allowReviewFallback) {
    return {
      flagshipProject: cleanFeatured[0] ?? null,
      featuredProjects: cleanFeatured,
      serviceLinks,
    };
  }

  const hasSameSlugInCms = cleanFeatured.some(
    (p) => p.slug === SHOWCASE_CONCEPT.slug
  );
  if (hasSameSlugInCms) {
    const flagship =
      cleanFeatured.find((p) => p.slug === SHOWCASE_CONCEPT.slug) ??
      cleanFeatured[0] ??
      null;
    const ordered = flagship
      ? [flagship, ...cleanFeatured.filter((p) => p.slug !== flagship.slug)]
      : cleanFeatured;
    return {
      flagshipProject: flagship,
      featuredProjects: ordered,
      serviceLinks,
    };
  }

  // If CMS already leads with a cleared non-Studio-Concept flagship, respect CMS
  const firstCms = cleanFeatured[0] ?? null;
  if (firstCms && !isStudioConcept(firstCms)) {
    return {
      flagshipProject: firstCms,
      featuredProjects: cleanFeatured,
      serviceLinks,
    };
  }

  // Review preview fallback: Nocturne Optics is the single authoritative flagship
  const merged = [NOCTURNE_OPTICS_SUMMARY, ...cleanFeatured];
  return {
    flagshipProject: NOCTURNE_OPTICS_SUMMARY,
    featuredProjects: merged,
    serviceLinks,
  };
}

export function resolveAllProjects(
  cmsProjects: ProjectSummary[],
  cmsFeatured: ProjectSummary[],
  options: ResolveShowcaseOptions
): ProjectSummary[] {
  const cleanAll = cmsProjects.filter(Boolean);
  if (!options.allowReviewFallback) {
    return cleanAll;
  }

  const hasSameSlugInCms = cleanAll.some((p) => p.slug === SHOWCASE_CONCEPT.slug);
  if (hasSameSlugInCms) {
    return cleanAll;
  }

  const firstFeatured = cmsFeatured.filter(Boolean)[0] ?? null;
  if (firstFeatured && !isStudioConcept(firstFeatured)) {
    return cleanAll;
  }

  return [NOCTURNE_OPTICS_SUMMARY, ...cleanAll];
}

export function resolveProjectBySlug(
  slug: string,
  cmsProject: ProjectDetail | null,
  options: ResolveShowcaseOptions
): ProjectDetail | null {
  if (cmsProject) return cmsProject;
  if (options.allowReviewFallback && slug === SHOWCASE_CONCEPT.slug) {
    return NOCTURNE_OPTICS_DETAIL;
  }
  return null;
}

export function hasTwoFormatCuts(project: ProjectDetail | null | undefined): boolean {
  return Boolean(project?.videoSource?.url && project?.alternateCut?.url);
}
