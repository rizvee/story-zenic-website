"use client";

import { ArrowRight, Pause, Play } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  buildBackdropPosterUrl,
  HERO_BACKDROP,
  WORKFLOW_STEP_TOOLS,
} from "@/lib/hero-backdrop";
import type { ProjectSummary } from "@/sanity/lib/types";

// Deferred player modal: zero player JS or full-edit bytes loaded before deliberate Watch the cut click
const StudioCutModal = dynamic(
  () => import("@/components/StudioCutModal").then((m) => m.StudioCutModal),
  { ssr: false }
);

interface StudioAnnotatedHeroProps {
  project: ProjectSummary | null;
}

export function StudioAnnotatedHero({ project }: StudioAnnotatedHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const watchBtnRef = useRef<HTMLButtonElement>(null);

  const [loopSrc, setLoopSrc] = useState<string | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [isPlayingLoop, setIsPlayingLoop] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const hasPlayableCut = Boolean(project?.videoSource?.url);
  const duration = project?.videoSource?.duration ?? project?.videoDuration ?? null;

  // Mount ONE active responsive background loop strictly AFTER first paint
  // Respects prefers-reduced-motion and Save-Data automatically
  useEffect(() => {
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const navConn = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    if (reducedMq.matches || navConn?.saveData) {
      return;
    }

    const selectSource = () =>
      window.matchMedia("(min-width: 768px)").matches
        ? HERO_BACKDROP.desktopLoopUrl
        : HERO_BACKDROP.mobileLoopUrl;

    const timer = window.setTimeout(() => {
      setLoopSrc(selectSource());
    }, 180);

    return () => window.clearTimeout(timer);
  }, []);

  // Pause background loop when offscreen, document hidden, user paused, or Cut modal open
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section || !loopSrc) return;

    let inView = true;

    const syncPlayback = () => {
      if (userPaused || modalOpen || document.hidden || !inView) {
        video.pause();
        setIsPlayingLoop(false);
        return;
      }
      const promise = video.play();
      if (promise) {
        promise
          .then(() => setIsPlayingLoop(true))
          .catch(() => {
            // Autoplay blocked or constrained device — stay cleanly on composed still
            setIsPlayingLoop(false);
          });
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        syncPlayback();
      },
      { threshold: 0.15 }
    );
    observer.observe(section);

    const onVisibility = () => syncPlayback();
    document.addEventListener("visibilitychange", onVisibility);

    syncPlayback();

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [loopSrc, userPaused, modalOpen]);

  const handleToggleBackground = () => {
    setUserPaused((prev) => !prev);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    watchBtnRef.current?.focus();
  };

  return (
    <>
      <section
        ref={sectionRef}
        aria-label="Story Zenic"
        className="relative isolate flex min-h-[640px] flex-col justify-between overflow-hidden border-b border-[var(--border-subtle)] bg-[#020305] pt-16 sm:min-h-[680px] md:min-h-[760px] lg:min-h-[820px]"
      >
        {/* SHARED FULL-BLEED CINEMATIC BACKDROP (flows seamlessly behind homepage header & stepped V) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#020305]"
        >
          {/* Poster-first responsive still: server-rendered at first paint */}
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet={`${buildBackdropPosterUrl(HERO_BACKDROP.desktopPosterBase, 960, 540)} 960w, ${buildBackdropPosterUrl(HERO_BACKDROP.desktopPosterBase, 1280, 720)} 1280w`}
              sizes="100vw"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={buildBackdropPosterUrl(HERO_BACKDROP.mobilePosterBase, 640, 720)}
              srcSet={`${buildBackdropPosterUrl(HERO_BACKDROP.mobilePosterBase, 440, 495)} 440w, ${buildBackdropPosterUrl(HERO_BACKDROP.mobilePosterBase, 640, 720)} 640w`}
              sizes="100vw"
              alt={HERO_BACKDROP.posterAlt}
              width={1280}
              height={720}
              fetchPriority="high"
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </picture>

          {/* Post-first-paint seamless muted background loop (single active source) */}
          {loopSrc && (
            <video
              ref={videoRef}
              src={loopSrc}
              muted
              loop
              playsInline
              preload="none"
              onCanPlay={() => setVideoReady(true)}
              onError={() => setVideoReady(false)}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
                videoReady ? "opacity-100" : "opacity-0"
              }`}
            />
          )}

          {/* Concentrated charcoal scrim behind header & centered copy for crisp legibility */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(2,3,5,0.82) 0%, rgba(2,3,5,0.58) 28%, rgba(2,3,5,0.22) 60%, rgba(2,3,5,0.68) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 68% 46% at 50% 34%, rgba(2,3,5,0.66) 0%, rgba(2,3,5,0.12) 72%, transparent 100%)",
            }}
          />
        </div>

        {/* DESKTOP SCULPTED MATTE-GRAPHITE STEPPED V SOLIDS + 6 ETCHED WORKFLOW TOOL FACES (z-10 ABOVE VIDEO) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 hidden overflow-hidden md:block"
        >
          <svg
            viewBox="0 0 1440 820"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <defs>
              <linearGradient id="sz-hero-face-l" x1="1" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#1A1E28" />
                <stop offset="42%" stopColor="#10131A" />
                <stop offset="85%" stopColor="#080A0E" />
                <stop offset="100%" stopColor="#040507" />
              </linearGradient>
              <linearGradient id="sz-hero-face-r" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#1A1E28" />
                <stop offset="42%" stopColor="#10131A" />
                <stop offset="85%" stopColor="#080A0E" />
                <stop offset="100%" stopColor="#040507" />
              </linearGradient>
              <linearGradient id="sz-hero-bevel-l" x1="1" y1="0" x2="0" y2="0">
                <stop offset="0%" stopColor="#2B313E" />
                <stop offset="100%" stopColor="#12161E" />
              </linearGradient>
              <linearGradient id="sz-hero-bevel-r" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#2B313E" />
                <stop offset="100%" stopColor="#12161E" />
              </linearGradient>
              <linearGradient id="sz-hero-rim-l" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="rgba(255,255,255,0.14)" />
                <stop offset="56%" stopColor="rgba(255,255,255,0.28)" />
                <stop offset="84%" stopColor="rgba(255,243,62,0.62)" />
                <stop offset="100%" stopColor="rgba(255,243,62,0.18)" />
              </linearGradient>
              <linearGradient id="sz-hero-rim-r" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(255,255,255,0.14)" />
                <stop offset="56%" stopColor="rgba(255,255,255,0.28)" />
                <stop offset="84%" stopColor="rgba(255,243,62,0.62)" />
                <stop offset="100%" stopColor="rgba(255,243,62,0.18)" />
              </linearGradient>
            </defs>

            {/* Left 3-step matte graphite monolith */}
            <path d="M 0 320 H 200 V 485 H 395 V 645 H 585 V 820 H 0 Z" fill="url(#sz-hero-face-l)" />
            <path d="M 0 320 H 200 L 192 331 H 0 Z" fill="url(#sz-hero-bevel-l)" />
            <path d="M 200 485 H 395 L 387 496 H 192 Z" fill="url(#sz-hero-bevel-l)" />
            <path d="M 395 645 H 585 L 577 656 H 387 Z" fill="url(#sz-hero-bevel-l)" />
            <path
              d="M 0 320 H 200 V 485 H 395 V 645 H 585 V 820"
              fill="none"
              stroke="url(#sz-hero-rim-l)"
              strokeWidth="1.35"
              vectorEffect="non-scaling-stroke"
            />

            {/* Right 3-step matte graphite monolith */}
            <path d="M 1440 320 H 1240 V 485 H 1045 V 645 H 855 V 820 H 1440 Z" fill="url(#sz-hero-face-r)" />
            <path d="M 1440 320 H 1240 L 1248 331 H 1440 Z" fill="url(#sz-hero-bevel-r)" />
            <path d="M 1240 485 H 1045 L 1053 496 H 1248 Z" fill="url(#sz-hero-bevel-r)" />
            <path d="M 1045 645 H 855 L 863 656 H 1053 Z" fill="url(#sz-hero-bevel-r)" />
            <path
              d="M 1440 320 H 1240 V 485 H 1045 V 645 H 855 V 820"
              fill="none"
              stroke="url(#sz-hero-rim-r)"
              strokeWidth="1.35"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* 6 Annotated Step Faces: 7 Etched Monochrome Workflow Tool Labels (no floating cards) */}
          <div className="absolute inset-0 text-[11px] font-semibold tracking-[0.14em] text-white/55 uppercase">
            {/* Left outer: Claude */}
            <div className="absolute top-[46%] left-[2.5%] w-[10.5%] text-center">
              <span className="font-display text-xs tracking-[0.12em] text-white/70">
                {WORKFLOW_STEP_TOOLS.leftOuter[0].short}
              </span>
            </div>
            {/* Left middle: ChatGPT & Gemini paired */}
            <div className="absolute top-[65%] left-[15%] flex w-[11.5%] flex-col items-center gap-1.5 text-center">
              <span className="font-display text-xs tracking-[0.1em] text-white/70">
                {WORKFLOW_STEP_TOOLS.leftMiddle[0].short}
              </span>
              <span className="h-px w-5 bg-white/15" />
              <span className="font-display text-xs tracking-[0.1em] text-white/70">
                {WORKFLOW_STEP_TOOLS.leftMiddle[1].short}
              </span>
            </div>
            {/* Left inner: Grok */}
            <div className="absolute top-[85%] left-[28.5%] w-[11%] text-center">
              <span className="font-display text-xs tracking-[0.14em] text-white/70">
                {WORKFLOW_STEP_TOOLS.leftInner[0].short}
              </span>
            </div>

            {/* Right outer: Adobe Premiere Pro */}
            <div className="absolute top-[46%] right-[2.5%] flex w-[10.5%] flex-col items-center gap-1 text-center">
              <span className="font-display text-sm font-bold tracking-normal text-white/80">
                {WORKFLOW_STEP_TOOLS.rightOuter[0].badge}
              </span>
              <span className="text-[10px] tracking-[0.12em] text-white/50">
                {WORKFLOW_STEP_TOOLS.rightOuter[0].short}
              </span>
            </div>
            {/* Right middle: Adobe After Effects */}
            <div className="absolute top-[65%] right-[15%] flex w-[11.5%] flex-col items-center gap-1 text-center">
              <span className="font-display text-sm font-bold tracking-normal text-white/80">
                {WORKFLOW_STEP_TOOLS.rightMiddle[0].badge}
              </span>
              <span className="text-[10px] tracking-[0.12em] text-white/50">
                {WORKFLOW_STEP_TOOLS.rightMiddle[0].short}
              </span>
            </div>
            {/* Right inner: Blender */}
            <div className="absolute top-[85%] right-[28.5%] w-[11%] text-center">
              <span className="font-display text-xs tracking-[0.14em] text-white/70">
                {WORKFLOW_STEP_TOOLS.rightInner[0].short}
              </span>
            </div>
          </div>
        </div>

        {/* CENTERED HERO COPY & SINGLE DOMINANT WHITE CTA (z-20) */}
        <div className="relative z-20 mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-start px-5 pt-10 pb-8 text-center sm:px-8 sm:pt-14 md:pt-20">
          <h1 className="font-display text-balance text-[2.15rem] leading-[1.03] font-semibold tracking-[-0.04em] text-[#F5F6F8] sm:text-5xl lg:text-[4.25rem]">
            Video editing and motion design.
          </h1>

          <p className="mt-4 max-w-lg text-balance text-[0.95rem] leading-relaxed text-[#CBD2DE] sm:mt-5 sm:text-lg">
            For creators and brands, from long-form edits to short-form cuts.
          </p>

          <div className="mt-6 sm:mt-8">
            {project && hasPlayableCut ? (
              <button
                ref={watchBtnRef}
                type="button"
                onClick={() => setModalOpen(true)}
                aria-label={`Watch the cut${duration ? ` (${duration})` : ""} — ${project.title}`}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[#F5F6F8] px-7 py-3.5 text-sm font-semibold text-[#050608] shadow-[0_0_28px_rgba(255,255,255,0.18)] transition-colors hover:bg-white"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Watch the cut</span>
                {duration && (
                  <span className="text-xs font-medium text-[#050608]/65">{duration}</span>
                )}
              </button>
            ) : project ? (
              <Link
                href={`/portfolio/${project.slug}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#F5F6F8] px-7 py-3.5 text-sm font-semibold text-[#050608] shadow-[0_0_28px_rgba(255,255,255,0.18)] transition-colors hover:bg-white"
              >
                <span>Explore selected work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            ) : (
              <Link
                href="/services"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#F5F6F8] px-7 py-3.5 text-sm font-semibold text-[#050608] shadow-[0_0_28px_rgba(255,255,255,0.18)] transition-colors hover:bg-white"
              >
                <span>Explore services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>

        {/* BOTTOM BAR: Mobile stepped workflow-tools band + Desktop quiet Pause/Play background control */}
        <div className="relative z-20 mt-auto w-full">
          {/* Mobile matte-graphite lower step housing the 7 workflow tool marks cleanly away from H1/CTA */}
          <div
            aria-label="Workflow tools used across editing, motion and AI ideation"
            className="border-t border-white/10 bg-[#080A0F]/92 px-4 py-3.5 backdrop-blur-sm md:hidden"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10px] font-semibold tracking-[0.16em] text-[var(--brand-yellow)] uppercase">
                Workflow tools
              </p>
              {loopSrc && (
                <button
                  type="button"
                  onClick={handleToggleBackground}
                  aria-pressed={userPaused}
                  aria-label={
                    userPaused ? "Play background motion" : "Pause background motion"
                  }
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--text-primary)]"
                >
                  {userPaused || !isPlayingLoop ? (
                    <Play className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <Pause className="h-3 w-3" aria-hidden="true" />
                  )}
                  <span>{userPaused ? "Play bg" : "Pause bg"}</span>
                </button>
              )}
            </div>
            <p className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-medium text-white/70">
              <span>Claude</span>
              <span className="text-white/25" aria-hidden="true">·</span>
              <span>ChatGPT</span>
              <span className="text-white/25" aria-hidden="true">·</span>
              <span>Gemini</span>
              <span className="text-white/25" aria-hidden="true">·</span>
              <span>Grok</span>
              <span className="text-white/25" aria-hidden="true">·</span>
              <span>Premiere Pro</span>
              <span className="text-white/25" aria-hidden="true">·</span>
              <span>After Effects</span>
              <span className="text-white/25" aria-hidden="true">·</span>
              <span>Blender</span>
            </p>
          </div>

          {/* Desktop subtle bottom-center workflow-tools note + bottom-right Pause/Play background control */}
          <div className="mx-auto hidden max-w-6xl items-center justify-between px-6 pb-5 md:flex lg:px-8">
            <p
              aria-label="Workflow tools represented in the Story Zenic production pipeline"
              className="text-[10px] font-semibold tracking-[0.18em] text-white/40 uppercase"
            >
              Workflow tools in pipeline
            </p>
            {loopSrc && (
              <button
                type="button"
                onClick={handleToggleBackground}
                aria-pressed={userPaused}
                aria-label={
                  userPaused ? "Play background motion" : "Pause background motion"
                }
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/15 bg-[#040507]/75 px-3.5 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] backdrop-blur-sm transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--text-primary)]"
              >
                {userPaused || !isPlayingLoop ? (
                  <Play className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Pause className="h-3 w-3" aria-hidden="true" />
                )}
                <span>{userPaused ? "Play background" : "Pause background"}</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {modalOpen && project && (
        <StudioCutModal project={project} onClose={handleCloseModal} />
      )}
    </>
  );
}
