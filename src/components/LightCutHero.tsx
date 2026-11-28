"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { buildResponsiveImageUrl } from "@/sanity/lib/image";
import { CATEGORY_LABELS, type ProjectSummary } from "@/sanity/lib/types";

interface HeroFrame {
  id: string;
  title: string;
  slug: string;
  categoryLabel: string;
  src: string;
  alt: string;
  objectPosition: string;
}

interface LightCutHeroProps {
  projects: ProjectSummary[];
}

export function LightCutHero({ projects }: LightCutHeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasFinePointer, setHasFinePointer] = useState(false);

  // Single responsive media source per frame so phones never preload a second desktop crop
  const frames = useMemo<HeroFrame[]>(() => {
    return projects
      .map((project) => {
        const source = project.heroStill?.asset ? project.heroStill : project.coverImage;
        if (!source?.asset) return null;
        const src = buildResponsiveImageUrl(source, 1600, 900);
        if (!src) return null;

        const fx = source.hotspot ? Math.round(source.hotspot.x * 100) : 50;
        const fy = source.hotspot ? Math.round(source.hotspot.y * 100) : 50;

        return {
          id: project._id,
          title: project.title,
          slug: project.slug,
          categoryLabel: CATEGORY_LABELS[project.category] ?? project.category,
          src,
          alt: source.alt || `${project.title} frame`,
          objectPosition: `${fx}% ${fy}%`,
        };
      })
      .filter((item): item is HeroFrame => item !== null);
  }, [projects]);

  const frameCount = frames.length;
  const safeIndex = frameCount > 0 ? activeIndex % frameCount : 0;
  const currentFrame = frameCount > 0 ? frames[safeIndex] : null;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setHasFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Fine-pointer spring motion values (composited transform only, zero React re-renders)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 110, damping: 26, mass: 0.7 });
  const smoothY = useSpring(rawY, { stiffness: 110, damping: 26, mass: 0.7 });

  const beamX = useTransform(smoothX, [-1, 1], [-48, 48]);
  const beamY = useTransform(smoothY, [-1, 1], [-22, 22]);
  const beamRotate = useTransform(smoothX, [-1, 1], [-21, -15]);
  const leakX = useTransform(smoothX, [-1, 1], [28, -28]);

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (!hasFinePointer || prefersReducedMotion) return;
      const rect = event.currentTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      rawX.set(Math.max(-1, Math.min(1, nx)));
      rawY.set(Math.max(-1, Math.min(1, ny)));
    },
    [hasFinePointer, prefersReducedMotion, rawX, rawY]
  );

  const handlePointerLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  const goNext = useCallback(() => {
    if (frameCount <= 1) return;
    setActiveIndex((prev) => (prev + 1) % frameCount);
  }, [frameCount]);

  const goPrev = useCallback(() => {
    if (frameCount <= 1) return;
    setActiveIndex((prev) => (prev - 1 + frameCount) % frameCount);
  }, [frameCount]);

  // Tap on open hero canvas cycles frames when 2+ frames exist
  const handleCanvasClick = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      if (frameCount <= 1) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("a, button, [role='toolbar']")) return;
      goNext();
    },
    [frameCount, goNext]
  );

  const handleToolbarKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (frameCount <= 1) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      }
    },
    [frameCount, goNext, goPrev]
  );

  const enableMotion = !prefersReducedMotion;

  return (
    <section
      aria-label="Story Zenic showcase"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleCanvasClick}
      className={`relative isolate overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] ${
        frameCount > 1 ? "cursor-pointer" : ""
      }`}
    >
      {/* Layer 0: Deep studio graphite base + soft upper-right light falloff */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(78% 62% at 82% 16%, rgb(var(--brand-yellow-rgb) / 0.13) 0%, rgba(16, 19, 24, 0.5) 48%, rgba(9, 11, 14, 1) 100%)",
        }}
      />

      {/* Layer 1: Single responsive approved project frame OR static abstract Light Cut composition */}
      {currentFrame ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={currentFrame.id}
              initial={enableMotion ? { opacity: 0, scale: 1.025 } : { opacity: 1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={
                enableMotion
                  ? { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 0 }
              }
              className="absolute inset-0"
            >
              <Image
                src={currentFrame.src}
                alt={currentFrame.alt}
                fill
                priority={safeIndex === 0}
                fetchPriority={safeIndex === 0 ? "high" : "auto"}
                sizes="100vw"
                style={{ objectPosition: currentFrame.objectPosition }}
                className="object-cover opacity-70"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      ) : (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          {/* Architectural diagonal light plane */}
          <div
            className="absolute inset-0 opacity-75"
            style={{
              backgroundImage:
                "linear-gradient(118deg, transparent 26%, rgb(var(--brand-yellow-rgb) / 0.06) 46%, rgb(var(--brand-yellow-rgb) / 0.2) 51%, rgb(var(--brand-yellow-rgb) / 0.05) 57%, transparent 72%)",
            }}
          />
          {/* Subtle anamorphic horizon hairline */}
          <div
            className="absolute inset-x-0 top-[44%] h-px opacity-35"
            style={{
              background:
                "linear-gradient(90deg, transparent 8%, rgb(var(--brand-yellow-rgb) / 0.55) 62%, transparent 94%)",
            }}
          />
        </div>
      )}

      {/* Layer 2: Directional yellow sunray + controlled film light leak (composited transform only) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
        <motion.div
          style={
            enableMotion && hasFinePointer
              ? { x: beamX, y: beamY, rotate: beamRotate }
              : { rotate: -18 }
          }
          className="absolute -top-1/3 left-[42%] h-[180%] w-[44%] min-w-[200px] max-w-[480px] origin-center mix-blend-screen md:left-[54%]"
        >
          <div
            className="h-full w-full"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgb(var(--brand-yellow-rgb) / 0.07) 28%, rgb(var(--brand-yellow-rgb) / 0.32) 50%, rgb(var(--brand-yellow-rgb) / 0.14) 64%, transparent 100%)",
            }}
          />
        </motion.div>

        <motion.div
          style={enableMotion && hasFinePointer ? { x: leakX } : undefined}
          className="absolute -bottom-24 right-[-8%] h-64 w-[70%] max-w-lg mix-blend-screen md:h-96"
        >
          <div
            className="h-full w-full"
            style={{
              background:
                "radial-gradient(60% 60% at 64% 55%, rgb(var(--brand-yellow-rgb) / 0.22) 0%, rgb(var(--brand-yellow-rgb) / 0.05) 52%, transparent 78%)",
            }}
          />
        </motion.div>
      </div>

      {/* Layer 3: Contrast scrim guaranteeing crisp headline/CTA legibility over any frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[25]"
        style={{
          background:
            "linear-gradient(180deg, rgba(9,11,14,0.52) 0%, rgba(9,11,14,0.72) 54%, rgba(9,11,14,0.95) 100%)",
        }}
      />

      {/* Layer 4: Editorial foreground — composed at 360-390px first, visible from first paint */}
      <div className="relative z-30 mx-auto flex min-h-[74svh] max-w-6xl flex-col justify-between px-4 py-12 sm:px-6 sm:py-18 md:min-h-[80svh] lg:px-8 lg:py-24">
        <div className="my-auto max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.22em] text-[var(--brand-yellow)] uppercase">
            Story Zenic
          </p>

          <h1 className="font-display mt-3.5 text-balance text-[2rem] leading-[1.06] font-semibold tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl lg:text-[3.75rem]">
            Video editing and motion design for creators and brands.
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:mt-5 sm:text-lg">
            Watch selected work, see what goes into each project, and send a brief when you are ready to start.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center">
            <Link
              href="/portfolio"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[var(--brand-yellow)] px-6 py-3 text-sm font-semibold text-[var(--brand-ink)] transition-colors hover:bg-[var(--brand-yellow-hover)]"
            >
              View selected work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)]/75 px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)]"
            >
              Start a project
            </Link>
          </div>
        </div>

        {/* Frame caption & switcher — shown only when real frames exist; controls omitted for 0 or 1 frame */}
        {currentFrame && (
          <div className="mt-10 flex flex-col gap-4 border-t border-[var(--border-subtle)] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-xs font-medium tracking-[0.16em] text-[var(--text-muted)] uppercase">
                {currentFrame.categoryLabel}
              </p>
              <Link
                href={`/portfolio/${currentFrame.slug}`}
                className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--brand-yellow)]"
              >
                <span className="truncate">{currentFrame.title}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </div>

            {frameCount > 1 && (
              <div
                role="toolbar"
                aria-label="Featured frames"
                onKeyDown={handleToolbarKeyDown}
                className="flex items-center gap-2"
              >
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous frame"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 text-[var(--text-primary)] transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-1.5" role="group" aria-label="Select frame">
                  {frames.map((frame, index) => {
                    const isCurrent = index === safeIndex;
                    return (
                      <button
                        key={frame.id}
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        aria-label={`Show frame ${index + 1}: ${frame.title}`}
                        aria-pressed={isCurrent}
                        className={`inline-flex h-11 min-w-11 items-center justify-center rounded-md border px-2.5 text-xs font-semibold transition-colors ${
                          isCurrent
                            ? "border-[var(--brand-yellow)] bg-[var(--brand-yellow-soft)] text-[var(--brand-yellow)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next frame"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 text-[var(--text-primary)] transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}

            <span className="sr-only" aria-live="polite">
              {`Showing frame ${safeIndex + 1} of ${frameCount}: ${currentFrame.title}`}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
