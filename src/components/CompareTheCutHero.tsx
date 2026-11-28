"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, ExternalLink, Play, RotateCw } from "lucide-react";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import { buildSanityResponsivePoster } from "@/sanity/lib/image";
import type { ProjectSummary } from "@/sanity/lib/types";

const emptySubscribe = () => () => {};
const HERO_POSTER_WIDTHS = [480, 640, 780, 960, 1280];

interface CompareTheCutHeroProps {
  project: ProjectSummary | null;
}

function resolvePlayableVideo(project: ProjectSummary | null): {
  type: "video" | "iframe" | "none";
  src: string;
} {
  const url = project?.videoSource?.url?.trim();
  if (!url) return { type: "none", src: "" };
  if (
    project?.videoSource?.provider === "directUrl" ||
    /\.(mp4|webm|mov)(\?.*)?$/i.test(url)
  ) {
    return { type: "video", src: url };
  }
  const yt = url.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  if (yt?.[1]) {
    return {
      type: "iframe",
      src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0`,
    };
  }
  const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm?.[1]) {
    return {
      type: "iframe",
      src: `https://player.vimeo.com/video/${vm[1]}?autoplay=1&dnt=1`,
    };
  }
  return { type: "none", src: "" };
}

export function CompareTheCutHero({ project }: CompareTheCutHeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const animateMotion = mounted && !prefersReducedMotion;
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // One subtle match-cut elevation into the featured showcase below (never hijacks scroll)
  const frameScale = useTransform(scrollYProgress, [0, 1], [1, 1.03]);
  const frameY = useTransform(scrollYProgress, [0, 1], [0, -14]);

  const posterSource = project?.heroStill ?? project?.cardImage ?? project?.coverImage;
  const responsivePoster = buildSanityResponsivePoster(
    posterSource,
    HERO_POSTER_WIDTHS,
    16 / 9,
    78
  );
  const posterAlt =
    posterSource?.alt || (project ? `${project.title} — Story Zenic` : "Story Zenic");
  const playable = resolvePlayableVideo(project);
  const duration = project?.videoSource?.duration ?? project?.videoDuration ?? null;

  const handlePlay = () => {
    if (playable.type === "none") return;
    setHasError(false);
    setIsPlaying(true);
  };

  const handleRetry = () => {
    setHasError(false);
    setAttempt((n) => n + 1);
    setIsPlaying(true);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Story Zenic"
      className="relative isolate overflow-hidden border-b border-[var(--border-subtle)] bg-[#020305]"
    >
      {/* Sculpted matte-graphite stepped V framing the cinema stage edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[58%] overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="tc-face-l" x1="1" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#1B1F29" />
              <stop offset="45%" stopColor="#0E1117" />
              <stop offset="100%" stopColor="#040507" />
            </linearGradient>
            <linearGradient id="tc-face-r" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#1B1F29" />
              <stop offset="45%" stopColor="#0E1117" />
              <stop offset="100%" stopColor="#040507" />
            </linearGradient>
            <linearGradient id="tc-rim-l" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.14)" />
              <stop offset="65%" stopColor="rgba(255,243,62,0.55)" />
              <stop offset="100%" stopColor="rgba(255,243,62,0.16)" />
            </linearGradient>
            <linearGradient id="tc-rim-r" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.14)" />
              <stop offset="65%" stopColor="rgba(255,243,62,0.55)" />
              <stop offset="100%" stopColor="rgba(255,243,62,0.16)" />
            </linearGradient>
          </defs>
          <path d="M 0 55 H 180 V 180 H 360 V 300 H 540 V 420 H 0 Z" fill="url(#tc-face-l)" />
          <path
            d="M 0 55 H 180 V 180 H 360 V 300 H 540 V 420"
            fill="none"
            stroke="url(#tc-rim-l)"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
          <path d="M 1440 55 H 1260 V 180 H 1080 V 300 H 900 V 420 H 1440 Z" fill="url(#tc-face-r)" />
          <path
            d="M 1440 55 H 1260 V 180 H 1080 V 300 H 900 V 420"
            fill="none"
            stroke="url(#tc-rim-r)"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
          {animateMotion && (
            <g>
              <motion.path
                d="M 0 55 H 180 V 180 H 360 V 300 H 540 V 420"
                fill="none"
                stroke="#FFF33E"
                strokeWidth="2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0.16, pathOffset: 0, opacity: 0 }}
                animate={{
                  pathLength: [0.16, 0.25, 0.1],
                  pathOffset: [0, 0.68, 0.9],
                  opacity: [0, 0.9, 0.75, 0],
                }}
                transition={{ duration: 2.1, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M 1440 55 H 1260 V 180 H 1080 V 300 H 900 V 420"
                fill="none"
                stroke="#FFF33E"
                strokeWidth="2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0.16, pathOffset: 0, opacity: 0 }}
                animate={{
                  pathLength: [0.16, 0.25, 0.1],
                  pathOffset: [0, 0.68, 0.9],
                  opacity: [0, 0.9, 0.75, 0],
                }}
                transition={{ duration: 2.1, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              />
            </g>
          )}
        </svg>
      </div>

      {/* Centered editorial header + single dominant white CTA + flagship cinema frame */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 pt-6 pb-10 text-center sm:px-6 sm:pt-10 sm:pb-14 lg:px-8 lg:pt-12 lg:pb-16">
        <h1 className="font-display text-balance text-[1.95rem] leading-[1.04] font-semibold tracking-[-0.04em] text-[#F5F6F8] sm:text-5xl lg:text-[3.75rem]">
          Video editing and motion design.
        </h1>

        <p className="mt-2.5 max-w-lg text-balance text-sm leading-relaxed text-[#A8B1BF] sm:mt-4 sm:text-base lg:text-lg">
          For creators and brands, from long-form edits to short-form cuts.
        </p>

        {/* Single dominant white CTA */}
        <div className="mt-4 sm:mt-6">
          {project && playable.type !== "none" ? (
            <button
              type="button"
              onClick={handlePlay}
              aria-label={`Watch the cut${duration ? ` (${duration})` : ""} — ${project.title}`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#F5F6F8] px-6 py-2.5 text-sm font-semibold text-[#050608] shadow-[0_0_24px_rgba(255,255,255,0.14)] transition-colors hover:bg-white sm:min-h-12 sm:px-7 sm:py-3"
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>Watch the cut</span>
              {duration && (
                <span className="text-xs font-medium text-[#050608]/70">{duration}</span>
              )}
            </button>
          ) : project ? (
            <Link
              href={`/portfolio/${project.slug}`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#F5F6F8] px-6 py-2.5 text-sm font-semibold text-[#050608] shadow-[0_0_24px_rgba(255,255,255,0.14)] transition-colors hover:bg-white sm:min-h-12 sm:px-7 sm:py-3"
            >
              <span>Explore selected work</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : (
            <Link
              href="/services"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#F5F6F8] px-6 py-2.5 text-sm font-semibold text-[#050608] shadow-[0_0_24px_rgba(255,255,255,0.14)] transition-colors hover:bg-white sm:min-h-12 sm:px-7 sm:py-3"
            >
              <span>Explore services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Flagship cinematic 16:9 frame — omitted cleanly when no flagship project exists */}
        {project && responsivePoster && (
          <motion.div
            style={animateMotion ? { scale: frameScale, y: frameY } : undefined}
            className="mt-5 w-full max-w-4xl sm:mt-7"
          >
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/15 bg-[#06080C] shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 z-20 h-3 w-10 border-t-2 border-l-2 border-[var(--brand-yellow)]/75"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 bottom-0 z-20 h-3 w-10 border-r-2 border-b-2 border-[var(--brand-yellow)]/75"
              />

              {isPlaying && hasError ? (
                <div
                  role="alert"
                  className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#07090D] p-6 text-center"
                >
                  <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                    Unable to load video playback
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleRetry}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--brand-yellow)] px-5 py-2 text-xs font-semibold text-[var(--brand-ink)]"
                    >
                      <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                      Retry playback
                    </button>
                    {project.videoSource?.url && (
                      <a
                        href={project.videoSource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-[var(--text-primary)]"
                      >
                        Open video source
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              ) : isPlaying && playable.type === "iframe" ? (
                <iframe
                  key={`hero-iframe-${attempt}`}
                  src={playable.src}
                  title={`Video player for ${project.title}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  onError={() => setHasError(true)}
                  className="h-full w-full border-0"
                />
              ) : isPlaying && playable.type === "video" ? (
                <video
                  key={`hero-video-${attempt}`}
                  src={playable.src}
                  poster={responsivePoster.src}
                  controls
                  autoPlay
                  playsInline
                  onError={() => setHasError(true)}
                  aria-label={`Video player for ${project.title}`}
                  className="h-full w-full bg-black object-contain"
                />
              ) : (
                <div className="relative h-full w-full">
                  {/* True responsive Sanity CDN srcset — zero /_next/image cold-cache delay */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={responsivePoster.src}
                    srcSet={responsivePoster.srcSet}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 88vw, 896px"
                    alt={posterAlt}
                    width={1280}
                    height={720}
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#020305]/85 via-[#020305]/35 to-transparent"
                  />
                  {project.editorialLabel && (
                    <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
                      <span className="rounded-full border border-white/15 bg-[#040507]/85 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-[var(--text-primary)] uppercase backdrop-blur-sm sm:text-[11px]">
                        {project.editorialLabel}
                      </span>
                    </div>
                  )}
                  <div className="absolute right-3 bottom-3 left-3 z-10 flex items-end justify-between gap-3 text-left">
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="group min-w-0"
                    >
                      <p className="inline-flex max-w-full items-center gap-1 truncate font-display text-xs font-semibold text-[#F5F6F8] transition-colors group-hover:text-[var(--brand-yellow)] sm:text-sm">
                        <span className="truncate">{project.title}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--brand-yellow)]" aria-hidden="true" />
                      </p>
                      {project.primaryCutNotes && (
                        <p className="hidden truncate text-xs text-[#A8B1BF] sm:block">
                          {project.primaryCutNotes}
                        </p>
                      )}
                    </Link>
                    {playable.type !== "none" && (
                      <button
                        type="button"
                        onClick={handlePlay}
                        aria-label={`Watch edit${duration ? ` (${duration})` : ""} — ${project.title}`}
                        className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full bg-[var(--brand-yellow)] px-3.5 py-1.5 text-xs font-semibold text-[var(--brand-ink)] shadow-lg transition-transform hover:scale-[1.03]"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>Watch edit</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
