/**
 * Owned, self-produced 6-second seamless Nocturne Optics background loop
 * (desktop 1280x720 @ 458 KB, mobile 640x720 @ 265 KB, silent, +faststart)
 * hosted on Sanity CDN asset storage without modifying any Sanity documents.
 */
export const HERO_BACKDROP = {
  desktopLoopUrl:
    "https://cdn.sanity.io/files/qr19d67t/review/2245f40940efdac0e78718304784566c6a19db4d.mp4",
  desktopLoopBytes: 458198,
  desktopPosterBase:
    "https://cdn.sanity.io/images/qr19d67t/review/cdcf2d8ffd98e7175874d1da8b948775090069d0-1280x720.jpg",
  mobileLoopUrl:
    "https://cdn.sanity.io/files/qr19d67t/review/177e203a6f7aeea5be2d574bf3d2cb34006355c6.mp4",
  mobileLoopBytes: 265232,
  mobilePosterBase:
    "https://cdn.sanity.io/images/qr19d67t/review/0b2c9ac934807c3411f1d8034c1dfcc25c7e53c6-640x720.jpg",
  posterAlt:
    "Dark-studio anamorphic cinema lens in matte graphite catching a subtle warm-yellow rim highlight",
} as const;

export function buildBackdropPosterUrl(base: string, width: number, height: number): string {
  return `${base}?w=${width}&h=${height}&fit=crop&auto=format&q=78`;
}

/**
 * Exactly seven workflow tools positioned at the six annotated step faces.
 * Official vendor SVG marks were not supplied in the workspace, so clean
 * monochrome architectural typographic labels are used per brand usage discipline
 * and explicitly described as workflow tools (never client marks or partners).
 */
export const WORKFLOW_STEP_TOOLS = {
  leftOuter: [{ name: "Claude", short: "Claude" }],
  leftMiddle: [
    { name: "ChatGPT", short: "ChatGPT" },
    { name: "Gemini", short: "Gemini" },
  ],
  leftInner: [{ name: "Grok", short: "Grok" }],
  rightOuter: [{ name: "Adobe Premiere Pro", short: "Premiere Pro", badge: "Pr" }],
  rightMiddle: [{ name: "Adobe After Effects", short: "After Effects", badge: "Ae" }],
  rightInner: [{ name: "Blender", short: "Blender" }],
} as const;
