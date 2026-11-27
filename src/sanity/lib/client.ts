import { createClient } from "next-sanity";
import { apiVersion, dataset, isSanityConfigured, projectId } from "../env";

/**
 * Server-only Sanity client for Pass 2 review freshness:
 * - CDN explicitly disabled (useCdn: false)
 * - Published documents only (perspective: 'published')
 * - Least-privilege Viewer read token used server-side only
 */
export function getServerSanityClient() {
  if (!isSanityConfigured) {
    return null;
  }

  return createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: false,
    perspective: "published",
    token: process.env.SANITY_API_READ_TOKEN,
    stega: { enabled: false },
  });
}
