import {
  ArrowRight,
  ArrowUpRight,
  Film,
  Layers,
  MessageSquare,
  Play,
  Smartphone,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AudienceNicheCards } from "@/components/AudienceNicheCards";
import { BeforeAfterScrubber } from "@/components/BeforeAfterScrubber";
import { CreatorRosterStrip } from "@/components/CreatorRosterStrip";
import { HomeFormatShowcase } from "@/components/HomeFormatShowcase";
import { HomeObjectionFaq } from "@/components/HomeObjectionFaq";
import { HomeTestimonials } from "@/components/HomeTestimonials";
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
  StudioToolMarquee,
} from "@/components/MotionReveal";
import { ProudMomentsDeck } from "@/components/ProudMomentsDeck";
import { StudioMetricsBand } from "@/components/StudioMetricsBand";
import { VisualProcessFlow } from "@/components/VisualProcessFlow";
import { BRAND_FACEBOOK_URL } from "@/lib/brand";
import { SHOWCASE_CONCEPT } from "@/lib/showcase-concept";
import { buildResponsiveImageUrl } from "@/sanity/lib/image";
import {
  CATEGORY_LABELS,
  type ProjectSummary,
  type ServiceProjectLinks,
} from "@/sanity/lib/types";

interface StudioHomeShowcaseProps {
  flagshipProject: ProjectSummary | null;
  featuredProjects: ProjectSummary[];
  serviceLinks: ServiceProjectLinks | null;
}

const CRAFT_TOOLS = [
  { name: "Premiere Pro", file: "premiere", role: "Timeline pacing & audio mix" },
  { name: "After Effects", file: "aftereffects", role: "Motion titles & compositing" },
  { name: "DaVinci Resolve", file: "davinci", role: "Color grading & finishing" },
  { name: "Final Cut Pro", file: "finalcut", role: "Fast turnaround editorial cuts" },
  { name: "Blender", file: "blender", role: "3D motion accents & lighting" },
];

const AI_TOOLS = [
  { name: "Claude", file: "claude", role: "Script structure & opening hooks" },
  { name: "ChatGPT", file: "chatgpt", role: "Concept iteration & copy checks" },
  { name: "Gemini", file: "gemini", role: "Research & visual storyboard prep" },
  { name: "Grok", file: "grok", role: "Real-time trend & social angle checks" },
];

const CAPABILITY_VISUALS = {
  longForm:
    "https://cdn.sanity.io/images/qr19d67t/review/05d833955250cea43520331cb5f13c55be3dc01b-1280x720.jpg?w=960&h=540&fit=crop&auto=format&q=80",
  shortForm: `${SHOWCASE_CONCEPT.social.posterUrl}?w=960&h=540&fit=crop&auto=format&q=80`,
  motion:
    "https://cdn.sanity.io/images/qr19d67t/review/f91d761f6bb453b068ece52b06dd2e168b22a043-1280x720.png?w=960&h=540&fit=crop&auto=format&q=80",
};

export const FALLBACK_REEL_CARDS: ProjectSummary[] = [
  {
    _id: "concept-long-form-reel",
    title: "Nocturne Optics: 16:9 Editorial Cut",
    slug: SHOWCASE_CONCEPT.slug,
    category: "long-form",
    editorialLabel: "Studio Concept",
    summary: "Three-beat widescreen reveal with controlled pacing, chapter titles, and deep shadow grade.",
    coverImage: {
      alt: "Nocturne Optics 16:9 editorial master frame",
      asset: {
        _id: "concept-lf-img",
        url: "https://cdn.sanity.io/images/qr19d67t/review/05d833955250cea43520331cb5f13c55be3dc01b-1280x720.jpg",
        metadata: { dimensions: { width: 1280, height: 720, aspectRatio: 1.777 } },
      },
    },
    videoDuration: "00:12",
    videoSource: {
      provider: "directUrl",
      url: SHOWCASE_CONCEPT.editorial.videoUrl,
      aspectRatio: "16:9",
      duration: "00:12",
    },
  },
  {
    _id: "concept-short-form-reel",
    title: "Nocturne Optics: 9:16 Vertical Cut",
    slug: SHOWCASE_CONCEPT.slug,
    category: "short-form",
    editorialLabel: "Studio Concept",
    summary: "Reframed vertical social edit with immediate visual hook and mobile safe-zone captions.",
    coverImage: {
      alt: "Nocturne Optics 9:16 vertical social frame",
      asset: {
        _id: "concept-sf-img",
        url: SHOWCASE_CONCEPT.social.posterUrl,
        metadata: { dimensions: { width: 720, height: 1280, aspectRatio: 0.5625 } },
      },
    },
    cardImage: {
      alt: "Nocturne Optics 9:16 vertical social card",
      asset: {
        _id: "concept-sf-card",
        url: SHOWCASE_CONCEPT.social.posterUrl,
        metadata: { dimensions: { width: 720, height: 1280, aspectRatio: 0.5625 } },
      },
    },
    videoDuration: "00:08",
    videoSource: {
      provider: "directUrl",
      url: SHOWCASE_CONCEPT.social.videoUrl,
      aspectRatio: "9:16",
      duration: "00:08",
    },
  },
  {
    _id: "concept-motion-system-reel",
    title: "Kinetic Title & Lower-Third System",
    slug: SHOWCASE_CONCEPT.slug,
    category: "motion-graphics",
    editorialLabel: "Studio Concept",
    summary: "Custom After Effects and Blender title package built for repeatable channel identity.",
    coverImage: {
      alt: "Kinetic title and lower-third motion system preview",
      asset: {
        _id: "concept-mg-img",
        url: "https://cdn.sanity.io/images/qr19d67t/review/f91d761f6bb453b068ece52b06dd2e168b22a043-1280x720.png",
        metadata: { dimensions: { width: 1280, height: 720, aspectRatio: 1.777 } },
      },
    },
    videoDuration: "00:12",
    videoSource: {
      provider: "directUrl",
      url: SHOWCASE_CONCEPT.editorial.videoUrl,
      aspectRatio: "16:9",
      duration: "00:12",
    },
  },
];

export function StudioHomeShowcase({
  flagshipProject,
  featuredProjects,
  serviceLinks,
}: StudioHomeShowcaseProps) {
  const cmsSupporting = flagshipProject
    ? featuredProjects.filter((p) => p.slug !== flagshipProject.slug)
    : featuredProjects;
  const reelProjects = cmsSupporting.length > 0 ? cmsSupporting : FALLBACK_REEL_CARDS;

  const flagshipPoster = flagshipProject
    ? buildResponsiveImageUrl(
        flagshipProject.heroStill ?? flagshipProject.cardImage ?? flagshipProject.coverImage,
        1280,
        720,
        80
      )
    : null;

  const disciplines = [
    {
      index: "01",
      badge: "16:9 Master",
      formats: "YouTube · Podcasts · Docs",
      title: "Long-form Editing",
      summary: "Tight story structure, clean audio mix, and steady pacing built for retention.",
      image: CAPABILITY_VISUALS.longForm,
      Icon: Film,
      linkedProject:
        serviceLinks?.longFormProject ??
        (flagshipProject
          ? { title: flagshipProject.title, slug: flagshipProject.slug }
          : null),
    },
    {
      index: "02",
      badge: "9:16 Vertical",
      formats: "Reels · Shorts · TikTok",
      title: "Short-form Editing",
      summary: "Reframed vertical cuts with frame-one hooks and mobile safe-zone captions.",
      image: CAPABILITY_VISUALS.shortForm,
      Icon: Smartphone,
      linkedProject: serviceLinks?.shortFormProject ?? null,
    },
    {
      index: "03",
      badge: "4K Motion & 3D",
      formats: "Titles · 3D · Thumbnails",
      title: "Motion Graphics & 3D",
      summary: "Custom After Effects lower-thirds, Blender accents, and click-ready thumbnails.",
      image: CAPABILITY_VISUALS.motion,
      Icon: Layers,
      linkedProject: serviceLinks?.motionThumbnailsProject ?? null,
    },
  ];

  return (
    <>
      {/* 0. CONTINUOUS TOOL & PLATFORM MARQUEE */}
      <StudioToolMarquee />

      {/* 1. STUDIO METRICS BAND (Increditors + Vidico + WithGlide Glass) */}
      <StudioMetricsBand />

      {/* 2. FLAGSHIP EDITORIAL FEATURE + MULTI-FORMAT VISUAL REEL */}
      {flagshipProject && (
        <section
          id="selected-work"
          aria-labelledby="selected-work-heading"
          className="scroll-mt-16 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <ScrollReveal>
              <div className="flex flex-col gap-3 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
                    Selected work
                  </p>
                  <h2
                    id="selected-work-heading"
                    className="font-display mt-2 text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]"
                  >
                    Featured study
                  </h2>
                </div>
                <Link
                  href="/portfolio"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--brand-yellow)]"
                >
                  View full portfolio
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <article className="mt-8 grid grid-cols-1 items-center gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-10">
                <Link
                  href={`/portfolio/${flagshipProject.slug}`}
                  className="group relative block aspect-video w-full overflow-hidden rounded-2xl border border-white/15 bg-[var(--bg-surface)] shadow-[0_24px_60px_rgba(0,0,0,0.6)] transition-colors hover:border-[var(--brand-yellow)]/45 lg:col-span-7"
                >
                  {flagshipPoster && (
                    <Image
                      src={flagshipPoster}
                      alt={flagshipProject.coverImage?.alt || flagshipProject.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:scale-[1.03]"
                    />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <span className="sz-glass-pill pointer-events-none absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white transition-transform duration-300 group-hover:scale-110 group-hover:border-[var(--brand-yellow)] group-hover:text-[var(--brand-yellow)]">
                    <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                  </span>
                  {flagshipProject.editorialLabel && (
                    <span className="sz-glass-pill absolute top-3 left-3 rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.1em] text-[var(--text-primary)] uppercase">
                      {flagshipProject.editorialLabel}
                    </span>
                  )}
                  {flagshipProject.videoDuration && (
                    <span className="absolute right-3 bottom-3 rounded bg-[#040507]/85 px-2 py-0.5 font-mono text-xs font-medium text-[var(--brand-yellow)]">
                      {flagshipProject.videoDuration}
                    </span>
                  )}
                </Link>

                <div className="lg:col-span-5">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[var(--brand-yellow)] uppercase">
                    {CATEGORY_LABELS[flagshipProject.category] ?? flagshipProject.category} · 16:9 + 9:16
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-3xl">
                    <Link
                      href={`/portfolio/${flagshipProject.slug}`}
                      className="transition-colors hover:text-[var(--brand-yellow)]"
                    >
                      {flagshipProject.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {flagshipProject.summary}
                  </p>
                  {flagshipProject.primaryCutNotes && (
                    <p className="mt-4 border-l-2 border-[var(--brand-yellow)]/60 pl-3 text-xs text-[var(--text-muted)]">
                      {flagshipProject.primaryCutNotes}
                    </p>
                  )}
                  <div className="mt-6">
                    <Link
                      href={`/portfolio/${flagshipProject.slug}`}
                      className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full bg-[#F5F6F8] px-6 py-3 text-sm font-semibold text-[#050608] transition-all hover:bg-white active:scale-[0.98]"
                    >
                      Open case study
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="mt-14 border-t border-[var(--border-subtle)] pt-12">
              <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[var(--text-muted)] uppercase">
                    Explore by format · Hover to preview cut
                  </p>
                  <h3 className="font-display mt-1 text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                    Multi-format studio reel
                  </h3>
                </div>
              </div>
              <HomeFormatShowcase projects={reelProjects} />
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* 3. INTERACTIVE BEFORE / AFTER EDIT SCRUBBER */}
      <ScrollReveal>
        <BeforeAfterScrubber />
      </ScrollReveal>

      {/* 4. AUDIENCE & NICHE SEGMENTATION GLASS CARDS (Vidpros 3-col) */}
      <AudienceNicheCards />

      {/* 5. CREATOR ROSTER CAPSULE STRIP (Vidpros Clients) */}
      <CreatorRosterStrip />

      {/* 6. VISUAL 4-STEP PROCESS WITH ANIMATED CURVED ARROWS (Vidchops) */}
      <VisualProcessFlow />

      {/* 7. INTERACTIVE FANNED CARD DECK (Cuetone Media Video) */}
      <ProudMomentsDeck />

      {/* 8. VISUAL CAPABILITIES GRID (WithGlide Glass Cards) */}
      <section
        aria-labelledby="services-overview-heading"
        className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-6 bg-[var(--brand-yellow)]" aria-hidden="true" />
                  <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
                    Capabilities
                  </p>
                </div>
                <h2
                  id="services-overview-heading"
                  className="font-display mt-4 text-balance text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl"
                >
                  Post-production built for retention
                </h2>
              </div>
              <Link
                href="/services"
                className="sz-glass-pill inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)]"
              >
                Explore services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {disciplines.map((item) => {
              const Icon = item.Icon;
              return (
                <StaggerItem key={item.title}>
                  <article className="sz-glass-card group flex h-full flex-col overflow-hidden rounded-2xl hover:-translate-y-1">
                    <div className="relative aspect-video w-full overflow-hidden bg-black">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.title}
                        width={960}
                        height={540}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D12] via-black/25 to-transparent" />
                      <span className="sz-glass-pill absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-[var(--brand-yellow)] uppercase">
                        <Icon className="h-3 w-3" aria-hidden="true" />
                        {item.badge}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                          {item.index} · {item.formats}
                        </p>
                        <h3 className="font-display mt-2 text-lg font-semibold text-[var(--text-primary)]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {item.summary}
                        </p>
                      </div>

                      {item.linkedProject && (
                        <Link
                          href={`/portfolio/${item.linkedProject.slug}`}
                          className="mt-4 inline-flex items-center gap-1 text-xs font-semibold tracking-[0.06em] text-[var(--brand-yellow)] uppercase transition-colors hover:text-[var(--brand-yellow-hover)]"
                        >
                          See {item.linkedProject.title}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 9. HUMAN CRAFT + AI PIPELINE (WithGlide Glass Panels) */}
      <section
        aria-labelledby="pipeline-heading"
        className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <ScrollReveal>
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-[var(--brand-yellow)]" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
                  Human craft + modern tools
                </p>
              </div>
              <h2
                id="pipeline-heading"
                className="font-display mt-4 text-balance text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]"
              >
                Human editorial judgment, accelerated by a modern workflow
              </h2>
            </div>
          </ScrollReveal>

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <StaggerItem>
              <div className="sz-glass-card h-full rounded-2xl p-6 sm:p-8">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[var(--brand-yellow)] uppercase">
                  01 · Editing, Color, Motion &amp; 3D Suite
                </p>
                <ul className="mt-5 divide-y divide-[var(--border-subtle)]">
                  {CRAFT_TOOLS.map((tool) => (
                    <li
                      key={tool.name}
                      className="group flex items-center gap-4 py-3.5 transition-transform duration-200 first:pt-0 last:pb-0 hover:translate-x-1"
                    >
                      <span className="sz-glass-pill flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors group-hover:border-[var(--brand-yellow)]/45">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={`/marks/${tool.file}.svg`}
                          alt={tool.name}
                          width={22}
                          height={22}
                          loading="lazy"
                          className="size-5 object-contain opacity-85 invert"
                        />
                      </span>
                      <div>
                        <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                          {tool.name}
                        </p>
                        <p className="text-xs text-[var(--text-secondary)]">{tool.role}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="sz-glass-card h-full rounded-2xl p-6 sm:p-8">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[var(--text-muted)] uppercase">
                  02 · AI Research, Hooks &amp; Workflow Assist
                </p>
                <ul className="mt-5 divide-y divide-[var(--border-subtle)]">
                  {AI_TOOLS.map((tool) => (
                    <li
                      key={tool.name}
                      className="group flex items-center gap-4 py-3.5 transition-transform duration-200 first:pt-0 last:pb-0 hover:translate-x-1"
                    >
                      <span className="sz-glass-pill flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors group-hover:border-white/30">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={`/marks/${tool.file}.svg`}
                          alt={tool.name}
                          width={20}
                          height={20}
                          loading="lazy"
                          className="size-[18px] object-contain opacity-80 invert"
                        />
                      </span>
                      <div>
                        <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                          {tool.name}
                        </p>
                        <p className="text-xs text-[var(--text-secondary)]">{tool.role}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* 10. TESTIMONIALS (RIGHT ABOVE FAQ) */}
      <HomeTestimonials />

      {/* 11. OBJECTION-HANDLING FAQ */}
      <ScrollReveal>
        <HomeObjectionFaq />
      </ScrollReveal>

      {/* 12. DIRECT INQUIRY CLOSING INVITATION + CUETONE PANORAMIC STATEMENT */}
      <section aria-labelledby="inquiry-closing-heading" className="relative overflow-hidden bg-[var(--bg-surface)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--brand-yellow)]/[0.06] blur-[120px]"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
          <ScrollReveal>
            <div className="sz-glass-card rounded-2xl p-6 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
              <div className="min-w-0 max-w-lg">
                <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
                  Start a project
                </p>
                <h2
                  id="inquiry-closing-heading"
                  className="font-display mt-3 text-balance text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl"
                >
                  Ready to start your next edit?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  Message Story Zenic directly on Facebook for active inquiries, or prepare your brief on the Contact page.
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-0 lg:shrink-0">
                <a
                  href={BRAND_FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#F5F6F8] px-6 py-3 text-sm font-semibold text-[#040507] transition-all hover:bg-white active:scale-[0.98]"
                >
                  <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Message on Facebook</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
                <Link
                  href="/contact"
                  className="sz-glass-pill inline-flex min-h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-full px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)]"
                >
                  Discuss the project
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Cuetone-inspired Panoramic Brand Statement Strip */}
          <ScrollReveal delay={0.08} className="mt-14">
            <div className="text-center">
              <p className="font-display text-2xl leading-none font-bold tracking-[-0.04em] text-white/90 uppercase sm:text-5xl lg:text-6xl">
                Stories with craft
              </p>
              <div className="sz-glass-card relative mx-auto my-4 h-24 w-full overflow-hidden rounded-2xl sm:h-32">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://cdn.sanity.io/images/qr19d67t/review/cdcf2d8ffd98e7175874d1da8b948775090069d0-1280x720.jpg?w=1280&h=320&fit=crop&auto=format&q=82"
                  alt="Story Zenic panoramic cinema frame"
                  width={1280}
                  height={320}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover opacity-75"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
              </div>
              <p className="font-display text-2xl leading-none font-bold tracking-[-0.04em] text-[var(--brand-yellow)] uppercase sm:text-5xl lg:text-6xl">
                Clarity &amp; pace
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
