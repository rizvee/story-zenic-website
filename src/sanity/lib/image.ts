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
  height?: number,
  quality = 80
): string | null {
  if (!source) return null;

  // Support branch-local or pre-resolved Sanity CDN asset URLs even without projectId
  const directUrl =
    typeof source === "object" &&
    "asset" in source &&
    source.asset &&
    typeof source.asset === "object" &&
    "url" in source.asset &&
    typeof source.asset.url === "string"
      ? source.asset.url
      : null;

  if (directUrl && directUrl.startsWith("https://cdn.sanity.io/images/")) {
    const params = new URLSearchParams({
      w: String(width),
      auto: "format",
      q: String(quality),
      fit: "crop",
    });
    if (height) params.set("h", String(height));
    return `${directUrl.split("?")[0]}?${params.toString()}`;
  }

  if (!projectId) return null;
  let img = urlFor(source).width(width).auto("format").quality(quality).fit("crop");
  if (height) {
    img = img.height(height);
  }
  return img.url();
}

export function buildSanityResponsivePoster(
  source: SanityImageSource | null | undefined,
  widths: number[],
  aspectRatio: number = 16 / 9,
  quality = 78
): { src: string; srcSet: string } | null {
  if (!source || widths.length === 0) return null;
  const entries: string[] = [];
  let defaultSrc: string | null = null;

  for (const w of widths) {
    const h = Math.round(w / aspectRatio);
    const url = buildResponsiveImageUrl(source, w, h, quality);
    if (url) {
      entries.push(`${url} ${w}w`);
      if (!defaultSrc || w === 780 || w === 640) {
        defaultSrc = url;
      }
    }
  }

  if (!defaultSrc || entries.length === 0) return null;
  return {
    src: defaultSrc,
    srcSet: entries.join(", "),
  };
}
