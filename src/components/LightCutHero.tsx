"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, RotateCw } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  type KeyboardEvent,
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
  const [sweepKey, setSweepKey] = useState(0);
  const [hasFinePointer, setHasFinePointer] = useState(false);

  // Single responsive media source per frame so mobile never preloads a second crop
  const frames = useMemo<HeroFrame[]>(() => {
    return projects
      .map((project) => {
        const source = project.heroStill?.asset ? project.heroStill : project.coverImage;
        if (!source?.asset) return null;
        const src = buildResponsiveImageUrl(source, 1600, 1000);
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
  const hasRealMedia = frameCount > 0;
  const safeIndex = hasRealMedia ? activeIndex % frameCount : 0;
  const currentFrame = hasRealMedia ? frames[safeIndex] : null;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setHasFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Subtle pointer response scoped strictly to the media stage on desktop fine pointers
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 120, damping: 26, mass: 0.65 });
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 26, mass: 0.65 });

  const cutShiftX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const cutShiftY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const plateShiftX = useTransform(smoothX, [-1, 1], [10, -10]);

  const handleStagePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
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

  const handleStagePointerLeave = useCallback(() => {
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

  const replaySweep = useCallback(() => {
    if (prefersReducedMotion) return;
    setSweepKey((prev) => prev + 1);
  }, [prefersReducedMotion]);

  const enableMotion = !prefersReducedMotion;

  return (
    <section
      aria-label="Story Zenic"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
    >
      <div className="mx-auto max-w-6xl px-4 pt-7 pb-10 sm:px-6 sm:pt-11 sm:pb-14 lg:px-8 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Left 5-column editorial text block — visible from first paint */}
          <div className="lg:col-span-5">
            <h1 className="font-display text-balance text-[2.25rem] leading-[1.03] font-semibold tracking-[-0.04em] text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem]">
              The cut makes the story.
            </h1>

            <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-[var(--text-secondary)] sm:mt-5 sm:text-lg">
              Video editing and motion design for creators and brands.
            </p>

            {/* Primary CTA never points to an empty portfolio grid */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-8">
              <Link
                href={hasRealMedia ? "/portfolio" : "/services"}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[var(--brand-yellow)] px-5 py-3 text-sm font-semibold text-[var(--brand-ink)] transition-colors hover:bg-[var(--brand-yellow-hover)]"
              >
                {hasRealMedia ? "View selected work" : "Explore services"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center text-sm font-medium text-[var(--text-secondary)] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[var(--text-primary)] hover:decoration-[var(--brand-yellow)]"
              >
                Start a project
              </Link>
            </div>
          </div>

          {/* Right 7-column framed cinematic media stage */}
          <div className="lg:col-span-7">
            <div
              onPointerMove={handleStagePointerMove}
              onPointerLeave={handleStagePointerLeave}
              className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/12 bg-[#060709] shadow-[0_28px_70px_-28px_rgba(0,0,0,0.9)]"
            >
              {currentFrame ? (
                /* Populated state: approved project still framed inside the stage */
                <>
                  <AnimatePresence mode="sync" initial={false}>
                    <motion.div
                      key={currentFrame.id}
                      initial={enableMotion ? { opacity: 0, scale: 1.02 } : { opacity: 1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={
                        enableMotion
                          ? { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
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
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        style={{ objectPosition: currentFrame.objectPosition }}
                        className="object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Single angled edge light cut + shadow falloff */}
                  <motion.div
                    aria-hidden="true"
                    style={
                      enableMotion && hasFinePointer
                        ? { x: cutShiftX, y: cutShiftY }
                        : undefined
                    }
                    className="pointer-events-none absolute inset-0 z-10"
                  >
                    <div
                      className="absolute -top-1/4 -right-12 h-[150%] w-[36%] -rotate-[19deg] mix-blend-screen"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent 0%, rgb(var(--brand-yellow-rgb) / 0.08) 42%, rgb(var(--brand-yellow-rgb) / 0.48) 54%, rgb(var(--brand-yellow-rgb) / 0.06) 72%, transparent 100%)",
                      }}
                    />
                  </motion.div>

                  {/* Grounded bottom shadow for caption & controls legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 0%, rgba(6,7,9,0.88) 100%)",
                    }}
                  />

                  {/* Case-study link & compact Prev/Next controls (only for 2+ real frames) */}
                  <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-3 p-4 sm:p-5">
                    <Link
                      href={`/portfolio/${currentFrame.slug}`}
                      className="group min-w-0"
                    >
                      <span className="block text-[11px] font-medium tracking-[0.14em] text-[var(--brand-yellow)] uppercase">
                        {currentFrame.categoryLabel}
                      </span>
                      <span className="mt-0.5 inline-flex max-w-full items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors group-hover:text-[var(--brand-yellow)] sm:text-base">
                        <span className="truncate">{currentFrame.title}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </span>
                    </Link>

                    {frameCount > 1 && (
                      <div
                        role="toolbar"
                        aria-label="Project frame controls"
                        onKeyDown={handleToolbarKeyDown}
                        className="flex shrink-0 items-center gap-1.5"
                      >
                        <button
                          type="button"
                          onClick={goPrev}
                          aria-label="Previous project"
                          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 bg-[#090b0e]/85 text-[var(--text-primary)] backdrop-blur-sm transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)]"
                        >
                          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={goNext}
                          aria-label="Next project"
                          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 bg-[#090b0e]/85 text-[var(--text-primary)] backdrop-blur-sm transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)]"
                        >
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}

                    <span className="sr-only" aria-live="polite">
                      {`Showing ${currentFrame.title}`}
                    </span>
                  </div>
                </>
              ) : (
                /* Art-only state: original sculptural Film Gate & Light Cut plate */
                <div className="relative h-full w-full select-none">
                  {/* Deep matte recessed cinema gate chamber */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(90% 85% at 72% 24%, #151922 0%, #090b0e 58%, #050608 100%)",
                    }}
                  />

                  {/* Sculpted inner matte plane with rich shadow silhouette */}
                  <motion.div
                    aria-hidden="true"
                    style={
                      enableMotion && hasFinePointer
                        ? { x: plateShiftX }
                        : undefined
                    }
                    className="pointer-events-none absolute inset-[10%] overflow-hidden rounded-[4px] border border-white/[0.07] bg-[#0b0d12] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_24px_48px_rgba(0,0,0,0.8)]"
                  >
                    {/* Left matte shutter plate */}
                    <div
                      className="absolute inset-y-0 left-0 w-[64%] bg-[#07080b]"
                      style={{
                        clipPath: "polygon(0 0, 100% 0, 62% 100%, 0 100%)",
                      }}
                    />

                    {/* Right matte shutter plate casting hard gate shadow */}
                    <div
                      className="absolute inset-y-0 right-0 w-[44%] bg-[#06070a]"
                      style={{
                        clipPath: "polygon(42% 0, 100% 0, 100% 100%, 4% 100%)",
                      }}
                    />

                    {/* Subtle tonal light spill inside the exposed diagonal aperture */}
                    <div
                      className="absolute inset-0"
                      style={{
                        clipPath: "polygon(64% 0, 74% 0, 42% 100%, 30% 100%)",
                        background:
                          "linear-gradient(195deg, rgb(var(--brand-yellow-rgb) / 0.26) 0%, rgb(var(--brand-yellow-rgb) / 0.08) 54%, transparent 92%)",
                      }}
                    />
                  </motion.div>

                  {/* Single focused angled yellow Light Cut cropping across the gate edge */}
                  <motion.div
                    key={sweepKey}
                    aria-hidden="true"
                    initial={
                      enableMotion
                        ? { x: -64, opacity: 0.25 }
                        : { x: 0, opacity: 1 }
                    }
                    animate={{ x: 0, opacity: 1 }}
                    transition={
                      enableMotion
                        ? { duration: 1.0, ease: [0.22, 1, 0.36, 1] }
                        : { duration: 0 }
                    }
                    className="pointer-events-none absolute inset-0 z-10"
                  >
                    <motion.div
                      style={
                        enableMotion && hasFinePointer
                          ? { x: cutShiftX, y: cutShiftY }
                          : undefined
                      }
                      className="relative h-full w-full"
                    >
                      {/* Primary crisp angled yellow blade */}
                      <div
                        className="absolute -top-[18%] left-[56%] h-[138%] w-[2px] origin-top rotate-[22deg]"
                        style={{
                          background:
                            "linear-gradient(180deg, rgb(var(--brand-yellow-rgb) / 0.98) 0%, rgb(var(--brand-yellow-rgb) / 0.85) 58%, rgb(var(--brand-yellow-rgb) / 0.06) 100%)",
                          boxShadow:
                            "0 0 18px 2px rgb(var(--brand-yellow-rgb) / 0.45)",
                        }}
                      />

                      {/* Controlled directional falloff wedge behind the cut edge */}
                      <div
                        className="absolute -top-[18%] left-[56%] h-[138%] w-[34%] origin-top rotate-[22deg] mix-blend-screen"
                        style={{
                          background:
                            "linear-gradient(90deg, rgb(var(--brand-yellow-rgb) / 0.34) 0%, rgb(var(--brand-yellow-rgb) / 0.1) 34%, transparent 100%)",
                        }}
                      />

                      {/* Tight optical rim reflection where the light hits the upper frame edge */}
                      <div
                        className="absolute top-0 left-[44%] h-px w-[34%]"
                        style={{
                          background:
                            "linear-gradient(90deg, transparent 0%, rgb(var(--brand-yellow-rgb) / 0.9) 38%, transparent 100%)",
                        }}
                      />
                    </motion.div>
                  </motion.div>

                  {/* Film-gate corner registration marks (minimal, architectural) */}
                  <div aria-hidden="true" className="pointer-events-none absolute inset-4 z-10">
                    <span className="absolute top-0 left-0 h-3 w-3 border-t border-l border-white/20" />
                    <span className="absolute top-0 right-0 h-3 w-3 border-t border-r border-white/20" />
                    <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-white/20" />
                  </div>

                  {/* Intentional replay control for mobile tap & keyboard interaction */}
                  {enableMotion && (
                    <div className="absolute right-3.5 bottom-3.5 z-20">
                      <button
                        type="button"
                        onClick={replaySweep}
                        aria-label="Replay light cut animation"
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-white/15 bg-[#090b0e]/85 px-3 py-2 text-xs font-medium text-[var(--text-secondary)] backdrop-blur-sm transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)]"
                      >
                        <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay cut</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
