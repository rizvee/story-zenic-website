import type { Metadata } from "next";
import { BRAND_NAME, BRAND_OG_IMAGE_URL, BRAND_TAGLINE } from "@/lib/brand";

/**
 * Crawling and canonical indexing are release decisions.
 * Review previews and staging aliases remain strictly noindex until
 * NEXT_PUBLIC_SITE_URL and NEXT_PUBLIC_ALLOW_INDEXING="true" are
 * explicitly authorized on the approved Production deployment.
 */
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "";
const vercelHost = process.env.VERCEL_URL?.trim() || "";

export const IS_INDEXABLE_PRODUCTION =
  process.env.VERCEL_ENV === "production" &&
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" &&
  /^https?:\/\//i.test(configuredSiteUrl);

export const PRODUCTION_SITE_URL = /^https?:\/\//i.test(configuredSiteUrl)
  ? configuredSiteUrl.replace(/\/+$/, "")
  : null;

export const METADATA_BASE: URL | undefined = (() => {
  if (PRODUCTION_SITE_URL) return new URL(PRODUCTION_SITE_URL);
  if (vercelHost) return new URL(`https://${vercelHost}`);
  return undefined;
})();

export function buildRouteMetadata(options: {
  title: string;
  description: string;
  path: string;
  imageUrl?: string | null;
  imageAlt?: string;
}): Metadata {
  const normalizedPath = options.path.startsWith("/") ? options.path : `/${options.path}`;
  const fullTitle =
    normalizedPath === "/" ? options.title : `${options.title} | ${BRAND_NAME}`;
  const ogImage = options.imageUrl || BRAND_OG_IMAGE_URL;
  const ogAlt = options.imageAlt || `${BRAND_NAME} | ${BRAND_TAGLINE}`;

  return {
    title: normalizedPath === "/" ? { absolute: options.title } : options.title,
    description: options.description,
    alternates:
      IS_INDEXABLE_PRODUCTION && PRODUCTION_SITE_URL
        ? { canonical: `${PRODUCTION_SITE_URL}${normalizedPath}` }
        : undefined,
    openGraph: {
      type: "website",
      siteName: BRAND_NAME,
      title: fullTitle,
      description: options.description,
      url:
        IS_INDEXABLE_PRODUCTION && PRODUCTION_SITE_URL
          ? `${PRODUCTION_SITE_URL}${normalizedPath}`
          : undefined,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: options.description,
      images: [ogImage],
    },
  };
}
