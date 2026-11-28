"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Play, RotateCw } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { buildSanityResponsivePoster } from "@/sanity/lib/image";
import type { ProjectDetail, VideoSource } from "@/sanity/lib/types";

type CutMode = "primary" | "alternate";
const emptySubscribe = () => () => {};

interface FormatComparisonPlayerProps {
  project: ProjectDetail;
}

function resolvePlayable(videoSource?: VideoSource | null): {
  type: "video" | "iframe" | "none";
  src: string;
} {
  const url = videoSource?.url?.trim();
  if (!url) return { type: "none", src: "" };
  if (
    videoSource?.provider === "directUrl" ||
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

/**
 * Prop-driven two-format comparison stage for any project with both
 * videoSource and alternateCut. Zero hardcoded slugs or static clip URLs.
 */
export function FormatComparisonPlayer({ project }: FormatComparisonPlayerProps) {
  const prefersReducedMotion = useReducedMotion();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [mode, setMode] = useState<CutMode>("primary");
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const animateMotion = mounted && !prefersReducedMotion;

  const primaryCut = {
    key: "primary" as const,
    label: project.primaryCutLabel || "Editorial",
    video: project.videoSource,
    aspectRatio: project.videoSource?.aspectRatio || "16:9",
    duration: project.videoSource?.duration || project.videoDuration || null,
    posterAsset: project.coverImage,
    notes: project.primaryCutNotes || null,
    decision: project.primaryCutDecision || null,
  };

  const alternateCut = {
    key: "alternate" as const,
    label: project.alternateCutLabel || "Social",
    video: project.alternateCut,
    aspectRatio: project.alternateCut?.aspectRatio || "9:16",
    duration: project.alternateCut?.duration || null,
    posterAsset: project.alternateCutPoster ?? project.coverImage,
    notes: project.alternateCutNotes || null,
    decision: project.alternateCutDecision || null,
  };

  const active = mode === "primary" ? primaryCut : alternateCut;
  const isVertical = active.aspectRatio === "9:16";
  const isSquare = active.aspectRatio === "1:1";
  const aspectNumber = isVertical ? 9 / 16 : isSquare ? 1 : 16 / 9;
  const widths = isVertical ? [320, 480, 640] : [480, 720, 960, 1280];
  const responsivePoster = buildSanityResponsivePoster(
    active.posterAsset,
    widths,
    aspectNumber,
    80
  );
  const posterAlt = active.posterAsset?.alt || `${project.title} (${active.label})`;
  const playable = resolvePlayable(active.video);

  const handleSelectMode = (nextMode: CutMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setIsPlaying(false);
    setHasError(false);
  };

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
    <div className="space-y-4">
      {/* Controls bar outside the frame so portrait stage stays unobstructed */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Compare edit formats"
          className="inline-flex items-center rounded-full border border-white/15 bg-[#0B0E14] p-1"
        >
          {[primaryCut, alternateCut].map((item) => {
            const selected = mode === item.key;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="case-study-format-stage"
                onClick={() => handleSelectMode(item.key)}
                className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  selected
                    ? "bg-[var(--brand-yellow)] text-[var(--brand-ink)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`text-[11px] font-medium ${
                    selected ? "text-[#040507]/75" : "text-[var(--text-muted)]"
                  }`}
                >
                  {item.aspectRatio}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-xs font-medium text-[var(--text-muted)]">
          {[project.editorialLabel, active.aspectRatio, active.duration]
            .filter(Boolean)
            .join(" · ")}
        </p>
      </div>

      {/* Fixed-height responsive stage container — zero layout jump between formats */}
      <div
        id="case-study-format-stage"
        role="tabpanel"
        className="flex h-[260px] w-full items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[#05070B] p-2 sm:h-[400px] sm:p-4 lg:h-[520px]"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={mode}
            initial={animateMotion ? { opacity: 0, scale: 0.985 } : false}
            animate={{ opacity: 1, scale: 1 }}
            exit={animateMotion ? { opacity: 0, scale: 0.985 } : undefined}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={`relative h-full overflow-hidden rounded-lg border border-white/15 bg-black ${
              isVertical
                ? "aspect-[9/16]"
                : isSquare
                  ? "aspect-square"
                  : "aspect-video max-w-full"
            }`}
          >
            {isPlaying && hasError ? (
              <div
                role="alert"
                className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#07090D] p-5 text-center"
              >
                <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                  Unable to load video playback
                </p>
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--brand-yellow)] px-4 py-2 text-xs font-semibold text-[var(--brand-ink)]"
                >
                  <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                  Retry playback
                </button>
                {active.video?.url && (
                  <a
                    href={active.video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] underline"
                  >
                    Open video source
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            ) : isPlaying && playable.type === "iframe" ? (
              <iframe
                key={`cs-iframe-${mode}-${attempt}`}
                src={playable.src}
                title={`Video player for ${project.title} (${active.label})`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                onError={() => setHasError(true)}
                className="h-full w-full border-0"
              />
            ) : isPlaying && playable.type === "video" ? (
              <video
                key={`cs-video-${mode}-${attempt}`}
                src={playable.src}
                poster={responsivePoster?.src}
                controls
                autoPlay
                playsInline
                onError={() => setHasError(true)}
                aria-label={`Video player for ${project.title} (${active.label})`}
                className="h-full w-full bg-black object-contain"
              />
            ) : (
              <div className="relative h-full w-full">
                {responsivePoster && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={responsivePoster.src}
                    srcSet={responsivePoster.srcSet}
                    sizes={
                      isVertical
                        ? "(max-width: 768px) 180px, 300px"
                        : "(max-width: 768px) 92vw, 960px"
                    }
                    alt={posterAlt}
                    fetchPriority={mode === "primary" ? "high" : undefined}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                )}
                {playable.type !== "none" && (
                  <div className="absolute inset-0 flex items-center justify-center bg-[#020305]/30">
                    <button
                      type="button"
                      onClick={handlePlay}
                      aria-label={`Watch edit${active.duration ? ` (${active.duration})` : ""} — ${active.label} cut`}
                      className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[var(--brand-yellow)] px-5 py-3 text-xs font-semibold text-[var(--brand-ink)] shadow-lg transition-transform hover:scale-[1.03] sm:min-h-14 sm:px-6 sm:text-sm"
                    >
                      <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                      <span>
                        Watch edit{active.duration ? ` (${active.duration})` : ""}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {(active.notes || active.decision) && (
        <div className="sz-panel rounded-xl p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase">
            <span className="text-[var(--brand-yellow)]">
              {active.label} Cut · {active.aspectRatio}
            </span>
            {active.notes && (
              <span className="text-[var(--text-muted)]">{active.notes}</span>
            )}
          </div>
          {active.decision && (
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {active.decision}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
