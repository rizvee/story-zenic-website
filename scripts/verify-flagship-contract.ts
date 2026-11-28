import assert from "node:assert/strict";
import {
  hasTwoFormatCuts,
  resolveAllProjects,
  resolveHomeData,
  resolveProjectBySlug,
} from "../src/sanity/lib/resolve-flagship";
import type { ProjectDetail, ProjectSummary } from "../src/sanity/lib/types";

const legacyConcept: ProjectSummary = {
  _id: "studio-concept-long-form",
  title: "Narrative Pacing & Chapter Study",
  slug: "narrative-pacing-study",
  category: "long-form",
  editorialLabel: "Studio Concept",
  summary: "Legacy concept.",
  videoSource: { provider: "directUrl", url: "https://cdn.example/legacy.mp4", aspectRatio: "16:9", duration: "00:06" },
};

const clearedClientFlagship: ProjectSummary = {
  _id: "client-acme-1",
  title: "Acme Launch Film",
  slug: "acme-launch-film",
  category: "long-form",
  editorialLabel: null,
  summary: "Cleared client project.",
  videoSource: { provider: "directUrl", url: "https://cdn.example/acme.mp4", aspectRatio: "16:9", duration: "01:30" },
};

const sameSlugOverride: ProjectDetail = {
  _id: "cms-nocturne-override",
  title: "CMS Override Nocturne Cut",
  slug: "nocturne-optics",
  category: "long-form",
  editorialLabel: null,
  summary: "Replaced in Sanity CMS with a single cleared cut.",
  videoSource: { provider: "directUrl", url: "https://cdn.example/cms-nocturne.mp4", aspectRatio: "16:9", duration: "00:45" },
  alternateCut: null,
};

// 1. Fallback only (review preview, empty CMS)
{
  const home = resolveHomeData([], null, { allowReviewFallback: true });
  const detail = resolveProjectBySlug("nocturne-optics", null, { allowReviewFallback: true });
  assert.equal(home.flagshipProject?.slug, "nocturne-optics");
  assert.equal(home.featuredProjects.length, 1);
  assert.equal(hasTwoFormatCuts(detail), true);
  console.log("PASS 1: Fallback only");
}

// 2. Same-slug CMS override with different media & single cut
{
  const home = resolveHomeData([sameSlugOverride, legacyConcept], null, { allowReviewFallback: true });
  const all = resolveAllProjects([sameSlugOverride, legacyConcept], [sameSlugOverride], { allowReviewFallback: true });
  const detail = resolveProjectBySlug("nocturne-optics", sameSlugOverride, { allowReviewFallback: true });
  assert.equal(home.flagshipProject?.title, "CMS Override Nocturne Cut");
  assert.equal(home.flagshipProject?.videoSource?.url, "https://cdn.example/cms-nocturne.mp4");
  assert.equal(home.featuredProjects.filter((p) => p.slug === "nocturne-optics").length, 1);
  assert.equal(all.filter((p) => p.slug === "nocturne-optics").length, 1);
  assert.equal(detail?.title, "CMS Override Nocturne Cut");
  assert.equal(hasTwoFormatCuts(detail), false);
  console.log("PASS 2: Same-slug CMS override (no duplicates, no stale clips)");
}

// 3. Different selected CMS flagship (real cleared client project)
{
  const home = resolveHomeData([clearedClientFlagship, legacyConcept], null, { allowReviewFallback: true });
  const all = resolveAllProjects([clearedClientFlagship, legacyConcept], [clearedClientFlagship], { allowReviewFallback: true });
  assert.equal(home.flagshipProject?.slug, "acme-launch-film");
  assert.equal(home.featuredProjects.some((p) => p.slug === "nocturne-optics"), false);
  assert.equal(all.some((p) => p.slug === "nocturne-optics"), false);
  console.log("PASS 3: Different selected CMS flagship wins (Nocturne not prepended)");
}

// 4. Single-format project omits two-format UI
{
  const single: ProjectDetail = { ...legacyConcept, alternateCut: null };
  assert.equal(hasTwoFormatCuts(single), false);
  console.log("PASS 4: Single-format project omits two-format UI");
}

// 5. Empty data in production (allowReviewFallback: false)
{
  const home = resolveHomeData([], null, { allowReviewFallback: false });
  const all = resolveAllProjects([], [], { allowReviewFallback: false });
  const detail = resolveProjectBySlug("nocturne-optics", null, { allowReviewFallback: false });
  assert.equal(home.flagshipProject, null);
  assert.equal(home.featuredProjects.length, 0);
  assert.equal(all.length, 0);
  assert.equal(detail, null);
  console.log("PASS 5: Production empty state injects zero demo content");
}

console.log("ALL_5_CONTRACT_TESTS_PASSED=true");
