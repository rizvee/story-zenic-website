"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { type PointerEvent, useCallback, useEffect, useRef, useState } from "react";
import type { ProjectSummary } from "@/sanity/lib/types";

interface LightCutHeroProps {
  projects: ProjectSummary[];
}

/**
 * Desktop sculpted 3D monolith geometry (viewBox 0 0 1440 700).
 * Continuous 3-step silhouettes with explicit top bevel risers and inner walls
 * opening into a clean V below the centered white copy.
 */
const D_LEFT_FACE =
  "M 0 230 H 196 V 375 H 386 V 515 H 584 V 700 H 0 Z";
const D_LEFT_BEVELS = [
  "M 0 230 H 196 L 188 242 H 0 Z",
  "M 196 375 H 386 L 378 387 H 188 Z",
  "M 386 515 H 584 L 576 527 H 378 Z",
];
const D_LEFT_WALLS = [
  "M 196 230 L 188 242 V 387 L 196 375 Z",
  "M 386 375 L 378 387 V 527 L 386 515 Z",
  "M 584 515 L 576 527 V 700 H 584 Z",
];
const D_LEFT_RIM = "M 0 230 H 196 V 375 H 386 V 515 H 584 V 700";

const D_RIGHT_FACE =
  "M 1440 230 H 1244 V 375 H 1054 V 515 H 856 V 700 H 1440 Z";
const D_RIGHT_BEVELS = [
  "M 1440 230 H 1244 L 1252 242 H 1440 Z",
  "M 1244 375 H 1054 L 1062 387 H 1252 Z",
  "M 1054 515 H 856 L 864 527 H 1062 Z",
];
const D_RIGHT_WALLS = [
  "M 1244 230 L 1252 242 V 387 L 1244 375 Z",
  "M 1054 375 L 1062 387 V 527 L 1054 515 Z",
  "M 856 515 L 864 527 V 700 H 856 Z",
];
const D_RIGHT_RIM = "M 1440 230 H 1244 V 375 H 1054 V 515 H 856 V 700";

/**
 * Mobile sculpted 3D monolith geometry (viewBox 0 0 390 480).
 * Keeps headline, white pill CTA, and sculpted stepped V together inside
 * 360-390px mobile browser viewports with zero oversized black gap.
 */
const M_LEFT_FACE =
  "M 0 245 H 58 V 322 H 116 V 398 H 170 V 480 H 0 Z";
const M_LEFT_BEVELS = [
  "M 0 245 H 58 L 53 254 H 0 Z",
  "M 58 322 H 116 L 111 331 H 53 Z",
  "M 116 398 H 170 L 165 407 H 111 Z",
];
const M_LEFT_WALLS = [
  "M 58 245 L 53 254 V 331 L 58 322 Z",
  "M 116 322 L 111 331 V 407 L 116 398 Z",
  "M 170 398 L 165 407 V 480 H 170 Z",
];
const M_LEFT_RIM = "M 0 245 H 58 V 322 H 116 V 398 H 170 V 480";

const M_RIGHT_FACE =
  "M 390 245 H 332 V 322 H 274 V 398 H 220 V 480 H 390 Z";
const M_RIGHT_BEVELS = [
  "M 390 245 H 332 L 337 254 H 390 Z",
  "M 332 322 H 274 L 279 331 H 337 Z",
  "M 274 398 H 220 L 225 407 H 279 Z",
];
const M_RIGHT_WALLS = [
  "M 332 245 L 337 254 V 331 L 332 322 Z",
  "M 274 322 L 279 331 V 407 L 274 398 Z",
  "M 220 398 L 225 407 V 480 H 220 Z",
];
const M_RIGHT_RIM = "M 390 245 H 332 V 322 H 274 V 398 H 220 V 480";

export function LightCutHero({ projects }: LightCutHeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const [isDesktopViewport, setIsDesktopViewport] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [touchPressed, setTouchPressed] = useState(false);
  const stageRectRef = useRef<DOMRect | null>(null);

  const hasPublishedWork = projects.length > 0;
  const ctaHref = hasPublishedWork ? "#selected-work" : "/services";
  const ctaLabel = hasPublishedWork ? "Explore selected work" : "Explore services";

  useEffect(() => {
    const pointerMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const desktopMq = window.matchMedia("(min-width: 768px)");
    const update = () => {
      setMounted(true);
      setHasFinePointer(pointerMq.matches);
      setIsDesktopViewport(desktopMq.matches);
      stageRectRef.current = null;
    };
    const clearCachedRect = () => {
      stageRectRef.current = null;
    };
    update();
    pointerMq.addEventListener("change", update);
    desktopMq.addEventListener("change", update);
    window.addEventListener("resize", clearCachedRect, { passive: true });
    return () => {
      pointerMq.removeEventListener("change", update);
      desktopMq.removeEventListener("change", update);
      window.removeEventListener("resize", clearCachedRect);
    };
  }, []);

  // Desktop fine-pointer local edge highlight shift (cached bounds, zero per-event layout reads)
  const rawX = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 95, damping: 24, mass: 0.75 });
  const edgeHighlightX = useTransform(smoothX, [-1, 1], [-18, 18]);

  const handleStagePointerEnter = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (!hasFinePointer || prefersReducedMotion) return;
      stageRectRef.current = event.currentTarget.getBoundingClientRect();
    },
    [hasFinePointer, prefersReducedMotion]
  );

  const handleStagePointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (!hasFinePointer || prefersReducedMotion) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("a, button")) {
        rawX.set(0);
        return;
      }
      const rect =
        stageRectRef.current ??
        (stageRectRef.current = event.currentTarget.getBoundingClientRect());
      if (!rect.width) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      rawX.set(Math.max(-1, Math.min(1, nx)));
    },
    [hasFinePointer, prefersReducedMotion, rawX]
  );

  const handleStagePointerLeave = useCallback(() => {
    rawX.set(0);
    stageRectRef.current = null;
    setTouchPressed(false);
  }, [rawX]);

  // Naturally scoped touch press response on decorative artwork (never blocks scroll or links)
  const handleArtworkPointerDown = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType !== "touch" || prefersReducedMotion) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("a, button")) return;
      setTouchPressed(true);
    },
    [prefersReducedMotion]
  );

  const handleArtworkPointerUp = useCallback(() => {
    setTouchPressed(false);
  }, []);

  const animateMotion = mounted && !prefersReducedMotion;

  return (
    <section
      aria-label="Story Zenic"
      onPointerEnter={handleStagePointerEnter}
      onPointerMove={handleStagePointerMove}
      onPointerLeave={handleStagePointerLeave}
      onPointerDown={handleArtworkPointerDown}
      onPointerUp={handleArtworkPointerUp}
      onPointerCancel={handleArtworkPointerUp}
      className="relative isolate flex min-h-[460px] items-start justify-center overflow-hidden border-b border-[var(--border-subtle)] bg-[#020305] sm:min-h-[540px] md:min-h-[660px] md:items-center lg:min-h-[700px]"
    >
      {/* Pure pitch-black center — zero glow behind the headline */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 bg-[#020305]" />

      {/* Sculpted 3D Matte-Graphite Stepped Monoliths + Restrained Edge Sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      >
        {/* DESKTOP MONOLITHS (md+) */}
        <svg
          viewBox="0 0 1440 700"
          preserveAspectRatio="none"
          className="hidden h-full w-full md:block"
        >
          <defs>
            <linearGradient id="sz-d-face-l" x1="1" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#1B1F29" />
              <stop offset="35%" stopColor="#11141B" />
              <stop offset="75%" stopColor="#080A0E" />
              <stop offset="100%" stopColor="#040507" />
            </linearGradient>
            <linearGradient id="sz-d-face-r" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#1B1F29" />
              <stop offset="35%" stopColor="#11141B" />
              <stop offset="75%" stopColor="#080A0E" />
              <stop offset="100%" stopColor="#040507" />
            </linearGradient>

            <linearGradient id="sz-d-bevel-l" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0%" stopColor="#2D323E" />
              <stop offset="50%" stopColor="#1B1F28" />
              <stop offset="100%" stopColor="#10131A" />
            </linearGradient>
            <linearGradient id="sz-d-bevel-r" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#2D323E" />
              <stop offset="50%" stopColor="#1B1F28" />
              <stop offset="100%" stopColor="#10131A" />
            </linearGradient>

            <linearGradient id="sz-d-wall" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="rgba(255, 243, 62, 0.16)" />
              <stop offset="45%" stopColor="rgba(226, 232, 244, 0.1)" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0.03)" />
            </linearGradient>

            <linearGradient id="sz-d-rim-l" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.14)" />
              <stop offset="54%" stopColor="rgba(255,255,255,0.3)" />
              <stop offset="84%" stopColor="rgba(255,243,62,0.58)" />
              <stop offset="100%" stopColor="rgba(255,243,62,0.18)" />
            </linearGradient>
            <linearGradient id="sz-d-rim-r" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.14)" />
              <stop offset="54%" stopColor="rgba(255,255,255,0.3)" />
              <stop offset="84%" stopColor="rgba(255,243,62,0.58)" />
              <stop offset="100%" stopColor="rgba(255,243,62,0.18)" />
            </linearGradient>

            <linearGradient id="sz-d-sheen-l" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(255,243,62,0.15)" />
              <stop offset="55%" stopColor="#FFF33E" />
              <stop offset="88%" stopColor="#F5F8FF" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
            </linearGradient>
            <linearGradient id="sz-d-sheen-r" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,243,62,0.15)" />
              <stop offset="55%" stopColor="#FFF33E" />
              <stop offset="88%" stopColor="#F5F8FF" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
            </linearGradient>
          </defs>

          <path d={D_LEFT_FACE} fill="url(#sz-d-face-l)" />
          {D_LEFT_BEVELS.map((d, idx) => (
            <path key={`dlb-${idx}`} d={d} fill="url(#sz-d-bevel-l)" />
          ))}
          {D_LEFT_WALLS.map((d, idx) => (
            <path key={`dlw-${idx}`} d={d} fill="url(#sz-d-wall)" />
          ))}
          <path
            d={D_LEFT_RIM}
            fill="none"
            stroke="url(#sz-d-rim-l)"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />

          <path d={D_RIGHT_FACE} fill="url(#sz-d-face-r)" />
          {D_RIGHT_BEVELS.map((d, idx) => (
            <path key={`drb-${idx}`} d={d} fill="url(#sz-d-bevel-r)" />
          ))}
          {D_RIGHT_WALLS.map((d, idx) => (
            <path key={`drw-${idx}`} d={d} fill="url(#sz-d-wall)" />
          ))}
          <path
            d={D_RIGHT_RIM}
            fill="none"
            stroke="url(#sz-d-rim-r)"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />

          {/* Single restrained sheen along desktop stepped edges */}
          {animateMotion && isDesktopViewport && (
            <g>
              <motion.path
                d={D_LEFT_RIM}
                fill="none"
                stroke="url(#sz-d-sheen-l)"
                strokeWidth="2.2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0.16, pathOffset: 0, opacity: 0 }}
                animate={{
                  pathLength: [0.16, 0.26, 0.1],
                  pathOffset: [0, 0.68, 0.9],
                  opacity: [0, 0.95, 0.85, 0],
                }}
                transition={{
                  duration: 2.2,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
              <motion.path
                d={D_RIGHT_RIM}
                fill="none"
                stroke="url(#sz-d-sheen-r)"
                strokeWidth="2.2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0.16, pathOffset: 0, opacity: 0 }}
                animate={{
                  pathLength: [0.16, 0.26, 0.1],
                  pathOffset: [0, 0.68, 0.9],
                  opacity: [0, 0.95, 0.85, 0],
                }}
                transition={{
                  duration: 2.2,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </g>
          )}
        </svg>

        {/* MOBILE MONOLITHS (< md) */}
        <svg
          viewBox="0 0 390 480"
          preserveAspectRatio="none"
          className="h-full w-full md:hidden"
        >
          <defs>
            <linearGradient id="sz-m-face-l" x1="1" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#1C202B" />
              <stop offset="40%" stopColor="#11141B" />
              <stop offset="100%" stopColor="#040507" />
            </linearGradient>
            <linearGradient id="sz-m-face-r" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#1C202B" />
              <stop offset="40%" stopColor="#11141B" />
              <stop offset="100%" stopColor="#040507" />
            </linearGradient>
            <linearGradient id="sz-m-bevel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2A2F3C" />
              <stop offset="100%" stopColor="#141820" />
            </linearGradient>
            <linearGradient id="sz-m-wall" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="rgba(255, 243, 62, 0.2)" />
              <stop offset="48%" stopColor="rgba(226, 232, 244, 0.12)" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0.04)" />
            </linearGradient>
            <linearGradient id="sz-m-rim-l" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.16)" />
              <stop offset="72%" stopColor="rgba(255,243,62,0.62)" />
              <stop offset="100%" stopColor="rgba(255,243,62,0.22)" />
            </linearGradient>
            <linearGradient id="sz-m-rim-r" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.16)" />
              <stop offset="72%" stopColor="rgba(255,243,62,0.62)" />
              <stop offset="100%" stopColor="rgba(255,243,62,0.22)" />
            </linearGradient>
          </defs>

          <path d={M_LEFT_FACE} fill="url(#sz-m-face-l)" />
          {M_LEFT_BEVELS.map((d, idx) => (
            <path key={`mlb-${idx}`} d={d} fill="url(#sz-m-bevel)" />
          ))}
          {M_LEFT_WALLS.map((d, idx) => (
            <path key={`mlw-${idx}`} d={d} fill="url(#sz-m-wall)" />
          ))}
          <path
            d={M_LEFT_RIM}
            fill="none"
            stroke="url(#sz-m-rim-l)"
            strokeWidth={touchPressed ? "2" : "1.25"}
            vectorEffect="non-scaling-stroke"
          />

          <path d={M_RIGHT_FACE} fill="url(#sz-m-face-r)" />
          {M_RIGHT_BEVELS.map((d, idx) => (
            <path key={`mrb-${idx}`} d={d} fill="url(#sz-m-bevel)" />
          ))}
          {M_RIGHT_WALLS.map((d, idx) => (
            <path key={`mrw-${idx}`} d={d} fill="url(#sz-m-wall)" />
          ))}
          <path
            d={M_RIGHT_RIM}
            fill="none"
            stroke="url(#sz-m-rim-r)"
            strokeWidth={touchPressed ? "2" : "1.25"}
            vectorEffect="non-scaling-stroke"
          />

          {/* Single restrained sheen along mobile stepped edges */}
          {animateMotion && !isDesktopViewport && (
            <g>
              <motion.path
                d={M_LEFT_RIM}
                fill="none"
                stroke="#FFF33E"
                strokeWidth="2.2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0.2, pathOffset: 0, opacity: 0 }}
                animate={{
                  pathLength: [0.2, 0.3, 0.12],
                  pathOffset: [0, 0.66, 0.88],
                  opacity: [0, 0.95, 0.85, 0],
                }}
                transition={{
                  duration: 2.1,
                  delay: 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
              <motion.path
                d={M_RIGHT_RIM}
                fill="none"
                stroke="#FFF33E"
                strokeWidth="2.2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0.2, pathOffset: 0, opacity: 0 }}
                animate={{
                  pathLength: [0.2, 0.3, 0.12],
                  pathOffset: [0, 0.66, 0.88],
                  opacity: [0, 0.95, 0.85, 0],
                }}
                transition={{
                  duration: 2.1,
                  delay: 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </g>
          )}
        </svg>

        {/* Local desktop fine-pointer edge highlight reflection on step shoulders */}
        {animateMotion && hasFinePointer && isDesktopViewport && (
          <motion.div
            style={{ x: edgeHighlightX }}
            className="pointer-events-none absolute inset-0"
          >
            <div
              className="absolute top-[53.5%] left-[13%] h-[1.5px] w-[14%] opacity-75"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgb(var(--brand-yellow-rgb) / 0.85), rgba(245,248,255,0.85), transparent)",
              }}
            />
            <div
              className="absolute top-[53.5%] right-[13%] h-[1.5px] w-[14%] opacity-75"
              style={{
                background:
                  "linear-gradient(270deg, transparent, rgb(var(--brand-yellow-rgb) / 0.85), rgba(245,248,255,0.85), transparent)",
              }}
            />
          </motion.div>
        )}
      </div>

      {/* Centered Editorial Copy & Single White Pill CTA — crisp from first paint */}
      <div className="relative z-20 mx-auto flex w-full max-w-3xl flex-col items-center px-4 pt-8 pb-36 text-center sm:px-8 sm:pt-12 sm:pb-44 md:pt-12 md:pb-44 lg:pt-14 lg:pb-48">
        <motion.h1
          initial={false}
          animate={animateMotion ? { y: [10, 0] } : { y: 0 }}
          transition={
            animateMotion
              ? { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
              : { duration: 0 }
          }
          className="font-display text-balance text-[2rem] leading-[1.04] font-semibold tracking-[-0.04em] text-[#F5F6F8] sm:text-5xl lg:text-[4.15rem]"
        >
          Video editing and motion design.
        </motion.h1>

        <p className="mt-3.5 max-w-lg text-balance text-[0.95rem] leading-relaxed text-[#A8B1BF] sm:mt-5 sm:text-lg">
          For creators and brands, from long-form edits to short-form cuts.
        </p>

        <div className="mt-6 sm:mt-8">
          {hasPublishedWork ? (
            <a
              href={ctaHref}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#F5F6F8] px-7 py-3.5 text-sm font-semibold text-[#050608] shadow-[0_0_24px_rgba(255,255,255,0.14)] transition-colors hover:bg-white"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <Link
              href={ctaHref}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#F5F6F8] px-7 py-3.5 text-sm font-semibold text-[#050608] shadow-[0_0_24px_rgba(255,255,255,0.14)] transition-colors hover:bg-white"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
