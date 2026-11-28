"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, RotateCw } from "lucide-react";
import Link from "next/link";
import { type PointerEvent, useCallback, useEffect, useRef, useState } from "react";
import type { ProjectSummary } from "@/sanity/lib/types";

interface LightCutHeroProps {
  projects: ProjectSummary[];
}

/**
 * Desktop architectural monolith geometry (viewBox 0 0 1440 700).
 * Each side has:
 *  - Main matte-graphite front face (continuous 3-step silhouette, zero seams)
 *  - Top beveled riser planes (distinct 3D plane change catching the low-V key light)
 *  - Inner vertical wall planes (angled toward the central V light source)
 *  - Continuous perimeter rim path for the coordinated inward light sweep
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
 * Mobile-specific art-directed monolith geometry (viewBox 0 0 390 600).
 * Keeps the upper copy and white pill CTA in open pitch-black space while
 * placing unmistakable sculpted 3-step silhouettes and low-V light in the first fold.
 */
const M_LEFT_FACE =
  "M 0 355 H 56 V 440 H 112 V 518 H 168 V 600 H 0 Z";
const M_LEFT_BEVELS = [
  "M 0 355 H 56 L 51 364 H 0 Z",
  "M 56 440 H 112 L 107 449 H 51 Z",
  "M 112 518 H 168 L 163 527 H 107 Z",
];
const M_LEFT_WALLS = [
  "M 56 355 L 51 364 V 449 L 56 440 Z",
  "M 112 440 L 107 449 V 527 L 112 518 Z",
  "M 168 518 L 163 527 V 600 H 168 Z",
];
const M_LEFT_RIM = "M 0 355 H 56 V 440 H 112 V 518 H 168 V 600";

const M_RIGHT_FACE =
  "M 390 355 H 334 V 440 H 278 V 518 H 222 V 600 H 390 Z";
const M_RIGHT_BEVELS = [
  "M 390 355 H 334 L 339 364 H 390 Z",
  "M 334 440 H 278 L 283 449 H 339 Z",
  "M 278 518 H 222 L 227 527 H 283 Z",
];
const M_RIGHT_WALLS = [
  "M 334 355 L 339 364 V 449 L 334 440 Z",
  "M 278 440 L 283 449 V 527 L 278 518 Z",
  "M 222 518 L 227 527 V 600 H 222 Z",
];
const M_RIGHT_RIM = "M 390 355 H 334 V 440 H 278 V 518 H 222 V 600";

export function LightCutHero({ projects }: LightCutHeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const [isDesktopViewport, setIsDesktopViewport] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [sequenceKey, setSequenceKey] = useState(0);
  const stageRectRef = useRef<DOMRect | null>(null);

  const hasClearedProjects = projects.length > 0;
  const ctaHref = hasClearedProjects ? "/portfolio" : "/services";
  const ctaLabel = hasClearedProjects ? "Explore selected work" : "Explore services";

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

  // Desktop fine-pointer light response — cached stage bounds avoid per-event layout reads
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 95, damping: 24, mass: 0.75 });
  const smoothY = useSpring(rawY, { stiffness: 95, damping: 24, mass: 0.75 });

  const rayRotateLeft = useTransform(smoothX, [-1, 1], [-34, -22]);
  const rayRotateRight = useTransform(smoothX, [-1, 1], [22, 34]);
  const leakShiftX = useTransform(smoothX, [-1, 1], [-28, 28]);
  const leakShiftY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const bounceShiftX = useTransform(smoothX, [-1, 1], [-22, 22]);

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
      // Do not trigger light drift while interacting with links or buttons
      if (target?.closest("a, button")) {
        rawX.set(0);
        rawY.set(0);
        return;
      }
      const rect =
        stageRectRef.current ??
        (stageRectRef.current = event.currentTarget.getBoundingClientRect());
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
    stageRectRef.current = null;
  }, [rawX, rawY]);

  const handleReplay = useCallback(() => {
    if (prefersReducedMotion) return;
    setSequenceKey((prev) => prev + 1);
  }, [prefersReducedMotion]);

  const animateMotion = mounted && !prefersReducedMotion;

  return (
    <section
      aria-label="Story Zenic"
      onPointerEnter={handleStagePointerEnter}
      onPointerMove={handleStagePointerMove}
      onPointerLeave={handleStagePointerLeave}
      className="relative isolate flex min-h-[600px] items-start justify-center overflow-hidden border-b border-[var(--border-subtle)] bg-[#020305] sm:min-h-[660px] md:items-center lg:min-h-[700px]"
    >
      {/* Layer 0: Pitch-black architectural canvas — zero glow behind the headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(64% 48% at 50% 100%, rgba(16, 19, 26, 0.72) 0%, #030406 58%, #020305 100%)",
        }}
      />

      {/* Layer 1: Sculpted 3D Matte-Graphite Stepped Monoliths + Rim Light Sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      >
        {/* DESKTOP ART-DIRECTED MONOLITHS (md+) */}
        <svg
          viewBox="0 0 1440 700"
          preserveAspectRatio="none"
          className="hidden h-full w-full md:block"
        >
          <defs>
            {/* Matte graphite front faces with faint bounce toward the central V */}
            <linearGradient id="sz-d-face-l" x1="1" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#1D212B" />
              <stop offset="32%" stopColor="#12151C" />
              <stop offset="72%" stopColor="#090B0F" />
              <stop offset="100%" stopColor="#040507" />
            </linearGradient>
            <linearGradient id="sz-d-face-r" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#1D212B" />
              <stop offset="32%" stopColor="#12151C" />
              <stop offset="72%" stopColor="#090B0F" />
              <stop offset="100%" stopColor="#040507" />
            </linearGradient>

            {/* Lit top bevel risers catching upward bounce from low in the V */}
            <linearGradient id="sz-d-bevel-l" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0%" stopColor="#323743" />
              <stop offset="45%" stopColor="#1F242E" />
              <stop offset="100%" stopColor="#12151C" />
            </linearGradient>
            <linearGradient id="sz-d-bevel-r" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#323743" />
              <stop offset="45%" stopColor="#1F242E" />
              <stop offset="100%" stopColor="#12151C" />
            </linearGradient>

            {/* Inner vertical walls facing the V key light */}
            <linearGradient id="sz-d-wall" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="rgba(255, 243, 62, 0.24)" />
              <stop offset="38%" stopColor="rgba(232, 238, 250, 0.14)" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0.04)" />
            </linearGradient>

            {/* Resting perimeter edge — hottest #FFF33E near lowest central V edges */}
            <linearGradient id="sz-d-rim-l" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.14)" />
              <stop offset="52%" stopColor="rgba(255,255,255,0.34)" />
              <stop offset="82%" stopColor="rgba(255,243,62,0.72)" />
              <stop offset="100%" stopColor="rgba(255,243,62,0.28)" />
            </linearGradient>
            <linearGradient id="sz-d-rim-r" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.14)" />
              <stop offset="52%" stopColor="rgba(255,255,255,0.34)" />
              <stop offset="82%" stopColor="rgba(255,243,62,0.72)" />
              <stop offset="100%" stopColor="rgba(255,243,62,0.28)" />
            </linearGradient>

            {/* Moving rim highlight gradient */}
            <linearGradient id="sz-d-sweep-l" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(255,243,62,0.2)" />
              <stop offset="55%" stopColor="#FFF33E" />
              <stop offset="88%" stopColor="#F5F8FF" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.15)" />
            </linearGradient>
            <linearGradient id="sz-d-sweep-r" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,243,62,0.2)" />
              <stop offset="55%" stopColor="#FFF33E" />
              <stop offset="88%" stopColor="#F5F8FF" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.15)" />
            </linearGradient>
          </defs>

          {/* Left monolith: face + top bevels + inner walls + resting rim */}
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

          {/* Right monolith: face + top bevels + inner walls + resting rim */}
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

          {/* Coordinated inward rim sweep — runs only on active desktop breakpoint */}
          {animateMotion && isDesktopViewport && (
            <g key={`d-rim-${sequenceKey}`}>
              <motion.path
                d={D_LEFT_RIM}
                fill="none"
                stroke="url(#sz-d-sweep-l)"
                strokeWidth="2.4"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0.18, pathOffset: 0, opacity: 0 }}
                animate={{
                  pathLength: [0.18, 0.3, 0.12],
                  pathOffset: [0, 0.66, 0.88],
                  opacity: [0, 1, 0.95, 0],
                }}
                transition={{
                  duration: 2.35,
                  delay: 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
              <motion.path
                d={D_RIGHT_RIM}
                fill="none"
                stroke="url(#sz-d-sweep-r)"
                strokeWidth="2.4"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0.18, pathOffset: 0, opacity: 0 }}
                animate={{
                  pathLength: [0.18, 0.3, 0.12],
                  pathOffset: [0, 0.66, 0.88],
                  opacity: [0, 1, 0.95, 0],
                }}
                transition={{
                  duration: 2.35,
                  delay: 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </g>
          )}
        </svg>

        {/* MOBILE ART-DIRECTED MONOLITHS (< md) */}
        <svg
          viewBox="0 0 390 600"
          preserveAspectRatio="none"
          className="h-full w-full md:hidden"
        >
          <defs>
            <linearGradient id="sz-m-face-l" x1="1" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#1E222D" />
              <stop offset="38%" stopColor="#12151C" />
              <stop offset="100%" stopColor="#050609" />
            </linearGradient>
            <linearGradient id="sz-m-face-r" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#1E222D" />
              <stop offset="38%" stopColor="#12151C" />
              <stop offset="100%" stopColor="#050609" />
            </linearGradient>
            <linearGradient id="sz-m-bevel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2B303D" />
              <stop offset="100%" stopColor="#151821" />
            </linearGradient>
            <linearGradient id="sz-m-wall" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="rgba(255, 243, 62, 0.28)" />
              <stop offset="45%" stopColor="rgba(232, 238, 250, 0.16)" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0.05)" />
            </linearGradient>
            <linearGradient id="sz-m-rim-l" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
              <stop offset="68%" stopColor="rgba(255,243,62,0.78)" />
              <stop offset="100%" stopColor="rgba(255,243,62,0.35)" />
            </linearGradient>
            <linearGradient id="sz-m-rim-r" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
              <stop offset="68%" stopColor="rgba(255,243,62,0.78)" />
              <stop offset="100%" stopColor="rgba(255,243,62,0.35)" />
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
            strokeWidth="1.25"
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
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />

          {animateMotion && !isDesktopViewport && (
            <g key={`m-rim-${sequenceKey}`}>
              <motion.path
                d={M_LEFT_RIM}
                fill="none"
                stroke="#FFF33E"
                strokeWidth="2.4"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0.22, pathOffset: 0, opacity: 0 }}
                animate={{
                  pathLength: [0.22, 0.34, 0.14],
                  pathOffset: [0, 0.64, 0.86],
                  opacity: [0, 1, 0.95, 0],
                }}
                transition={{
                  duration: 2.2,
                  delay: 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
              <motion.path
                d={M_RIGHT_RIM}
                fill="none"
                stroke="#FFF33E"
                strokeWidth="2.4"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0.22, pathOffset: 0, opacity: 0 }}
                animate={{
                  pathLength: [0.22, 0.34, 0.14],
                  pathOffset: [0, 0.64, 0.86],
                  opacity: [0, 1, 0.95, 0],
                }}
                transition={{
                  duration: 2.2,
                  delay: 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </g>
          )}
        </svg>
      </div>

      {/* Layer 2: Single Implied Low-V Key Light — Directional Grazing Sunrays + Narrow Optical Light Leak */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-[54%] overflow-hidden md:h-[62%]"
      >
        {/* Grazing directional sunray — left diagonal */}
        <motion.div
          key={`ray-l-${sequenceKey}`}
          initial={animateMotion ? { opacity: 0.18, scaleY: 0.82 } : false}
          animate={{ opacity: 0.72, scaleY: 1 }}
          transition={
            animateMotion
              ? { duration: 1.5, delay: 0.45, ease: [0.22, 1, 0.36, 1] }
              : { duration: 0 }
          }
          style={
            animateMotion && hasFinePointer
              ? { rotate: rayRotateLeft }
              : { rotate: -28 }
          }
          className="absolute bottom-[-16%] left-[48%] h-[118%] w-[26%] min-w-[110px] max-w-[300px] origin-bottom -translate-x-full mix-blend-screen"
        >
          <div
            className="h-full w-full"
            style={{
              background:
                "linear-gradient(0deg, rgb(var(--brand-yellow-rgb) / 0.26) 0%, rgb(var(--brand-yellow-rgb) / 0.1) 38%, rgba(245,248,255,0.03) 68%, transparent 100%)",
              clipPath: "polygon(62% 100%, 100% 100%, 34% 0%, 0% 0%)",
            }}
          />
        </motion.div>

        {/* Grazing directional sunray — right diagonal */}
        <motion.div
          key={`ray-r-${sequenceKey}`}
          initial={animateMotion ? { opacity: 0.18, scaleY: 0.82 } : false}
          animate={{ opacity: 0.72, scaleY: 1 }}
          transition={
            animateMotion
              ? { duration: 1.5, delay: 0.45, ease: [0.22, 1, 0.36, 1] }
              : { duration: 0 }
          }
          style={
            animateMotion && hasFinePointer
              ? { rotate: rayRotateRight }
              : { rotate: 28 }
          }
          className="absolute bottom-[-16%] left-[52%] h-[118%] w-[26%] min-w-[110px] max-w-[300px] origin-bottom mix-blend-screen"
        >
          <div
            className="h-full w-full"
            style={{
              background:
                "linear-gradient(0deg, rgb(var(--brand-yellow-rgb) / 0.26) 0%, rgb(var(--brand-yellow-rgb) / 0.1) 38%, rgba(245,248,255,0.03) 68%, transparent 100%)",
              clipPath: "polygon(0% 100%, 38% 100%, 100% 0%, 66% 0%)",
            }}
          />
        </motion.div>

        {/* Reflected surface bounce low on the inner monolith faces */}
        <motion.div
          style={
            animateMotion && hasFinePointer ? { x: bounceShiftX } : undefined
          }
          className="absolute bottom-0 left-1/2 h-40 w-[86%] max-w-3xl -translate-x-1/2 mix-blend-screen"
        >
          <div
            className="h-full w-full"
            style={{
              background:
                "radial-gradient(50% 90% at 50% 100%, rgb(var(--brand-yellow-rgb) / 0.22) 0%, rgba(245,248,255,0.06) 36%, transparent 74%)",
            }}
          />
        </motion.div>

        {/* Narrow optical light leak at the lowest central V aperture */}
        <motion.div
          key={`leak-${sequenceKey}`}
          initial={
            animateMotion
              ? { opacity: 0.25, scaleX: 0.65 }
              : { opacity: 0.9, scaleX: 1 }
          }
          animate={
            animateMotion
              ? { opacity: [0.25, 1, 0.85], scaleX: [0.65, 1.15, 1] }
              : { opacity: 0.9, scaleX: 1 }
          }
          transition={
            animateMotion
              ? { duration: 1.85, delay: 1.1, ease: [0.22, 1, 0.36, 1] }
              : { duration: 0 }
          }
          style={
            animateMotion && hasFinePointer
              ? { x: leakShiftX, y: leakShiftY }
              : undefined
          }
          className="absolute bottom-0 left-1/2 h-16 w-[62%] max-w-md -translate-x-1/2 mix-blend-screen"
        >
          {/* Pinpoint cool-white + #FFF33E anamorphic horizon leak */}
          <div
            className="absolute inset-x-0 bottom-[6px] h-[2px]"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgb(var(--brand-yellow-rgb) / 0.7) 26%, #F5F8FF 50%, rgb(var(--brand-yellow-rgb) / 0.7) 74%, transparent 100%)",
            }}
          />
          <div
            className="absolute inset-x-[12%] bottom-0 h-10"
            style={{
              background:
                "radial-gradient(50% 100% at 50% 100%, rgba(245,248,255,0.52) 0%, rgb(var(--brand-yellow-rgb) / 0.42) 34%, transparent 76%)",
            }}
          />
        </motion.div>
      </div>

      {/* Layer 3: Centered Editorial Copy & Single White Pill CTA — stationary, crisp from first paint */}
      <div className="relative z-20 mx-auto flex w-full max-w-3xl flex-col items-center px-4 pt-12 pb-56 text-center sm:px-8 sm:pt-16 sm:pb-60 md:pt-12 md:pb-44 lg:pt-14 lg:pb-48">
        <motion.h1
          initial={false}
          animate={animateMotion ? { y: [10, 0] } : { y: 0 }}
          transition={
            animateMotion
              ? { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
              : { duration: 0 }
          }
          className="font-display text-balance text-[2.1rem] leading-[1.04] font-semibold tracking-[-0.04em] text-[#F5F6F8] sm:text-5xl lg:text-[4.15rem]"
        >
          Video editing and motion design.
        </motion.h1>

        <p className="mt-4 max-w-lg text-balance text-[0.95rem] leading-relaxed text-[#A8B1BF] sm:mt-5 sm:text-lg">
          For creators and brands, from long-form edits to short-form cuts.
        </p>

        <div className="mt-7 sm:mt-9">
          <Link
            href={ctaHref}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#F5F6F8] px-7 py-3.5 text-sm font-semibold text-[#050608] shadow-[0_0_24px_rgba(255,255,255,0.14)] transition-colors hover:bg-white"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Deliberate touch & keyboard light replay control — placed away from CTA & text focal area */}
      {animateMotion && (
        <div className="absolute right-3.5 bottom-3.5 z-30 sm:right-6 sm:bottom-5">
          <button
            type="button"
            onClick={handleReplay}
            aria-label="Replay light sequence"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/15 bg-[#06080c]/85 px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] backdrop-blur-sm transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)]"
          >
            <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Replay light</span>
          </button>
        </div>
      )}
    </section>
  );
}
