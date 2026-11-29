"use client";

import { m } from "framer-motion";
import { ArrowRight, Phone, Play } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  getBackgroundPaused,
  getInitialBackgroundPaused,
  subscribeToBackgroundMotion,
} from "@/lib/background-motion-preference";
import { HEADER_CTA_HREF, HEADER_CTA_LABEL } from "@/lib/brand";
import { buildBackdropPosterUrl, HERO_BACKDROP } from "@/lib/hero-backdrop";
import type { ProjectSummary } from "@/sanity/lib/types";

// Deferred player modal: zero player JS or full-edit bytes loaded before deliberate Watch the cut click
const StudioCutModal = dynamic(
  () => import("@/components/StudioCutModal").then((mod) => mod.StudioCutModal),
  { ssr: false }
);

const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;

interface StudioAnnotatedHeroProps {
  project: ProjectSummary | null;
}

export function StudioAnnotatedHero({ project }: StudioAnnotatedHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const watchBtnRef = useRef<HTMLButtonElement>(null);

  const [loopSrc, setLoopSrc] = useState<string | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const userPaused = useSyncExternalStore(
    subscribeToBackgroundMotion,
    getBackgroundPaused,
    getInitialBackgroundPaused
  );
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
        return;
      }
      void video.play().catch(() => {
        // Autoplay is optional. The initial poster remains available.
      });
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

  const handleCloseModal = () => {
    setModalOpen(false);
    watchBtnRef.current?.focus();
  };

  return (
    <>
      <section
        ref={sectionRef}
        aria-label="Story Zenic"
        className="relative isolate flex min-h-[620px] flex-col justify-between overflow-hidden bg-[#050506] pt-16 sm:min-h-[700px] lg:min-h-[820px]"
      >
        {/* 100% FULL-BLEED CINEMA BACKDROP (unobstructed edge-to-edge) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#050506]"
        >
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet={`${buildBackdropPosterUrl(HERO_BACKDROP.desktopPosterBase, 960, 540)} 960w, ${buildBackdropPosterUrl(HERO_BACKDROP.desktopPosterBase, 1280, 720)} 1280w`}
              sizes="100vw"
            />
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

          {/* Balanced dark cinema vignette + smooth bottom dissolve into page canvas */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(5,5,6,0.82) 0%, rgba(5,5,6,0.44) 30%, rgba(5,5,6,0.28) 58%, rgba(5,5,6,0.82) 88%, #050506 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 68% 48% at 50% 42%, rgba(5,5,6,0.58) 0%, rgba(5,5,6,0.14) 70%, rgba(5,5,6,0.52) 100%)",
            }}
          />
        </div>

        {/* SUBTLE CAMERA VIEWFINDER FRAME (corner crop marks + studio readout) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-20 bottom-6 z-10 mx-auto hidden max-w-6xl sm:inset-x-6 md:block lg:inset-x-8"
        >
          {/* Four corner viewfinder L-brackets */}
          <span className="absolute top-0 left-0 h-5 w-5 border-t border-l border-white/25" />
          <span className="absolute top-0 right-0 h-5 w-5 border-t border-r border-white/25" />
          <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-white/20" />
          <span className="absolute right-0 bottom-0 h-5 w-5 border-r border-b border-white/20" />

          {/* Top-left REC & Frame Rate readout */}
          <div className="absolute top-2.5 left-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-yellow)] shadow-[0_0_8px_rgba(255,243,62,0.85)]" />
            <span>REC</span>
            <span className="text-white/25">·</span>
            <span>4K 24FPS</span>
          </div>

          {/* Top-right Color & Aspect readout */}
          <div className="absolute top-2.5 right-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase">
            <span>16:9 / 9:16</span>
            <span className="text-white/25">·</span>
            <span>RAW TO MASTER</span>
          </div>
        </div>

        {/* CENTERED HERO COPY & ACTIONS (z-20) */}
        <div className="relative z-20 mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-5 pt-14 pb-8 text-center sm:px-8 sm:pt-20">
          <m.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: STUDIO_EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#080A0F]/65 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[var(--brand-yellow)] uppercase backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-yellow)]" aria-hidden="true" />
            <span>Post-production &amp; motion studio</span>
          </m.div>

          <m.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: STUDIO_EASE }}
            className="font-display mt-5 text-balance text-[2.25rem] leading-[1.02] font-semibold tracking-[-0.04em] text-[#F5F6F8] sm:text-5xl lg:text-[4.5rem]"
          >
            Video editing and motion design.
          </m.h1>

          <m.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.14, ease: STUDIO_EASE }}
            className="mt-4 max-w-lg text-balance text-[0.95rem] leading-relaxed text-[#D0D6E2] sm:mt-5 sm:text-lg"
          >
            For creators and brands, from long-form edits to short-form cuts.
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.22, ease: STUDIO_EASE }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8"
          >
            {project && hasPlayableCut ? (
              <button
                ref={watchBtnRef}
                type="button"
                onClick={() => setModalOpen(true)}
                aria-label={`Watch the cut${duration ? ` (${duration})` : ""}: ${project.title}`}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#F5F6F8] px-7 py-3.5 text-sm font-semibold text-[#050608] shadow-[0_0_32px_rgba(255,255,255,0.2)] transition-all hover:bg-white active:scale-[0.98]"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Watch the cut</span>
                {duration && (
                  <span className="font-mono text-xs font-medium text-[#050608]/65">
                    {duration}
                  </span>
                )}
              </button>
            ) : project ? (
              <Link
                href={`/portfolio/${project.slug}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#F5F6F8] px-7 py-3.5 text-sm font-semibold text-[#050608] shadow-[0_0_32px_rgba(255,255,255,0.2)] transition-all hover:bg-white active:scale-[0.98]"
              >
                <span>Explore selected work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            ) : (
              <Link
                href="/services"
                className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#F5F6F8] px-7 py-3.5 text-sm font-semibold text-[#050608] shadow-[0_0_32px_rgba(255,255,255,0.2)] transition-all hover:bg-white active:scale-[0.98]"
              >
                <span>Explore services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}

            <Link
              href={HEADER_CTA_HREF}
              className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/18 bg-[#080A0F]/65 px-6 py-3.5 text-sm font-semibold text-[#F5F6F8] backdrop-blur-md transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)]"
            >
              <Phone className="h-3.5 w-3.5 text-[var(--brand-yellow)]" aria-hidden="true" />
              <span>{HEADER_CTA_LABEL}</span>
            </Link>
          </m.div>
        </div>

        {/* FLOATING NLE TIMELINE HUD BAR (anchored cleanly above the tool marquee) */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3, ease: STUDIO_EASE }}
          className="relative z-20 mx-auto w-full max-w-5xl px-4 pb-7 sm:px-6 sm:pb-10 lg:px-8"
        >
          <div className="flex flex-col gap-3 rounded-2xl border border-white/[0.10] bg-[#080A10]/72 px-4 py-3 shadow-[0_20px_60px_rgba(0,0,0,0.65)] backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:px-5">
            {/* Left: Timecode & Active Sequence */}
            <div className="flex items-center justify-between gap-3 sm:justify-start">
              <div className="flex items-center gap-2.5">
                <span className="rounded bg-[var(--brand-yellow)]/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--brand-yellow)]">
                  00:00:12:04
                </span>
                <span className="truncate text-xs font-medium text-white/75">
                  {project?.title ?? "Nocturne Optics: Master Cut"}
                </span>
              </div>
              <span className="font-mono text-[10px] tracking-[0.14em] text-white/40 uppercase sm:hidden">
                16:9 · 9:16
              </span>
            </div>

            {/* Center: Visual NLE Multi-Track Timeline Strip (Desktop/Tablet) */}
            <div
              aria-hidden="true"
              className="relative hidden h-9 flex-1 items-center overflow-hidden rounded-lg border border-white/[0.06] bg-[#050609]/85 px-2.5 md:flex"
            >
              <div className="flex w-full flex-col gap-1">
                {/* V2 Motion / Titles Track */}
                <div className="flex items-center gap-1.5">
                  <span className="w-5 font-mono text-[9px] text-white/35">V2</span>
                  <div className="flex flex-1 items-center gap-1">
                    <span className="h-1.5 w-[18%] rounded-sm bg-[var(--brand-yellow)]/70" />
                    <span className="h-1.5 w-[12%] rounded-sm bg-transparent" />
                    <span className="h-1.5 w-[28%] rounded-sm bg-[var(--brand-yellow)]/55" />
                    <span className="h-1.5 w-[22%] rounded-sm bg-[var(--brand-yellow)]/35" />
                  </div>
                </div>
                {/* V1 Graded Footage Track */}
                <div className="flex items-center gap-1.5">
                  <span className="w-5 font-mono text-[9px] text-white/35">V1</span>
                  <div className="flex flex-1 items-center gap-1">
                    <span className="h-1.5 w-[32%] rounded-sm bg-white/30" />
                    <span className="h-1.5 w-[24%] rounded-sm bg-white/22" />
                    <span className="h-1.5 w-[38%] rounded-sm bg-white/28" />
                  </div>
                </div>
                {/* A1 Audio Mix Track */}
                <div className="flex items-center gap-1.5">
                  <span className="w-5 font-mono text-[9px] text-white/35">A1</span>
                  <div className="flex flex-1 items-center gap-1">
                    <span className="h-1 w-full rounded-sm bg-emerald-400/35" />
                  </div>
                </div>
              </div>

              {/* Subtle animated #FFF33E Playhead */}
              <m.div
                initial={{ left: "16%" }}
                animate={{ left: ["16%", "84%", "16%"] }}
                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute inset-y-0 w-px bg-[var(--brand-yellow)] shadow-[0_0_8px_rgba(255,243,62,0.85)]"
              >
                <span className="absolute top-0 -left-[3px] h-1.5 w-[7px] rounded-b-sm bg-[var(--brand-yellow)]" />
              </m.div>
            </div>

            {/* Right: Format Specs + Quick Play */}
            <div className="hidden items-center gap-3 sm:flex">
              <span className="font-mono text-[10px] tracking-[0.14em] text-white/45 uppercase">
                16:9 · 9:16
              </span>
              {project && hasPlayableCut && (
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)]"
                >
                  <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                  <span>Play reel</span>
                </button>
              )}
            </div>
          </div>
        </m.div>
      </section>

      {modalOpen && project && (
        <StudioCutModal project={project} onClose={handleCloseModal} />
      )}
    </>
  );
}
