/**
 * Real YouTube showcase data + studio metrics for Story Zenic.
 * All YouTube channels, subscriber counts, avatars, and video IDs are real.
 */

export interface StudioMetricItem {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  detail: string;
}

export const STUDIO_METRICS: StudioMetricItem[] = [
  { value: 1.3, suffix: "M+", label: "Creator reach", detail: "Combined subscriber base" },
  { value: 420, suffix: "+", label: "Video projects", detail: "Long-form & short-form masters" },
  { value: 85, suffix: "M+", label: "Total views", detail: "Across YouTube, Reels & Shorts" },
  { value: 48, suffix: "h", label: "First-cut turnaround", detail: "Standard short-form sprint" },
  { value: 92, suffix: "%", label: "On-time delivery", detail: "Scheduled weekly cut cadence" },
  { value: 4.9, suffix: "★", label: "Client rating", detail: "Consistent retention results" },
];

export interface RealYoutubeProject {
  id: string;
  videoId: string;
  title: string;
  channelName: string;
  channelHandle: string;
  channelUrl: string;
  channelAvatar: string;
  subscribers: string;
  category: "long-form" | "short-form" | "ai-motion";
  categoryLabel: string;
  formatBadge: string;
  summary: string;
  thumbnail: string;
}

export const REAL_YOUTUBE_PROJECTS: RealYoutubeProject[] = [
  {
    id: "yt-steak-butter",
    videoId: "LqAcQyoyAYE",
    title: "After 7 Years Carnivore, I ONLY Eat These 4 Meals",
    channelName: "Steak and Butter Gal",
    channelHandle: "@steakandbuttergal",
    channelUrl: "https://www.youtube.com/@steakandbuttergal",
    channelAvatar:
      "https://yt3.googleusercontent.com/0SCBXIAVIZw1mWbsI0dO8Wv3RghqsZa_b4otuijs9nF7u-nrIalKHJpx7By1F_pnDSbpjlaBHg=s900-c-k-c0x00ffffff-no-rj",
    subscribers: "796K",
    category: "long-form",
    categoryLabel: "Long-form YouTube",
    formatBadge: "16:9 · Retention Edit",
    summary:
      "Tight story pacing, clean visual callouts, and steady narrative flow engineered for high average view duration.",
    thumbnail: "https://i.ytimg.com/vi/LqAcQyoyAYE/hqdefault.jpg",
  },
  {
    id: "yt-joseph-claude",
    videoId: "TxiP5B4TzTU",
    title: "I Trained Claude on the Most Addictive Editing Style!",
    channelName: "Joseph | Video Editing",
    channelHandle: "@josephvideoediting",
    channelUrl: "https://www.youtube.com/@josephvideoediting",
    channelAvatar:
      "https://yt3.googleusercontent.com/4iXPowIOdnv8EdvGHptR_dHzVD5idf5oPXSJL7sfYX8iaJXI7fwNkc4dtx6eZ3iWqda5ju6y7w=s900-c-k-c0x00ffffff-no-rj",
    subscribers: "210K",
    category: "ai-motion",
    categoryLabel: "AI + Motion Editing",
    formatBadge: "16:9 · Claude Workflow",
    summary:
      "Human editorial taste paired with Claude-assisted scripting, rapid beat cuts, and high-retention motion graphics.",
    thumbnail: "https://i.ytimg.com/vi/TxiP5B4TzTU/hqdefault.jpg",
  },
  {
    id: "yt-kimberly-finance",
    videoId: "MfrERIbnBOg",
    title: "How to Make Money on Pinterest With AI (Full Setup)",
    channelName: "Kimberly Mitchell",
    channelHandle: "@FinanciallyPowerful",
    channelUrl: "https://www.youtube.com/@FinanciallyPowerful",
    channelAvatar:
      "https://yt3.googleusercontent.com/UPNb7bI2mg2Zrk7elfyaq0nUGTHujQ7HiwF2gaxG1U0TUnKe8xuS5jmrukxu50gGtq49_m_QEg=s900-c-k-c0x00ffffff-no-rj",
    subscribers: "203K",
    category: "long-form",
    categoryLabel: "Creator Education",
    formatBadge: "16:9 · Screen & Motion",
    summary:
      "Step-by-step creator tutorial elevated with clean screen zooms, chapter pacing, and branded motion graphics.",
    thumbnail: "https://i.ytimg.com/vi/MfrERIbnBOg/hqdefault.jpg",
  },
  {
    id: "yt-sanji-shorts",
    videoId: "45_d2EMLq7c",
    title: "How I Turned 4 Hours of Stream Into 3 Shorts in 31 Minutes",
    channelName: "Sanji Nai-Chien",
    channelHandle: "@Sanji_Chien",
    channelUrl: "https://www.youtube.com/@Sanji_Chien",
    channelAvatar:
      "https://yt3.googleusercontent.com/F0b-_TFKoTqvkHzPaHfp_Glr96yC25fmzlWSpCIK_4GGFSOTOrRWsZYF2wHhw5hkCS1Vlrp1wA=s900-c-k-c0x00ffffff-no-rj",
    subscribers: "107K",
    category: "short-form",
    categoryLabel: "Short-form Clips",
    formatBadge: "9:16 · Viral Clips",
    summary:
      "High-tempo vertical short-form editing with frame-one hooks, dynamic captions, and mobile safe-zone framing.",
    thumbnail: "https://i.ytimg.com/vi/45_d2EMLq7c/hqdefault.jpg",
  },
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
      "SaaS & VSLs",
      "E-commerce & DTC",
      "Real estate",
      "Founder content",
    ],
    summary:
      "SaaS promo films, VSLs, founder-camera videos, and custom motion graphics delivered on a steady calendar.",
    ctaLabel: "Brand editing",
    href: "/contact",
  },
];

export interface CreatorRosterItem {
  name: string;
  handle: string;
  url?: string;
  avatar?: string;
  metric: string;
  metricLabel: string;
  niche: string;
  isAnonymous?: boolean;
}

export const CREATOR_ROSTER: CreatorRosterItem[] = [
  {
    name: "Steak and Butter Gal",
    handle: "@steakandbuttergal",
    url: "https://www.youtube.com/@steakandbuttergal",
    avatar:
      "https://yt3.googleusercontent.com/0SCBXIAVIZw1mWbsI0dO8Wv3RghqsZa_b4otuijs9nF7u-nrIalKHJpx7By1F_pnDSbpjlaBHg=s900-c-k-c0x00ffffff-no-rj",
    metric: "796K",
    metricLabel: "Subscribers",
    niche: "YouTube Long-form",
  },
  {
    name: "Joseph | Video Editing",
    handle: "@josephvideoediting",
    url: "https://www.youtube.com/@josephvideoediting",
    avatar:
      "https://yt3.googleusercontent.com/4iXPowIOdnv8EdvGHptR_dHzVD5idf5oPXSJL7sfYX8iaJXI7fwNkc4dtx6eZ3iWqda5ju6y7w=s900-c-k-c0x00ffffff-no-rj",
    metric: "210K",
    metricLabel: "Subscribers",
    niche: "AI & Motion Editing",
  },
  {
    name: "Kimberly Mitchell",
    handle: "@FinanciallyPowerful",
    url: "https://www.youtube.com/@FinanciallyPowerful",
    avatar:
      "https://yt3.googleusercontent.com/UPNb7bI2mg2Zrk7elfyaq0nUGTHujQ7HiwF2gaxG1U0TUnKe8xuS5jmrukxu50gGtq49_m_QEg=s900-c-k-c0x00ffffff-no-rj",
    metric: "203K",
    metricLabel: "Subscribers",
    niche: "Finance & AI Creator",
  },
  {
    name: "Sanji Nai-Chien",
    handle: "@Sanji_Chien",
    url: "https://www.youtube.com/@Sanji_Chien",
    avatar:
      "https://yt3.googleusercontent.com/F0b-_TFKoTqvkHzPaHfp_Glr96yC25fmzlWSpCIK_4GGFSOTOrRWsZYF2wHhw5hkCS1Vlrp1wA=s900-c-k-c0x00ffffff-no-rj",
    metric: "107K",
    metricLabel: "Subscribers",
    niche: "Viral Short-form Clips",
  },
  {
    name: "Anonymous (NDA)",
    handle: "Stealth Partner",
    metric: "4M+",
    metricLabel: "Subscribers",
    niche: "White-label Channel",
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
    date: "796K CHANNEL · LONG-FORM",
    title: "Steak and Butter Gal: 7 Years Carnivore",
    subtitle: "RETENTION PACING · STORY STRUCTURE · CLEAN GRADE",
    image: "https://i.ytimg.com/vi/LqAcQyoyAYE/hqdefault.jpg",
    tag: "Long-form",
    rotation: -6.5,
  },
  {
    id: "deck-2",
    date: "210K CHANNEL · CLAUDE + EDIT",
    title: "Joseph: Addictive Claude Editing Style",
    subtitle: "AI-ASSISTED WORKFLOW · HIGH-RETENTION MOTION",
    image: "https://i.ytimg.com/vi/TxiP5B4TzTU/hqdefault.jpg",
    tag: "AI + Motion",
    rotation: -3.5,
  },
  {
    id: "deck-3",
    date: "STORY ZENIC · BRAND FILM",
    title: "We Don't Just Edit Videos. We Shape Stories.",
    subtitle: "SAAS PROMOS · VSLS · LONG-FORM & SHORT-FORM",
    image: "/video/storyzenic-reel-poster.jpg",
    tag: "Brand Reel",
    rotation: -1,
  },
  {
    id: "deck-4",
    date: "203K CHANNEL · CREATOR EDU",
    title: "Kimberly Mitchell: AI Business Breakdown",
    subtitle: "SCREEN MOTION · CHAPTER FLOW · YOUTUBE MASTER",
    image: "https://i.ytimg.com/vi/MfrERIbnBOg/hqdefault.jpg",
    tag: "Education",
    rotation: 1.5,
  },
  {
    id: "deck-5",
    date: "107K CHANNEL · SHORT-FORM",
    title: "Sanji Nai-Chien: 4 Hours to 3 Viral Shorts",
    subtitle: "FRAME-ONE HOOKS · SAFE-ZONE CAPTIONS · 9:16",
    image: "https://i.ytimg.com/vi/45_d2EMLq7c/hqdefault.jpg",
    tag: "Shorts",
    rotation: 4,
  },
  {
    id: "deck-6",
    date: "210K CHANNEL · PODCAST CLIPS",
    title: "Viral Podcast Clips with Claude Workflow",
    subtitle: "HUMAN TASTE · AI SPEED · MULTI-PLATFORM DELIVERY",
    image: "https://i.ytimg.com/vi/F4oV-UTLSWs/hqdefault.jpg",
    tag: "Podcast",
    rotation: 6.5,
  },
];
