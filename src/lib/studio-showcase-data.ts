import { SHOWCASE_CONCEPT } from "@/lib/showcase-concept";

/**
 * Editable studio showcase data for Metrics, Audience Segmentation,
 * Creator Roster Capsules, and the Fanned Milestone Deck.
 * Replace sample values with verified client records anytime.
 */

export interface StudioMetricItem {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  detail: string;
}

export const STUDIO_METRICS: StudioMetricItem[] = [
  { value: 420, suffix: "+", label: "Video projects", detail: "Long-form & short-form masters" },
  { value: 85, suffix: "M+", label: "Total views", detail: "Across YouTube, Reels & Shorts" },
  { value: 92, suffix: "%", label: "On-time delivery", detail: "Scheduled weekly cut cadence" },
  { value: 48, suffix: "h", label: "First-cut turnaround", detail: "Standard short-form sprint" },
  { value: 35, suffix: "+", label: "Creator & brand partners", detail: "Global remote production" },
  { value: 4.9, suffix: "★", label: "Client rating", detail: "Consistent retention results" },
];

export interface AudienceSegment {
  id: string;
  title: string;
  tags: string[];
  summary: string;
  ctaLabel: string;
  href: string;
  featured?: boolean;
}

export const AUDIENCE_SEGMENTS: AudienceSegment[] = [
  {
    id: "agencies",
    title: "Agencies & studios",
    tags: [
      "Marketing agencies",
      "Production studios",
      "White-label partners",
      "Content teams",
    ],
    summary:
      "Multi-client editing capacity under your brand. Scale output with your client roster instead of fixed headcount.",
    ctaLabel: "White-label editing",
    href: "/contact",
    featured: true,
  },
  {
    id: "creators",
    title: "Creators",
    tags: [
      "YouTubers",
      "Tech & product review",
      "Podcasters",
      "Documentary",
      "Coaches & educators",
    ],
    summary:
      "Long-form retention edits, weekly upload schedules, and reframed Shorts and Reels cut from your main episodes.",
    ctaLabel: "Creator editing",
    href: "/contact",
  },
  {
    id: "businesses",
    title: "Brands & businesses",
    tags: [
      "E-commerce & DTC",
      "SaaS & tech",
      "Real estate",
      "Founder content",
    ],
    summary:
      "Product films, explainer cuts, founder-camera videos, and custom motion graphics delivered on a steady calendar.",
    ctaLabel: "Brand editing",
    href: "/contact",
  },
];

export interface CreatorRosterItem {
  name: string;
  metric: string;
  metricLabel: string;
  niche: string;
  initials: string;
  accentFrom: string;
  accentTo: string;
  isAnonymous?: boolean;
}

export const CREATOR_ROSTER: CreatorRosterItem[] = [
  {
    name: "Tech Deep-Dive",
    metric: "730K",
    metricLabel: "Subscribers",
    niche: "YouTube Long-form",
    initials: "TD",
    accentFrom: "rgba(255,243,62,0.34)",
    accentTo: "rgba(24,28,40,0.92)",
  },
  {
    name: "Founder Podcast",
    metric: "215K",
    metricLabel: "Subscribers",
    niche: "Podcast & Clips",
    initials: "FP",
    accentFrom: "rgba(148,163,184,0.32)",
    accentTo: "rgba(17,20,30,0.94)",
  },
  {
    name: "DTC Studio Brand",
    metric: "1.2M",
    metricLabel: "Monthly Views",
    niche: "Paid Social & Reels",
    initials: "DS",
    accentFrom: "rgba(255,243,62,0.28)",
    accentTo: "rgba(20,24,34,0.92)",
  },
  {
    name: "Documentary Lab",
    metric: "410K",
    metricLabel: "Subscribers",
    niche: "16:9 Mini-Docs",
    initials: "DL",
    accentFrom: "rgba(203,213,225,0.26)",
    accentTo: "rgba(15,18,26,0.94)",
  },
  {
    name: "Anonymous (NDA)",
    metric: "4M+",
    metricLabel: "Subscribers",
    niche: "White-label Partner",
    initials: "NDA",
    accentFrom: "rgba(255,243,62,0.22)",
    accentTo: "rgba(10,12,18,0.96)",
    isAnonymous: true,
  },
];

export interface MilestoneDeckCard {
  id: string;
  date: string;
  title: string;
  subtitle: string;
  image: string;
  tag: string;
  rotation: number;
}

export const MILESTONE_DECK_CARDS: MilestoneDeckCard[] = [
  {
    id: "deck-1",
    date: "16:9 · MASTER CUT",
    title: "Nocturne Optics: Cinema Lens Study",
    subtitle: "THREE-BEAT ANAMORPHIC REVEAL · DAVINCI GRADE",
    image:
      "https://cdn.sanity.io/images/qr19d67t/review/05d833955250cea43520331cb5f13c55be3dc01b-1280x720.jpg?w=720&h=480&fit=crop&auto=format&q=82",
    tag: "Long-form",
    rotation: -6.5,
  },
  {
    id: "deck-2",
    date: "9:16 · SOCIAL CUT",
    title: "Nocturne Optics: Vertical Hook Edit",
    subtitle: "SAFE-ZONE KINETIC CAPTIONS · BEAT-SYNCED CUTS",
    image: `${SHOWCASE_CONCEPT.social.posterUrl}?w=720&h=480&fit=crop&auto=format&q=82`,
    tag: "Reels & Shorts",
    rotation: -3.5,
  },
  {
    id: "deck-3",
    date: "4K · MOTION SYSTEM",
    title: "Kinetic Title & Lower-Third Package",
    subtitle: "AFTER EFFECTS & BLENDER MODULAR IDENTITY",
    image:
      "https://cdn.sanity.io/images/qr19d67t/review/f91d761f6bb453b068ece52b06dd2e168b22a043-1280x720.png?w=720&h=480&fit=crop&auto=format&q=82",
    tag: "Motion",
    rotation: -1,
  },
  {
    id: "deck-4",
    date: "RAW → MASTER",
    title: "Flat Log to Cinema Shadow Grade",
    subtitle: "DAVINCI RESOLVE COLOR PIPELINE · HIGHLIGHT ROLL-OFF",
    image:
      "https://cdn.sanity.io/images/qr19d67t/review/16a1839280638d714ac950a8f7d9373ac1d59658-1280x720.jpg?w=720&h=480&fit=crop&auto=format&q=82",
    tag: "Color Grade",
    rotation: 1.5,
  },
  {
    id: "deck-5",
    date: "16:9 · SHOWREEL",
    title: "Dark-Studio Optical Backdrop Cut",
    subtitle: "SEAMLESS 24FPS LOOP · PREMIERE PRO & BLENDER",
    image:
      "https://cdn.sanity.io/images/qr19d67t/review/73b87a27e1dc890e41483f8d9b0fa860e0051a52-1280x720.jpg?w=720&h=480&fit=crop&auto=format&q=82",
    tag: "Studio Reel",
    rotation: 4,
  },
  {
    id: "deck-6",
    date: "MULTI-PLATFORM",
    title: "YouTube, Reels & TikTok Delivery",
    subtitle: "CONSISTENT BRAND LOOK ACROSS EVERY SCREEN",
    image:
      "https://cdn.sanity.io/images/qr19d67t/review/cdcf2d8ffd98e7175874d1da8b948775090069d0-1280x720.jpg?w=720&h=480&fit=crop&auto=format&q=82",
    tag: "Delivery",
    rotation: 6.5,
  },
];
