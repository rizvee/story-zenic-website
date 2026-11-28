import type { PortableTextBlock } from "@portabletext/react";

export type ProjectCategory =
  | "long-form"
  | "short-form"
  | "motion-graphics"
  | "thumbnails";

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  "long-form": "Long-form editing",
  "short-form": "Short-form edits",
  "motion-graphics": "Motion graphics",
  thumbnails: "Thumbnails",
};

export interface SanityImageAsset {
  _type?: "image";
  asset?: {
    _ref?: string;
    _id?: string;
    url?: string;
    metadata?: {
      lqip?: string;
      dimensions?: {
        width: number;
        height: number;
        aspectRatio: number;
      };
    };
  };
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
  crop?: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
  alt?: string;
  caption?: string;
}

export interface VideoSource {
  provider?: "youtube" | "vimeo" | "directUrl";
  url?: string;
  aspectRatio?: "16:9" | "9:16" | "1:1";
  duration?: string;
}

export interface ProjectResult {
  metric: string;
  label: string;
}

export interface ProjectSummary {
  _id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  editorialLabel?: string | null;
  summary: string;
  coverImage?: SanityImageAsset | null;
  cardImage?: SanityImageAsset | null;
  heroStill?: SanityImageAsset | null;
  videoDuration?: string | null;
  videoSource?: VideoSource | null;
  primaryCutNotes?: string | null;
  publishedAt?: string | null;
}

export interface ProjectDetail extends ProjectSummary {
  videoSource?: VideoSource | null;
  alternateCut?: VideoSource | null;
  alternateCutPoster?: SanityImageAsset | null;
  primaryCutLabel?: string | null;
  primaryCutNotes?: string | null;
  primaryCutDecision?: string | null;
  alternateCutLabel?: string | null;
  alternateCutNotes?: string | null;
  alternateCutDecision?: string | null;
  brief?: PortableTextBlock[] | null;
  workPerformed?: PortableTextBlock[] | null;
  deliverables?: string[] | null;
  clientName?: string | null;
  results?: ProjectResult[] | null;
}

export interface ServiceLinkedProject {
  title: string;
  slug: string;
  category: ProjectCategory;
}

export interface ServiceProjectLinks {
  longFormProject?: ServiceLinkedProject | null;
  shortFormProject?: ServiceLinkedProject | null;
  motionThumbnailsProject?: ServiceLinkedProject | null;
}

export interface HomePageData {
  flagshipProject: ProjectSummary | null;
  featuredProjects: ProjectSummary[];
  serviceLinks: ServiceProjectLinks | null;
}
