"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Play, RotateCw } from "lucide-react";
import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import { SHOWCASE_CONCEPT } from "@/lib/showcase-concept";

type CutMode = "editorial" | "social";
const emptySubscribe = () => () => {};

export function CompareTwoCutsHero() {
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
    <section
      aria-label="Story Zenic — One Scene, Two Cuts"
      className="relative isolate overflow-hidden border-b border-[var(--border-subtle)] bg-[#020305]"
    >
      {/* Subtle architectural stepped V base */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[52%] overflow-hidden"
      >
        <svg viewBox="0 0 1440 380" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="tc2-face-l" x1="1" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#191D27" />
              <stop offset="100%" stopColor="#040507" />
            </linearGradient>
            <linearGradient id="tc2-face-r" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#191D27" />
              <stop offset="100%" stopColor="#040507" />
            </linearGradient>
          </defs>
          <path d="M 0 60 H 170 V 185 H 340 V 295 H 520 V 380 H 0 Z" fill="url(#tc2-face-l)" />
          <path
            d="M 0 60 H 170 V 185 H 340 V 295 H 520 V 380"
            fill="none"
            stroke="rgba(255,243,62,0.34)"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
          <path d="M 1440 60 H 1270 V 185 H 1100 V 295 H 920 V 380 H 1440 Z" fill="url(#tc2-face-r)" />
          <path
            d="M 1440 60 H 1270 V 185 H 1100 V 295 H 920 V 380"
            fill="none"
            stroke="rgba(255,243,62,0.34)"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 pt-6 pb-10 text-center sm:px-6 sm:pt-10 sm:pb-14 lg:px-8 lg:pt-12 lg:pb-16">
        <h1 className="font-display text-balance text-[1.95rem] leading-[1.04] font-semibold tracking-[-0.04em] text-[#F5F6F8] sm:text-5xl lg:text-[3.75rem]">
          Video editing and motion design.
        </h1>

        <p className="mt-2.5 max-w-lg text-balance text-sm leading-relaxed text-[#A8B1BF] sm:mt-3.5 sm:text-base lg:text-lg">
          For creators and brands, from long-form edits to short-form cuts.
        </p>

        {/* Format switcher + primary Play trigger — clear active state without hover */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:mt-6">
          <div
            role="tablist"
            aria-label="Choose edit format"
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
                  aria-controls="two-cuts-stage"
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

          <button
            type="button"
            onClick={handlePlay}
            aria-label={`Watch edit (${activeCut.duration}) — ${activeCut.label} cut`}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#F5F6F8] px-5 py-2.5 text-sm font-semibold text-[#050608] shadow-[0_0_24px_rgba(255,255,255,0.14)] transition-colors hover:bg-white"
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>Watch edit</span>
          </button>
        </div>

        {/* Fixed-height responsive stage container: prevents layout jump when toggling 16:9 <-> 9:16 */}
        <div
          id="two-cuts-stage"
          role="tabpanel"
          className="mt-5 flex h-[230px] w-full items-center justify-center sm:mt-7 sm:h-[340px] lg:h-[420px]"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={mode}
              initial={animateMotion ? { opacity: 0, scale: 0.98 } : false}
              animate={{ opacity: 1, scale: 1 }}
              exit={animateMotion ? { opacity: 0, scale: 0.98 } : undefined}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className={`relative h-full overflow-hidden rounded-xl border border-white/15 bg-[#06080C] shadow-[0_24px_70px_rgba(0,0,0,0.75)] ${
                isVertical ? "aspect-[9/16]" : "aspect-video max-w-full"
              }`}
            >
              {isPlaying && hasError ? (
                <div
                  role="alert"
                  className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#07090D] p-4 text-center"
                >
                  <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    Unable to load video
                  </p>
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[var(--brand-yellow)] px-4 py-2 text-xs font-semibold text-[var(--brand-ink)]"
                  >
                    <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                    Retry playback
                  </button>
                  <a
                    href={activeCut.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-1 text-xs font-semibold text-[var(--text-primary)] underline"
                  >
                    Open video source
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              ) : isPlaying ? (
                <video
                  key={`v-${mode}-${attempt}`}
                  src={activeCut.videoUrl}
                  poster={activeCut.posterUrl}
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
                    src={activeCut.posterUrl}
                    alt={activeCut.posterAlt}
                    fill
                    priority={mode === "editorial"}
                    fetchPriority={mode === "editorial" ? "high" : undefined}
                    sizes={
                      isVertical
                        ? "(max-width: 768px) 160px, 240px"
                        : "(max-width: 768px) 92vw, 760px"
                    }
                    className="object-cover"
                  />
                  <div className="absolute top-2.5 left-2.5 z-10">
                    <span className="rounded-full border border-white/15 bg-[#040507]/85 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.1em] text-[var(--text-primary)] uppercase backdrop-blur-sm">
                      {SHOWCASE_CONCEPT.classification}
                    </span>
                  </div>
                  <div className="absolute right-2.5 bottom-2.5 z-10">
                    <span className="rounded bg-[#040507]/85 px-2 py-0.5 text-[11px] font-medium text-[var(--brand-yellow)]">
                      {activeCut.shortLabel}
                    </span>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Editing decision bar — updates visibly when toggling Editorial vs Social */}
        <div className="mt-4 max-w-2xl rounded-lg border border-white/10 bg-[#0A0D13]/90 px-4 py-3 text-left sm:mt-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.12em] uppercase">
            <span className="text-[var(--brand-yellow)]">
              {activeCut.label} Cut · {activeCut.aspectRatio}
            </span>
            <span className="text-[var(--text-muted)]">{activeCut.formatNotes}</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            {activeCut.editingDecision}
          </p>
        </div>
      </div>
    </section>
  );
}
