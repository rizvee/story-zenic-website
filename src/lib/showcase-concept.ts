import type { ProjectDetail, ProjectSummary } from "@/sanity/lib/types";

export interface ShowcaseCutVariant {
  id: "editorial" | "social";
  label: string;
  shortLabel: string;
  aspectRatio: "16:9" | "9:16";
  duration: string;
  resolution: string;
  posterUrl: string;
  posterUrlDirect: string;
  posterAlt: string;
  videoUrl: string;
  editingDecision: string;
  formatNotes: string;
}

const EDITORIAL_POSTER_BASE =
  "https://cdn.sanity.io/images/qr19d67t/review/73b87a27e1dc890e41483f8d9b0fa860e0051a52-1280x720.jpg";
const SOCIAL_POSTER_BASE =
  "https://cdn.sanity.io/images/qr19d67t/review/47d2d077cce3b4e6ef2a0dae2828080eafa1374c-720x1280.jpg";

/**
 * Branch-local flagship Studio Concept for the release candidate.
 * Assets are self-produced original renders hosted on Sanity CDN without
 * modifying any documents or ordering in the shared Sanity review dataset.
 * Once a cleared client flagship is authored in Sanity, Sanity records take precedence.
 */
export const SHOWCASE_CONCEPT = {
  slug: "nocturne-optics",
  title: "Nocturne Optics — Cinema Lens Study",
  classification: "Studio Concept",
  editorial: {
    id: "editorial" as const,
    label: "Editorial",
    shortLabel: "16:9 · 00:12",
    aspectRatio: "16:9" as const,
    duration: "00:12",
    resolution: "1280×720",
    posterUrl: EDITORIAL_POSTER_BASE,
    posterUrlDirect: `${EDITORIAL_POSTER_BASE}?w=960&h=540&fit=crop&auto=format&q=80`,
    posterAlt:
      "Nocturne Optics Studio Concept — matte-graphite anamorphic cinema lens on a dark basalt plinth with warm-yellow rim catchlight",
    videoUrl:
      "https://cdn.sanity.io/files/qr19d67t/review/54f3b454333567cd5df43fa812b6556f19e59b9c.mp4",
    editingDecision:
      "Shot-order reveal: opens in shadow silhouette, builds tension on macro focus gears, then holds the full studio reveal.",
    formatNotes: "Widescreen 16:9 · 3 deliberate cuts · slow push-in pacing",
  },
  social: {
    id: "social" as const,
    label: "Social",
    shortLabel: "9:16 · 00:08",
    aspectRatio: "9:16" as const,
    duration: "00:08",
    resolution: "720×1280",
    posterUrl: SOCIAL_POSTER_BASE,
    posterUrlDirect: `${SOCIAL_POSTER_BASE}?w=480&h=854&fit=crop&auto=format&q=80`,
    posterAlt:
      "Nocturne Optics 9:16 Social Cut — tight vertical crop of knurled cinema lens focus rings with safe-zone kinetic caption",
    videoUrl:
      "https://cdn.sanity.io/files/qr19d67t/review/810a025251ade19a69efab09d9adf741ff086a7a.mp4",
    editingDecision:
      "Flipped shot order from the same footage: leads with the hero reveal in frame 1, then cuts on 1.1s rhythmic beats with safe-zone captions.",
    formatNotes: "Vertical 9:16 · 6 rapid beat cuts · mobile safe-zone titles",
  },
} satisfies {
  slug: string;
  title: string;
  classification: string;
  editorial: ShowcaseCutVariant;
  social: ShowcaseCutVariant;
};

const NOCTURNE_COVER_ASSET = {
  _type: "image" as const,
  asset: {
    _id: "image-73b87a27e1dc890e41483f8d9b0fa860e0051a52-1280x720-jpg",
    url: EDITORIAL_POSTER_BASE,
    metadata: {
      dimensions: { width: 1280, height: 720, aspectRatio: 16 / 9 },
    },
  },
  alt: SHOWCASE_CONCEPT.editorial.posterAlt,
  caption:
    "Original Studio Concept produced by Story Zenic from 3 generated dark-studio cinema stills, cut into both 16:9 Editorial (12s) and 9:16 Social (8s) deliverables.",
};

const NOCTURNE_SOCIAL_POSTER_ASSET = {
  _type: "image" as const,
  asset: {
    _id: "image-47d2d077cce3b4e6ef2a0dae2828080eafa1374c-720x1280-jpg",
    url: SOCIAL_POSTER_BASE,
    metadata: {
      dimensions: { width: 720, height: 1280, aspectRatio: 9 / 16 },
    },
  },
  alt: SHOWCASE_CONCEPT.social.posterAlt,
};

export const NOCTURNE_OPTICS_SUMMARY: ProjectSummary = {
  _id: "branch-local-nocturne-optics",
  title: SHOWCASE_CONCEPT.title,
  slug: SHOWCASE_CONCEPT.slug,
  category: "long-form",
  editorialLabel: SHOWCASE_CONCEPT.classification,
  summary:
    "One original dark-studio cinema lens sequence cut two ways — a deliberate 16:9 shot-order reveal and a flipped 9:16 high-tempo social cut.",
  coverImage: NOCTURNE_COVER_ASSET,
  cardImage: NOCTURNE_COVER_ASSET,
  videoDuration: SHOWCASE_CONCEPT.editorial.duration,
  videoSource: {
    provider: "directUrl",
    url: SHOWCASE_CONCEPT.editorial.videoUrl,
    aspectRatio: "16:9",
    duration: SHOWCASE_CONCEPT.editorial.duration,
  },
  primaryCutNotes: SHOWCASE_CONCEPT.editorial.formatNotes,
  publishedAt: "2026-11-28T10:30:00Z",
};

export const NOCTURNE_OPTICS_DETAIL: ProjectDetail = {
  ...NOCTURNE_OPTICS_SUMMARY,
  videoSource: {
    provider: "directUrl",
    url: SHOWCASE_CONCEPT.editorial.videoUrl,
    aspectRatio: "16:9",
    duration: SHOWCASE_CONCEPT.editorial.duration,
  },
  alternateCut: {
    provider: "directUrl",
    url: SHOWCASE_CONCEPT.social.videoUrl,
    aspectRatio: "9:16",
    duration: SHOWCASE_CONCEPT.social.duration,
  },
  alternateCutPoster: NOCTURNE_SOCIAL_POSTER_ASSET,
  primaryCutLabel: SHOWCASE_CONCEPT.editorial.label,
  primaryCutNotes: SHOWCASE_CONCEPT.editorial.formatNotes,
  primaryCutDecision: SHOWCASE_CONCEPT.editorial.editingDecision,
  alternateCutLabel: SHOWCASE_CONCEPT.social.label,
  alternateCutNotes: SHOWCASE_CONCEPT.social.formatNotes,
  alternateCutDecision: SHOWCASE_CONCEPT.social.editingDecision,
  brief: [
    {
      _type: "block",
      _key: "nocturne-brief-1",
      style: "normal",
      markDefs: [],
      children: [
        {
          _type: "span",
          _key: "nocturne-brief-1a",
          marks: [],
          text: "Demonstrate how editorial judgment transforms the exact same source material across widescreen and vertical platforms. Starting from three original dark-studio cinema lens stills, Story Zenic cut two structurally distinct edits without adding filler footage or relying on loud gimmicks.",
        },
      ],
    },
  ],
  workPerformed: [
    {
      _type: "block",
      _key: "nocturne-work-1",
      style: "normal",
      markDefs: [],
      children: [
        {
          _type: "span",
          _key: "nocturne-work-1a",
          marks: [],
          text: "Cut the 16:9 Editorial version (00:12) as a deliberate three-beat reveal — silhouette, macro focus gears, then full plinth hero — paired with slow push-in pacing and restrained chapter lower-thirds.",
        },
      ],
    },
    {
      _type: "block",
      _key: "nocturne-work-2",
      style: "normal",
      markDefs: [],
      children: [
        {
          _type: "span",
          _key: "nocturne-work-2a",
          marks: [],
          text: "Re-cut the 9:16 Social version (00:08) by inverting the shot order to hook with the hero reveal in frame 1, tightening cuts to 1.1-second beats, re-centering vertical crops on the optics, and placing kinetic captions strictly inside mobile safe zones.",
        },
      ],
    },
  ],
  deliverables: [
    "16:9 Editorial Master (1280×720, 00:12, silent H.264)",
    "9:16 Social Cut (720×1280, 00:08, silent H.264)",
    "Distinct 16:9 & 9:16 phone-legible poster frames",
    "Origin: Self-produced Studio Concept (generated stills + original edits)",
  ],
  clientName: null,
  results: null,
};
