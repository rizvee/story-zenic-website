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
  desktopSrc: string;
  mobileSrc: string;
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

  const frames = useMemo<HeroFrame[]>(() => {
    return projects
      .map((project) => {
        const source = project.heroStill?.asset ? project.heroStill : project.coverImage;
        if (!source?.asset) return null;
        const desktopSrc = buildResponsiveImageUrl(source, 1920, 1080);
        const mobileSrc = buildResponsiveImageUrl(source, 900, 1125);
        if (!desktopSrc || !mobileSrc) return null;

        const fx = source.hotspot ? Math.round(source.hotspot.x * 100) : 50;
        const fy = source.hotspot ? Math.round(source.hotspot.y * 100) : 50;

        return {
          id: project._id,
          title: project.title,
          slug: project.slug,
          categoryLabel: CATEGORY_LABELS[project.category] ?? project.category,
          desktopSrc,
          mobileSrc,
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

  // Fine-pointer spring motion values (zero React re-renders on pointer move)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 115, damping: 24, mass: 0.65 });
  const smoothY = useSpring(rawY, { stiffness: 115, damping: 24, mass: 0.65 });

  const beamX = useTransform(smoothX, [-1, 1], [-44, 44]);
  const beamY = useTransform(smoothY, [-1, 1], [-20, 20]);
  const beamRotate = useTransform(smoothX, [-1, 1], [-22, -14]);
  const leakX = useTransform(smoothX, [-1, 1], [24, -24]);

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

  // Mobile/touch tap on open hero canvas cycles frames when 2+ frames exist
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

  const enableInteractiveMotion = !prefersReducedMotion;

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
      {/* Layer 0: Near-black graphite base + subtle ambient gradient driven by --brand-yellow-rgb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(80% 60% at 78% 18%, rgb(var(--brand-yellow-rgb) / 0.14) 0%, rgba(18, 21, 26, 0.45) 48%, rgba(11, 13, 16, 1) 100%)",
        }}
      />

      {/* Layer 1: Authentic project still(s) OR static abstract light composition when no stills exist */}
      {currentFrame ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={currentFrame.id}
              initial={enableInteractiveMotion ? { opacity: 0, scale: 1.03 } : { opacity: 1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={enableInteractiveMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={
                enableInteractiveMotion
                  ? { duration: 0.48, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 0 }
              }
              className="absolute inset-0"
            >
              {/* Mobile crop (< md) */}
              <Image
                src={currentFrame.mobileSrc}
                alt={currentFrame.alt}
                fill
                priority={safeIndex === 0}
                fetchPriority={safeIndex === 0 ? "high" : "auto"}
                sizes="100vw"
                style={{ objectPosition: currentFrame.objectPosition }}
                className="object-cover opacity-65 md:hidden"
              />
              {/* Desktop crop (>= md) */}
              <Image
                src={currentFrame.desktopSrc}
                alt={currentFrame.alt}
                fill
                priority={safeIndex === 0}
                fetchPriority={safeIndex === 0 ? "high" : "auto"}
                sizes="100vw"
                style={{ objectPosition: currentFrame.objectPosition }}
                className="hidden object-cover opacity-65 md:block"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      ) : (
        /* Static abstract film-light geometry when no cleared project stills are published */
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          <div
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "linear-gradient(122deg, transparent 22%, rgb(var(--brand-yellow-rgb) / 0.09) 46%, rgb(var(--brand-yellow-rgb) / 0.22) 50%, rgb(var(--brand-yellow-rgb) / 0.06) 56%, transparent 74%)",
            }}
          />
          <div
            className="absolute -right-24 top-1/4 h-72 w-72 rounded-full opacity-25 md:h-[28rem] md:w-[28rem]"
            style={{
              background:
                "radial-gradient(circle, rgb(var(--brand-yellow-rgb) / 0.42) 0%, rgb(var(--brand-yellow-rgb) / 0.08) 45%, transparent 72%)",
            }}
          />
        </div>
      )}

      {/* Layer 2: Directional yellow sunray + anamorphic film light leak (GPU-composited only) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
        <motion.div
          style={
            enableInteractiveMotion && hasFinePointer
              ? { x: beamX, y: beamY, rotate: beamRotate }
              : { rotate: -18 }
          }
          className="absolute -top-1/3 left-[38%] h-[175%] w-[46%] min-w-[220px] max-w-[520px] origin-center mix-blend-screen md:left-[52%]"
        >
          <div
            className="h-full w-full"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgb(var(--brand-yellow-rgb) / 0.08) 28%, rgb(var(--brand-yellow-rgb) / 0.34) 50%, rgb(var(--brand-yellow-rgb) / 0.16) 64%, transparent 100%)",
            }}
          />
        </motion.div>

        <motion.div
          style={enableInteractiveMotion && hasFinePointer ? { x: leakX } : undefined}
          className="absolute -bottom-24 right-[-10%] h-72 w-[75%] max-w-xl mix-blend-screen md:h-96"
        >
          <div
            className="h-full w-full"
            style={{
              background:
                "radial-gradient(60% 60% at 65% 55%, rgb(var(--brand-yellow-rgb) / 0.24) 0%, rgb(var(--brand-yellow-rgb) / 0.06) 52%, transparent 78%)",
            }}
          />
        </motion.div>
      </div>

      {/* Layer 3: Contrast scrim + first-paint visible copy & CTAs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[25]"
        style={{
          background:
            "linear-gradient(180deg, rgba(11,13,16,0.58) 0%, rgba(11,13,16,0.74) 52%, rgba(11,13,16,0.94) 100%)",
        }}
      />

      <div className="relative z-30 mx-auto flex min-h-[78svh] max-w-6xl flex-col justify-between px-4 py-14 sm:px-6 sm:py-20 md:min-h-[82svh] lg:px-8 lg:py-24">
        <div className="my-auto max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
            Story Zenic
          </p>

          {/* Visible immediately on first paint — never gated on JS */}
          <h1 className="font-display mt-4 text-balance text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            Video editing and motion design for creators and brands.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            Watch selected work, see what goes into each project, and send a brief when you are ready to start.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/portfolio"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[var(--brand-yellow)] px-6 py-3 text-sm font-semibold text-[var(--brand-ink)] transition-colors hover:bg-[var(--brand-yellow-hover)]"
            >
              View selected work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)]/80 px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)]"
            >
              Start a project
            </Link>
          </div>
        </div>

        {/* Bottom bar: frame caption + controls (omitted when 0 or 1 frame) */}
        {currentFrame && (
          <div className="mt-10 flex flex-col gap-4 border-t border-[var(--border-subtle)]/80 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-xs font-medium tracking-[0.14em] text-[var(--text-muted)] uppercase">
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
