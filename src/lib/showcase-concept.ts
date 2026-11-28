export interface ShowcaseCutVariant {
  id: "editorial" | "social";
  label: string;
  shortLabel: string;
  aspectRatio: "16:9" | "9:16";
  duration: string;
  resolution: string;
  posterUrl: string;
  posterAlt: string;
  videoUrl: string;
  editingDecision: string;
  formatNotes: string;
}

/**
 * Branch-local flagship Studio Concept for the homepage comparison routes.
 * Assets are self-produced original renders hosted on Sanity CDN without
 * modifying any documents or ordering in the shared Sanity review dataset.
 */
export const SHOWCASE_CONCEPT = {
  title: "Nocturne Optics — Cinema Lens Study",
  classification: "Studio Concept",
  editorial: {
    id: "editorial" as const,
    label: "Editorial",
    shortLabel: "16:9 · 00:12",
    aspectRatio: "16:9" as const,
    duration: "00:12",
    resolution: "1280×720",
    posterUrl:
      "https://cdn.sanity.io/images/qr19d67t/review/73b87a27e1dc890e41483f8d9b0fa860e0051a52-1280x720.jpg",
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
    posterUrl:
      "https://cdn.sanity.io/images/qr19d67t/review/47d2d077cce3b4e6ef2a0dae2828080eafa1374c-720x1280.jpg",
    posterAlt:
      "Nocturne Optics 9:16 Social Cut — tight vertical crop of knurled cinema lens focus rings with safe-zone kinetic caption",
    videoUrl:
      "https://cdn.sanity.io/files/qr19d67t/review/810a025251ade19a69efab09d9adf741ff086a7a.mp4",
    editingDecision:
      "Flipped shot order from the same footage: leads with the hero reveal in frame 1, then cuts on 1.1s rhythmic beats with safe-zone captions.",
    formatNotes: "Vertical 9:16 · 6 rapid beat cuts · mobile safe-zone titles",
  },
} satisfies {
  title: string;
  classification: string;
  editorial: ShowcaseCutVariant;
  social: ShowcaseCutVariant;
};
