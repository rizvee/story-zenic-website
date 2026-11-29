import { ArrowRight, ArrowUpRight, MessageSquare } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BeforeAfterScrubber } from "@/components/BeforeAfterScrubber";
import { HomeFormatShowcase } from "@/components/HomeFormatShowcase";
import { HomeObjectionFaq } from "@/components/HomeObjectionFaq";
import { BRAND_FACEBOOK_URL } from "@/lib/brand";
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

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Scope & references",
    provide: "Footage links & references",
    receive: "Confirmed scope & cut date",
  },
  {
    num: "02",
    title: "First cut",
    provide: "Brand assets & key notes",
    receive: "Full story assembly",
  },
  {
    num: "03",
    title: "Polish & motion",
    provide: "Timestamped feedback",
    receive: "Motion, mix & studio grade",
  },
  {
    num: "04",
    title: "Final delivery",
    provide: "Final sign-off",
    receive: "16:9 & 9:16 master exports",
  },
];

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

export function StudioHomeShowcase({
  flagshipProject,
  featuredProjects,
  serviceLinks,
}: StudioHomeShowcaseProps) {
  const supporting = flagshipProject
    ? featuredProjects.filter((p) => p.slug !== flagshipProject.slug)
    : featuredProjects;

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
      formats: "YouTube · Podcasts · Documentaries",
      title: "Long-form Editing",
      summary:
        "Clear story structure, tight pacing, clean audio mix and steady visual flow built to keep viewers watching.",
      linkedProject:
        serviceLinks?.longFormProject ??
        (flagshipProject
          ? { title: flagshipProject.title, slug: flagshipProject.slug }
          : null),
    },
    {
      index: "02",
      formats: "Reels · Shorts · Vertical",
      title: "Short-form Editing",
      summary:
        "Vertical framing with frame-one hooks, tight beat cuts and mobile safe-zone kinetic captions.",
      linkedProject: serviceLinks?.shortFormProject ?? null,
    },
    {
      index: "03",
      formats: "Titles · Motion Systems · Thumbnails",
      title: "Motion Graphics & Thumbnails",
      summary:
        "Modular title packages, architectural lower-thirds and thumbnails engineered alongside the cut.",
      linkedProject: serviceLinks?.motionThumbnailsProject ?? null,
    },
  ];

  return (
    <>
      {/* 1. FLAGSHIP EDITORIAL FEATURE — full-scale split showcase */}
      {flagshipProject && (
        <section
          id="selected-work"
          aria-labelledby="selected-work-heading"
          className="scroll-mt-16 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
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

            <article className="mt-8 grid grid-cols-1 items-center gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-10">
              <Link
                href={`/portfolio/${flagshipProject.slug}`}
                className="group relative block aspect-video w-full overflow-hidden rounded-xl border border-white/12 bg-[var(--bg-surface)] transition-colors hover:border-white/25 lg:col-span-7"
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
                {flagshipProject.editorialLabel && (
                  <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-[#040507]/85 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.1em] text-[var(--text-primary)] uppercase backdrop-blur-sm">
                    {flagshipProject.editorialLabel}
                  </span>
                )}
                {flagshipProject.videoDuration && (
                  <span className="absolute right-3 bottom-3 rounded bg-[#040507]/85 px-2 py-0.5 text-xs font-medium text-[var(--brand-yellow)]">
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
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#F5F6F8] px-6 py-3 text-sm font-semibold text-[#050608] transition-all hover:bg-white active:scale-[0.98]"
                  >
                    Open case study
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>

            {/* 2. INTERACTIVE FORMAT TABS + LIVE HOVER-PLAY MOTION CARDS */}
            {supporting.length > 0 && (
              <div className="mt-14 border-t border-[var(--border-subtle)] pt-12">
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
                <HomeFormatShowcase projects={supporting} />
              </div>
            )}
          </div>
        </section>
      )}

      {/* 3. INTERACTIVE BEFORE / AFTER EDIT SCRUBBER */}
      <BeforeAfterScrubber />

      {/* 4. HUMAN CRAFT + AI PIPELINE (Radiology Advanced + beCreatives authority) */}
      <section
        aria-labelledby="pipeline-heading"
        className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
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
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Every cut is directed and finished by human editors in industry-standard suites, paired with AI tooling for faster ideation, hook testing and prep.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Left: Creative Post-Production Suite */}
            <div className="sz-panel rounded-xl p-6 sm:p-8">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[var(--brand-yellow)] uppercase">
                01 · Editing, Motion & 3D Suite
              </p>
              <ul className="mt-5 divide-y divide-[var(--border-subtle)]">
                {CRAFT_TOOLS.map((tool) => (
                  <li key={tool.name} className="flex items-center gap-4 py-3.5 first:pt-0 last:pb-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#05070B]">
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

            {/* Right: AI Ideation & Prep Tools */}
            <div className="sz-panel rounded-xl p-6 sm:p-8">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[var(--text-muted)] uppercase">
                02 · AI Research, Hooks & Workflow Assist
              </p>
              <ul className="mt-5 divide-y divide-[var(--border-subtle)]">
                {AI_TOOLS.map((tool) => (
                  <li key={tool.name} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#05070B]">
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
          </div>
        </div>
      </section>

      {/* 5. STUDIO CAPABILITIES LEDGER */}
      <section
        aria-labelledby="services-overview-heading"
        className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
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
              <div className="mt-6">
                <Link
                  href="/services"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/18 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)]"
                >
                  Explore services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] lg:col-span-8 lg:border-t-0">
              {disciplines.map((item) => (
                <div key={item.title} className="py-6 first:pt-0 lg:py-7">
                  <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.16em] uppercase">
                    <span className="text-[var(--brand-yellow)]">{item.index}</span>
                    <span className="text-[var(--text-muted)]">{item.formats}</span>
                  </div>
                  <h3 className="font-display mt-2 text-lg font-semibold tracking-[-0.015em] text-[var(--text-primary)] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.summary}
                  </p>
                  {item.linkedProject && (
                    <Link
                      href={`/portfolio/${item.linkedProject.slug}`}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold tracking-[0.06em] text-[var(--brand-yellow)] uppercase transition-colors hover:text-[var(--brand-yellow-hover)]"
                    >
                      See {item.linkedProject.title}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. FOUR-PHASE WORKFLOW CADENCE */}
      <section
        aria-labelledby="process-overview-heading"
        className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
                Process
              </p>
              <h2
                id="process-overview-heading"
                className="font-display mt-2 text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl"
              >
                From brief to final cut
              </h2>
            </div>
            <Link
              href="/process"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--brand-yellow)]"
            >
              See full process
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <li key={step.num} className="sz-panel flex flex-col justify-between rounded-xl p-5">
                <div>
                  <span className="text-xs font-semibold tracking-[0.18em] text-[var(--brand-yellow)]">
                    {step.num}
                  </span>
                  <h3 className="font-display mt-3 text-base font-semibold text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                </div>
                <div className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-3 text-xs">
                  <p className="text-[var(--text-muted)]">
                    <span className="font-semibold text-[var(--text-secondary)]">In:</span>{" "}
                    {step.provide}
                  </p>
                  <p className="text-[var(--text-primary)]">
                    <span className="font-semibold text-[var(--brand-yellow)]">Out:</span>{" "}
                    {step.receive}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. OBJECTION-HANDLING FAQ */}
      <HomeObjectionFaq />

      {/* 8. DIRECT INQUIRY CLOSING INVITATION */}
      <section aria-labelledby="inquiry-closing-heading" className="bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
          <div className="sz-panel rounded-xl p-6 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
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
                className="inline-flex min-h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-white/18 px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)]"
              >
                Contact page
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
