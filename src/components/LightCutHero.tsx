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
import { type PointerEvent, useCallback, useEffect, useState } from "react";
import type { ProjectSummary } from "@/sanity/lib/types";

interface LightCutHeroProps {
  projects: ProjectSummary[];
}

/**
 * Continuous 3-step monolithic silhouette coordinates (viewBox 0 0 1000 600).
 * Zero overlapping slab seams: left and right are single continuous polygons
 * descending inward to form an architectural V-shaped valley below the copy.
 */
const LEFT_MONOLITH_FILL =
  "M 0 210 H 135 V 345 H 270 V 470 H 410 V 600 H 0 Z";
const LEFT_MONOLITH_EDGE =
  "M 0 210 H 135 V 345 H 270 V 470 H 410 V 600";

const RIGHT_MONOLITH_FILL =
  "M 1000 210 H 865 V 345 H 730 V 470 H 590 V 600 H 1000 Z";
const RIGHT_MONOLITH_EDGE =
  "M 1000 210 H 865 V 345 H 730 V 470 H 590 V 600";

export function LightCutHero({ projects }: LightCutHeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const [mounted, setMounted] = useState(false);

  const hasClearedProjects = projects.length > 0;
  const ctaHref = hasClearedProjects ? "/portfolio" : "/services";
  const ctaLabel = hasClearedProjects ? "Explore selected work" : "Explore services";

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => {
      setMounted(true);
      setHasFinePointer(mq.matches);
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Subtle fine-pointer response after the initial sweep settles
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 90, damping: 24, mass: 0.8 });
  const smoothY = useSpring(rawY, { stiffness: 90, damping: 24, mass: 0.8 });
  const glintShiftX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const glintShiftY = useTransform(smoothY, [-1, 1], [-6, 6]);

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

  const animateMotion = mounted && !prefersReducedMotion;

  return (
    <section
      aria-label="Story Zenic"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative isolate flex min-h-[580px] items-center justify-center overflow-hidden border-b border-[var(--border-subtle)] bg-[#030406] sm:min-h-[650px] lg:min-h-[700px]"
    >
      {/* Open pitch-black atmospheric canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(56% 50% at 50% 38%, #0c0e14 0%, #040507 65%, #020304 100%)",
        }}
      />

      {/* Two continuous stepped monolith silhouettes — zero overlapping slab seams */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      >
        <svg
          viewBox="0 0 1000 600"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            {/* Sculpted near-black monolithic face gradient (clear contrast at rest) */}
            <linearGradient id="sz-monolith-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#181C24" />
              <stop offset="32%" stopColor="#0E1117" />
              <stop offset="100%" stopColor="#050609" />
            </linearGradient>

            {/* Restrained resting perimeter highlight: cool white + sparse #FFF33E */}
            <linearGradient id="sz-edge-left" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
              <stop offset="46%" stopColor="rgba(255,243,62,0.52)" />
              <stop offset="78%" stopColor="rgba(255,255,255,0.34)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.06)" />
            </linearGradient>
            <linearGradient id="sz-edge-right" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
              <stop offset="46%" stopColor="rgba(255,243,62,0.52)" />
              <stop offset="78%" stopColor="rgba(255,255,255,0.34)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.06)" />
            </linearGradient>

            {/* Focused outer-to-inner sweep gradient (#FFF33E + cool white core) */}
            <linearGradient id="sz-sweep-left" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(255,243,62,0.18)" />
              <stop offset="52%" stopColor="#FFF33E" />
              <stop offset="86%" stopColor="#F5F8FF" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.15)" />
            </linearGradient>
            <linearGradient id="sz-sweep-right" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,243,62,0.18)" />
              <stop offset="52%" stopColor="#FFF33E" />
              <stop offset="86%" stopColor="#F5F8FF" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.15)" />
            </linearGradient>

            {/* Subtle concentrated edge glow filter */}
            <filter id="sz-edge-glow" x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="2.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Left continuous stepped monolith */}
          <path d={LEFT_MONOLITH_FILL} fill="url(#sz-monolith-fill)" />
          <path
            d={LEFT_MONOLITH_EDGE}
            fill="none"
            stroke="url(#sz-edge-left)"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />

          {/* Right continuous stepped monolith */}
          <path d={RIGHT_MONOLITH_FILL} fill="url(#sz-monolith-fill)" />
          <path
            d={RIGHT_MONOLITH_EDGE}
            fill="none"
            stroke="url(#sz-edge-right)"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />

          {/* Single coordinated outer-to-inner Framer Motion sweep (settles within ~3.2s) */}
          {animateMotion && (
            <g filter="url(#sz-edge-glow)">
              <motion.path
                d={LEFT_MONOLITH_EDGE}
                fill="none"
                stroke="url(#sz-sweep-left)"
                strokeWidth="2.2"
                vectorEffect="non-scaling-stroke"
                strokeLinecap="round"
                initial={{ pathLength: 0.22, pathOffset: 0, opacity: 0 }}
                animate={{
                  pathLength: [0.22, 0.34, 0.14],
                  pathOffset: [0, 0.68, 0.86],
                  opacity: [0, 1, 0.95, 0],
                }}
                transition={{
                  duration: 2.8,
                  delay: 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
              <motion.path
                d={RIGHT_MONOLITH_EDGE}
                fill="none"
                stroke="url(#sz-sweep-right)"
                strokeWidth="2.2"
                vectorEffect="non-scaling-stroke"
                strokeLinecap="round"
                initial={{ pathLength: 0.22, pathOffset: 0, opacity: 0 }}
                animate={{
                  pathLength: [0.22, 0.34, 0.14],
                  pathOffset: [0, 0.68, 0.86],
                  opacity: [0, 1, 0.95, 0],
                }}
                transition={{
                  duration: 2.8,
                  delay: 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </g>
          )}
        </svg>

        {/* Subtle desktop fine-pointer specular response concentrated along step shoulders */}
        {animateMotion && hasFinePointer && (
          <motion.div
            style={{ x: glintShiftX, y: glintShiftY }}
            className="pointer-events-none absolute inset-0"
          >
            <div
              className="absolute bottom-[34%] left-[12%] h-px w-[16%] opacity-55"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgb(var(--brand-yellow-rgb) / 0.85), rgba(255,255,255,0.85), transparent)",
              }}
            />
            <div
              className="absolute right-[12%] bottom-[34%] h-px w-[16%] opacity-55"
              style={{
                background:
                  "linear-gradient(270deg, transparent, rgb(var(--brand-yellow-rgb) / 0.85), rgba(255,255,255,0.85), transparent)",
              }}
            />
          </motion.div>
        )}
      </div>

      {/* Centered Focal Copy & Single White Pill CTA — readable from first paint */}
      <div className="relative z-20 mx-auto flex w-full max-w-3xl flex-col items-center px-4 pt-8 pb-32 text-center sm:px-8 sm:pt-12 sm:pb-44 lg:pt-14 lg:pb-48">
        <motion.h1
          initial={false}
          animate={animateMotion ? { y: [12, 0] } : { y: 0 }}
          transition={
            animateMotion
              ? { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
              : { duration: 0 }
          }
          className="font-display text-balance text-[2rem] leading-[1.06] font-semibold tracking-[-0.04em] text-[#F5F6F8] sm:text-5xl lg:text-[4rem]"
        >
          Video editing and motion design.
        </motion.h1>

        <p className="mt-4 max-w-xl text-balance text-[0.95rem] leading-relaxed text-[#A7B0BE] sm:mt-5 sm:text-lg">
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
    </section>
  );
}
