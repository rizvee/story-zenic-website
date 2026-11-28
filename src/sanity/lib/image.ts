import createImageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { dataset, projectId } from "../env";

const builder = createImageUrlBuilder({ projectId: projectId || "placeholder", dataset });

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

export function buildResponsiveImageUrl(
  source: SanityImageSource | null | undefined,
  width: number,
  height?: number
): string | null {
  if (!source || !projectId) return null;
  let img = urlFor(source).width(width).auto("format").quality(82).fit("crop");
  if (height) {
    img = img.height(height);
  }
  return img.url();
}
