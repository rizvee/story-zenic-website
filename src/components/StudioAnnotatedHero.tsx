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

  // MachinaFusion converging motion: left human hand & right AI/Claude hand move closer on scroll
  const leftHandX = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const rightHandX = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const sparkOpacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.42, 0.85, 0.2]);
  const sparkScale = useTransform(scrollYProgress, [0, 0.5], [0.92, 1.18]);

  return (
    <section
      ref={sectionRef}
      aria-label="Story Zenic"
      className="relative isolate flex min-h-[640px] flex-col justify-between overflow-hidden bg-[#050506] pt-16 sm:min-h-[720px] lg:min-h-[820px]"
    >
      {/* AMBIENT STUDIO LIGHT + CONVERGING HUMAN & CLAUDE AI HANDS */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#050506]"
      >
        {/* Central warm-yellow Claude spark glow where human & AI meet */}
        <m.div
          style={{ opacity: sparkOpacity, scale: sparkScale }}
          className="absolute top-[52%] left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,243,62,0.22)_0%,rgba(255,243,62,0.06)_42%,transparent_72%)] blur-2xl sm:h-80 sm:w-80"
        />

        {/* Left: Photorealistic Human Editor Hand entering from far left */}
        <m.div
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.95, delay: 0.12, ease: STUDIO_EASE }}
          style={{ x: leftHandX }}
          className="absolute top-[56%] left-0 w-[62%] -translate-y-1/2 sm:top-[54%] sm:w-[54%] lg:top-[52%] lg:w-[50%]"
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
            className="h-auto w-full select-none object-contain opacity-90 mix-blend-lighten"
            style={{
              maskImage:
                "linear-gradient(to right, #000 0%, #000 78%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, #000 0%, #000 78%, transparent 100%)",
            }}
          />
        </m.div>

        {/* Right: Sculpted Obsidian Robotic / Claude AI Hand entering from far right */}
        <m.div
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.95, delay: 0.12, ease: STUDIO_EASE }}
          style={{ x: rightHandX }}
          className="absolute top-[56%] right-0 w-[62%] -translate-y-1/2 sm:top-[54%] sm:w-[54%] lg:top-[52%] lg:w-[50%]"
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
            className="h-auto w-full select-none object-contain opacity-95 mix-blend-lighten"
            style={{
              maskImage:
                "linear-gradient(to left, #000 0%, #000 78%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to left, #000 0%, #000 78%, transparent 100%)",
            }}
          />
        </m.div>

        {/* Subtle legibility scrim behind headline & smooth bottom dissolve */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 56% 40% at 50% 42%, rgba(5,5,6,0.68) 0%, rgba(5,5,6,0.18) 68%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-40"
          style={{
            background:
              "linear-gradient(180deg, rgba(5,5,6,0) 0%, rgba(5,5,6,0.75) 65%, #050506 100%)",
          }}
        />
      </div>

      {/* SUBTLE CAMERA VIEWFINDER CORNER BRACKETS */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-20 bottom-6 z-10 mx-auto hidden max-w-6xl sm:inset-x-6 md:block lg:inset-x-8"
      >
        <span className="absolute top-0 left-0 h-5 w-5 border-t border-l border-white/20" />
        <span className="absolute top-0 right-0 h-5 w-5 border-t border-r border-white/20" />
        <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-white/15" />
        <span className="absolute right-0 bottom-0 h-5 w-5 border-r border-b border-white/15" />

        <div className="absolute top-2.5 left-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-yellow)] shadow-[0_0_8px_rgba(255,243,62,0.85)]" />
          <span>HUMAN TASTE</span>
        </div>

        <div className="absolute top-2.5 right-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase">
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

      {/* CENTERED HERO COPY & SINGLE DOMINANT CTA (z-20) */}
      <div className="relative z-20 mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-5 pt-12 pb-8 text-center sm:px-8 sm:pt-16">
        <m.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: STUDIO_EASE }}
          className="sz-glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[var(--brand-yellow)] uppercase"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-yellow)]" aria-hidden="true" />
          <span>Human craft × AI workflow</span>
        </m.div>

        <m.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.06, ease: STUDIO_EASE }}
          className="font-display mt-5 text-balance text-[2.25rem] leading-[1.02] font-semibold tracking-[-0.04em] text-[#F5F6F8] drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)] sm:text-5xl lg:text-[4.5rem]"
        >
          Video editing and motion design.
        </m.h1>

        <m.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.62, delay: 0.14, ease: STUDIO_EASE }}
          className="mt-4 max-w-lg text-balance text-[0.95rem] leading-relaxed text-[#D8DEE9] drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)] sm:mt-5 sm:text-lg"
        >
          Bridging human editorial judgment with AI speed for creators, SaaS teams, and brands.
        </m.p>

        <m.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.58, delay: 0.22, ease: STUDIO_EASE }}
          className="mt-7 sm:mt-8"
        >
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#F5F6F8] px-8 py-3.5 text-sm font-semibold text-[#050608] shadow-[0_0_36px_rgba(255,255,255,0.22)] transition-all hover:bg-white active:scale-[0.98]"
          >
            <span>Discuss the project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </m.div>
      </div>

      {/* MINIMAL SCROLL CUE */}
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.35, ease: STUDIO_EASE }}
        className="relative z-20 mx-auto flex items-center justify-center pb-8"
      >
        <a
          href="#selected-work"
          className="group inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-white/50 uppercase transition-colors hover:text-[var(--brand-yellow)]"
        >
          <span>Scroll to explore</span>
          <ArrowDown
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </m.div>
    </section>
  );
}
