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

interface StepSpec {
  id: string;
  className: string;
  delay: number;
}

// Symmetrical dark stepped blocks descending inward to form a V-shaped opening
const LEFT_STEPS: StepSpec[] = [
  {
    id: "left-outer",
    className:
      "left-0 bottom-0 w-[16%] h-[46%] sm:w-[14%] sm:h-[58%] lg:w-[13.5%] lg:h-[66%]",
    delay: 0.15,
  },
  {
    id: "left-mid",
    className:
      "left-[14.5%] bottom-0 w-[16%] h-[30%] sm:left-[13%] sm:w-[14%] sm:h-[39%] lg:left-[12.5%] lg:w-[13.5%] lg:h-[45%]",
    delay: 0.45,
  },
  {
    id: "left-inner",
    className:
      "left-[29%] bottom-0 w-[16%] h-[15%] sm:left-[26%] sm:w-[15%] sm:h-[21%] lg:left-[25%] lg:w-[14.5%] lg:h-[24%]",
    delay: 0.75,
  },
];

const RIGHT_STEPS: StepSpec[] = [
  {
    id: "right-outer",
    className:
      "right-0 bottom-0 w-[16%] h-[46%] sm:w-[14%] sm:h-[58%] lg:w-[13.5%] lg:h-[66%]",
    delay: 0.15,
  },
  {
    id: "right-mid",
    className:
      "right-[14.5%] bottom-0 w-[16%] h-[30%] sm:right-[13%] sm:w-[14%] sm:h-[39%] lg:right-[12.5%] lg:w-[13.5%] lg:h-[45%]",
    delay: 0.45,
  },
  {
    id: "right-inner",
    className:
      "right-[29%] bottom-0 w-[16%] h-[15%] sm:right-[26%] sm:w-[15%] sm:h-[21%] lg:right-[25%] lg:w-[14.5%] lg:h-[24%]",
    delay: 0.75,
  },
];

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

  // Slight fine-pointer response for edge highlight shift on desktop
  const rawX = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 100, damping: 24, mass: 0.7 });
  const edgeShiftLeft = useTransform(smoothX, [-1, 1], [-12, 12]);
  const edgeShiftRight = useTransform(smoothX, [-1, 1], [12, -12]);

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (!hasFinePointer || prefersReducedMotion) return;
      const rect = event.currentTarget.getBoundingClientRect();
      if (!rect.width) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      rawX.set(Math.max(-1, Math.min(1, nx)));
    },
    [hasFinePointer, prefersReducedMotion, rawX]
  );

  const handlePointerLeave = useCallback(() => {
    rawX.set(0);
  }, [rawX]);

  const enableMotion = mounted && !prefersReducedMotion;

  return (
    <section
      aria-label="Story Zenic"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative isolate flex min-h-[600px] items-center justify-center overflow-hidden border-b border-[var(--border-subtle)] bg-[#030406] sm:min-h-[660px] lg:min-h-[700px]"
    >
      {/* Subtle pitch-black depth gradient keeping the central text area open */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(58% 52% at 50% 40%, #0c0e14 0%, #040507 66%, #020304 100%)",
        }}
      />

      {/* Symmetrical Lower-Left Stepped Architectural Blocks (descending inward) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {LEFT_STEPS.map((step) => (
          <div
            key={step.id}
            className={`absolute overflow-hidden border-t border-r border-white/[0.14] ${step.className}`}
            style={{
              background:
                "linear-gradient(180deg, #171b23 0%, #0d1016 38%, #06080b 100%)",
              boxShadow:
                "inset 0 1px 0 rgb(var(--brand-yellow-rgb) / 0.24), 12px 0 36px rgba(0, 0, 0, 0.72)",
            }}
          >
            {/* Resting concentrated edge accent along the top step rim */}
            <motion.span
              style={
                enableMotion && hasFinePointer ? { x: edgeShiftLeft } : undefined
              }
              className="absolute inset-x-0 top-0 block h-[1.5px]"
            >
              <span
                className="block h-full w-full"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(255,255,255,0.12) 0%, rgb(var(--brand-yellow-rgb) / 0.62) 72%, rgba(255,255,255,0.8) 100%)",
                }}
              />
            </motion.span>

            {/* Staggered Framer Motion edge shimmer traveling inward along the step */}
            {enableMotion && (
              <motion.span
                initial={{ x: "-115%", opacity: 0 }}
                animate={{ x: "115%", opacity: [0, 1, 0.9, 0] }}
                transition={{
                  duration: 2.2,
                  delay: step.delay,
                  repeat: Infinity,
                  repeatDelay: 3.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute top-0 left-0 block h-[2px] w-[70%]"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, rgb(var(--brand-yellow-rgb) / 0.95) 55%, rgba(255,255,255,0.95) 85%, transparent 100%)",
                  boxShadow: "0 0 12px 1px rgb(var(--brand-yellow-rgb) / 0.55)",
                }}
              />
            )}

            {/* Defined inner vertical edge highlight */}
            <span
              className="absolute inset-y-0 right-0 block w-px"
              style={{
                background:
                  "linear-gradient(180deg, rgb(var(--brand-yellow-rgb) / 0.52) 0%, rgba(255,255,255,0.14) 38%, transparent 100%)",
              }}
            />
          </div>
        ))}

        {/* Symmetrical Lower-Right Stepped Architectural Blocks (mirror image) */}
        {RIGHT_STEPS.map((step) => (
          <div
            key={step.id}
            className={`absolute overflow-hidden border-t border-l border-white/[0.14] ${step.className}`}
            style={{
              background:
                "linear-gradient(180deg, #171b23 0%, #0d1016 38%, #06080b 100%)",
              boxShadow:
                "inset 0 1px 0 rgb(var(--brand-yellow-rgb) / 0.24), -12px 0 36px rgba(0, 0, 0, 0.72)",
            }}
          >
            {/* Resting concentrated edge accent along the top step rim */}
            <motion.span
              style={
                enableMotion && hasFinePointer ? { x: edgeShiftRight } : undefined
              }
              className="absolute inset-x-0 top-0 block h-[1.5px]"
            >
              <span
                className="block h-full w-full"
                style={{
                  background:
                    "linear-gradient(270deg, rgba(255,255,255,0.12) 0%, rgb(var(--brand-yellow-rgb) / 0.62) 72%, rgba(255,255,255,0.8) 100%)",
                }}
              />
            </motion.span>

            {/* Staggered Framer Motion edge shimmer traveling inward along the step */}
            {enableMotion && (
              <motion.span
                initial={{ x: "115%", opacity: 0 }}
                animate={{ x: "-115%", opacity: [0, 1, 0.9, 0] }}
                transition={{
                  duration: 2.2,
                  delay: step.delay,
                  repeat: Infinity,
                  repeatDelay: 3.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute top-0 right-0 block h-[2px] w-[70%]"
                style={{
                  background:
                    "linear-gradient(270deg, transparent 0%, rgb(var(--brand-yellow-rgb) / 0.95) 55%, rgba(255,255,255,0.95) 85%, transparent 100%)",
                  boxShadow: "0 0 12px 1px rgb(var(--brand-yellow-rgb) / 0.55)",
                }}
              />
            )}

            {/* Defined inner vertical edge highlight */}
            <span
              className="absolute inset-y-0 left-0 block w-px"
              style={{
                background:
                  "linear-gradient(180deg, rgb(var(--brand-yellow-rgb) / 0.52) 0%, rgba(255,255,255,0.14) 38%, transparent 100%)",
              }}
            />
          </div>
        ))}
      </div>

      {/* Centered Focal Copy & Single White Pill CTA — readable from first paint */}
      <div className="relative z-20 mx-auto flex w-full max-w-3xl flex-col items-center px-5 pt-10 pb-36 text-center sm:px-8 sm:pt-14 sm:pb-44 lg:pt-16 lg:pb-48">
        <motion.h1
          initial={enableMotion ? { y: 10 } : false}
          animate={{ y: 0 }}
          transition={
            enableMotion
              ? { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
              : { duration: 0 }
          }
          className="font-display text-balance text-[2.25rem] leading-[1.05] font-semibold tracking-[-0.04em] text-[#F5F6F8] sm:text-5xl lg:text-[4rem]"
        >
          Video editing and motion design.
        </motion.h1>

        <p className="mt-4 max-w-xl text-balance text-base leading-relaxed text-[#A7B0BE] sm:mt-5 sm:text-lg">
          For creators and brands, from long-form edits to short-form cuts.
        </p>

        <div className="mt-8 sm:mt-9">
          <Link
            href={ctaHref}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#F5F6F8] px-7 py-3.5 text-sm font-semibold text-[#050608] shadow-[0_0_28px_rgba(255,255,255,0.14)] transition-colors hover:bg-white"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
