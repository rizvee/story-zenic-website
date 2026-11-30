"use client";

import { m, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import type { ProjectSummary } from "@/sanity/lib/types";

const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;

interface StudioAnnotatedHeroProps {
  project: ProjectSummary | null;
}

export function StudioAnnotatedHero({ project: _project }: StudioAnnotatedHeroProps) {
  void _project;
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Scroll-driven MachinaFusion convergence: fingertips glide closer together on scroll
  const leftHandX = useTransform(scrollYProgress, [0, 0.75], [0, 48]);
  const rightHandX = useTransform(scrollYProgress, [0, 0.75], [0, -48]);
  const sparkScale = useTransform(scrollYProgress, [0, 0.55], [0.95, 1.32]);
  const sparkOpacity = useTransform(scrollYProgress, [0, 0.45, 0.9], [0.72, 1, 0.25]);

  return (
    <section
      ref={sectionRef}
      aria-label="Story Zenic"
      className="relative isolate flex min-h-[680px] flex-col justify-between overflow-hidden bg-[#000000] pt-16 sm:min-h-[760px] lg:min-h-[840px]"
    >
      {/* Subtle studio corner viewfinder brackets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-20 bottom-6 z-10 mx-auto hidden max-w-6xl sm:inset-x-6 md:block lg:inset-x-8"
      >
        <span className="absolute top-0 left-0 h-5 w-5 border-t border-l border-white/18" />
        <span className="absolute top-0 right-0 h-5 w-5 border-t border-r border-white/18" />
        <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-white/15" />
        <span className="absolute right-0 bottom-0 h-5 w-5 border-r border-b border-white/15" />

        <div className="absolute top-2.5 left-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-white/45 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-yellow)] shadow-[0_0_8px_rgba(255,243,62,0.85)]" />
          <span>HUMAN TASTE</span>
        </div>

        <div className="absolute top-2.5 right-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-white/45 uppercase">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/marks/claude.svg"
            alt=""
            width={12}
            height={12}
            className="size-3 object-contain opacity-75 invert"
          />
          <span>CLAUDE AI WORKFLOW</span>
        </div>
      </div>

      {/* Seamless bottom blend from pure #000000 into #050506 page canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-b from-transparent to-[#050506]"
      />

      {/* 1. UPPER-CENTER: MONUMENTAL HEADLINE */}
      <div className="relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center px-5 pt-8 text-center sm:px-8 sm:pt-12 lg:pt-14">
        <m.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: STUDIO_EASE }}
          className="sz-glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase sm:text-[11px]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-yellow)]" aria-hidden="true" />
          <span>Human Craft × Claude AI</span>
        </m.div>

        <m.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.06, ease: STUDIO_EASE }}
          className="font-display mt-5 text-balance text-[2.35rem] leading-[1.02] font-semibold tracking-[-0.04em] text-[#F5F6F8] sm:text-5xl lg:text-[4.65rem]"
        >
          Video editing and{" "}
          <span className="bg-gradient-to-b from-white via-[#E2E8F0] to-[#8A94A6] bg-clip-text text-transparent">
            motion design.
          </span>
        </m.h1>
      </div>

      {/* 2. CENTER STAGE: CONVERGING HUMAN & CLAUDE AI HANDS + LUMINOUS SPARK */}
      <div
        aria-hidden="true"
        className="relative z-10 mx-auto my-2 flex h-[175px] w-full max-w-[1440px] items-center justify-center overflow-hidden sm:my-4 sm:h-[250px] lg:h-[300px]"
      >
        {/* Central warm-yellow optical energy bloom where fingertips converge */}
        <m.div
          style={{ scale: sparkScale, opacity: sparkOpacity }}
          className="pointer-events-none absolute top-1/2 left-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
        >
          <div className="h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(255,243,62,0.34)_0%,rgba(255,243,62,0.10)_42%,transparent_72%)] blur-xl sm:h-48 sm:w-48" />
          <div className="sz-glass-pill absolute flex h-9 w-9 items-center justify-center rounded-full border-[var(--brand-yellow)]/50 shadow-[0_0_24px_rgba(255,243,62,0.45)] sm:h-11 sm:w-11">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/marks/claude.svg"
              alt=""
              width={18}
              height={18}
              className="size-4 object-contain invert sm:size-5"
            />
          </div>
        </m.div>

        {/* Left: Photorealistic Human Hand reaching toward center */}
        <m.div
          initial={{ x: -72, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.95, delay: 0.14, ease: STUDIO_EASE }}
          style={{ x: leftHandX }}
          className="pointer-events-none absolute top-1/2 left-0 w-[58%] -translate-y-1/2 sm:w-[54%] lg:w-[52%]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero/human-hand.jpg"
            alt=""
            width={1280}
            height={720}
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="h-auto w-full select-none object-contain mix-blend-lighten"
            style={{
              maskImage:
                "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)",
            }}
          />
        </m.div>

        {/* Right: Sculpted Obsidian Robotic / AI Hand reaching toward center */}
        <m.div
          initial={{ x: 72, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.95, delay: 0.14, ease: STUDIO_EASE }}
          style={{ x: rightHandX }}
          className="pointer-events-none absolute top-1/2 right-0 w-[58%] -translate-y-1/2 sm:w-[54%] lg:w-[52%]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero/ai-hand.jpg"
            alt=""
            width={1280}
            height={720}
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="h-auto w-full select-none object-contain mix-blend-lighten"
            style={{
              maskImage:
                "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)",
            }}
          />
        </m.div>
      </div>

      {/* 3. LOWER-CENTER: CRISP SUBTITLE, SINGLE PRIMARY CTA & SCROLL CUE */}
      <div className="relative z-20 mx-auto flex w-full max-w-2xl flex-col items-center px-5 pb-8 text-center sm:px-8 sm:pb-10">
        <m.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: STUDIO_EASE }}
          className="max-w-lg text-balance text-sm leading-relaxed text-[#C7D0DF] sm:text-base lg:text-lg"
        >
          Bridging human editorial judgment with AI speed for creators, SaaS teams, and brands.
        </m.p>

        <m.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.58, delay: 0.28, ease: STUDIO_EASE }}
          className="mt-6"
        >
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#F5F6F8] px-8 py-3.5 text-sm font-semibold text-[#050608] shadow-[0_0_36px_rgba(255,255,255,0.22)] transition-all hover:bg-white active:scale-[0.98]"
          >
            <span>Discuss the project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </m.div>

        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.38, ease: STUDIO_EASE }}
          className="mt-7"
        >
          <a
            href="#selected-work"
            className="group inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-white/45 uppercase transition-colors hover:text-[var(--brand-yellow)]"
          >
            <span>Scroll to explore</span>
            <ArrowDown
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </m.div>
      </div>
    </section>
  );
}
