"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Play, RotateCw } from "lucide-react";
import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import { SHOWCASE_CONCEPT } from "@/lib/showcase-concept";

type CutMode = "editorial" | "social";
const emptySubscribe = () => () => {};

/**
 * Interactive two-format comparison stage used inside /portfolio/nocturne-optics.
 * Lets reviewers switch between the 16:9 Editorial cut and 9:16 Social cut
 * without layout jump, with real click-to-play and zero early video fetches.
 */
export function FormatComparisonPlayer() {
  const prefersReducedMotion = useReducedMotion();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [mode, setMode] = useState<CutMode>("editorial");
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const animateMotion = mounted && !prefersReducedMotion;
  const activeCut =
    mode === "editorial" ? SHOWCASE_CONCEPT.editorial : SHOWCASE_CONCEPT.social;
  const isVertical = activeCut.aspectRatio === "9:16";

  const handleSelectMode = (nextMode: CutMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setIsPlaying(false);
    setHasError(false);
  };

  const handlePlay = () => {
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
      {/* Controls bar outside the frame so portrait stage stays completely unobstructed */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Compare edit formats"
          className="inline-flex items-center rounded-full border border-white/15 bg-[#0B0E14] p-1"
        >
          {(["editorial", "social"] as const).map((key) => {
            const item = SHOWCASE_CONCEPT[key];
            const selected = mode === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="case-study-format-stage"
                onClick={() => handleSelectMode(key)}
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
          {SHOWCASE_CONCEPT.classification} · {activeCut.resolution} · {activeCut.duration}
        </p>
      </div>

      {/* Fixed-height responsive stage container — zero layout jump between 16:9 and 9:16 */}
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
              isVertical ? "aspect-[9/16]" : "aspect-video max-w-full"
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
                <a
                  href={activeCut.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] underline"
                >
                  Open video source
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            ) : isPlaying ? (
              <video
                key={`cs-video-${mode}-${attempt}`}
                src={activeCut.videoUrl}
                poster={activeCut.posterUrlDirect}
                controls
                autoPlay
                playsInline
                onError={() => setHasError(true)}
                aria-label={`Video player for ${SHOWCASE_CONCEPT.title} (${activeCut.label} cut)`}
                className="h-full w-full bg-black object-contain"
              />
            ) : (
              <div className="relative h-full w-full">
                <Image
                  src={activeCut.posterUrlDirect}
                  alt={activeCut.posterAlt}
                  fill
                  unoptimized
                  priority={mode === "editorial"}
                  fetchPriority={mode === "editorial" ? "high" : undefined}
                  className="object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-[#020305]/30">
                  <button
                    type="button"
                    onClick={handlePlay}
                    aria-label={`Watch edit (${activeCut.duration}) — ${activeCut.label} cut`}
                    className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[var(--brand-yellow)] px-5 py-3 text-xs font-semibold text-[var(--brand-ink)] shadow-lg transition-transform hover:scale-[1.03] sm:min-h-14 sm:px-6 sm:text-sm"
                  >
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    <span>Watch edit ({activeCut.duration})</span>
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Format editing decision callout */}
      <div className="sz-panel rounded-xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase">
          <span className="text-[var(--brand-yellow)]">
            {activeCut.label} Cut · {activeCut.aspectRatio}
          </span>
          <span className="text-[var(--text-muted)]">{activeCut.formatNotes}</span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          {activeCut.editingDecision}
        </p>
      </div>
    </div>
  );
}
