"use client";

import { ArrowRight, Play } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  buildBackdropPosterUrl,
  HERO_BACKDROP,
} from "@/lib/hero-backdrop";
import {
  getBackgroundPaused,
  getInitialBackgroundPaused,
  subscribeToBackgroundMotion,
} from "@/lib/background-motion-preference";
import type { ProjectSummary } from "@/sanity/lib/types";

// Deferred player modal: zero player JS or full-edit bytes loaded before deliberate Watch the cut click
const StudioCutModal = dynamic(
  () => import("@/components/StudioCutModal").then((m) => m.StudioCutModal),
  { ssr: false }
);

interface StudioAnnotatedHeroProps {
  project: ProjectSummary | null;
}

const WORKFLOW_MARKS = [
  { name: "Claude", file: "claude", position: "left-[7%] top-[46%]" },
  { name: "ChatGPT", file: "chatgpt", position: "left-[18%] top-[65%]" },
  { name: "Gemini", file: "gemini", position: "left-[22%] top-[65%]" },
  { name: "Grok", file: "grok", position: "left-[33%] top-[83%]" },
  { name: "Adobe Premiere Pro", file: "premiere", position: "left-[93%] top-[46%]" },
  { name: "Adobe After Effects", file: "aftereffects", position: "left-[80%] top-[65%]" },
  { name: "Blender", file: "blender", position: "left-[67%] top-[83%]" },
] as const;

const PLATFORM_MARKS = [
  { name: "Facebook", file: "facebook", position: "left-[5.5%] top-[74%]" },
  { name: "Instagram", file: "instagram", position: "left-[12%] top-[83%]" },
  { name: "YouTube", file: "youtube", position: "left-[88%] top-[83%]" },
  { name: "TikTok", file: "tiktok", position: "left-[94.5%] top-[74%]" },
] as const;

const HERO_MARKS = [...WORKFLOW_MARKS, ...PLATFORM_MARKS];

function HeroMark({ name, file }: (typeof HERO_MARKS)[number]) {
  return (
    // Tiny original vector marks do not need runtime image optimization.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/marks/${file}.svg`}
      alt={name}
      title={name}
      width={32}
      height={32}
      decoding="async"
      draggable={false}
      className="size-[18px] shrink-0 object-contain opacity-70 invert md:size-7 lg:size-8"
    />
  );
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
        className="relative isolate flex min-h-[640px] flex-col justify-between overflow-hidden bg-[#050506] pt-16 sm:min-h-[680px] md:min-h-[760px] lg:min-h-[820px]"
      >
        {/* Full-bleed backdrop behind header and stepped frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#050506]"
        >
          {/* Poster-first responsive still: server-rendered at first paint */}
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

          {/* Subtle dark scrim for text contrast and bottom dissolve */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(5,5,6,0.84) 0%, rgba(5,5,6,0.56) 28%, rgba(5,5,6,0.22) 58%, rgba(5,5,6,0.78) 88%, #050506 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 68% 46% at 50% 34%, rgba(5,5,6,0.66) 0%, rgba(5,5,6,0.12) 72%, transparent 100%)",
            }}
          />
        </div>

        {/* Desktop stepped graphite geometry with soft bottom fade into page canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 hidden overflow-hidden md:block"
          style={{
            maskImage:
              "linear-gradient(to bottom, #000 0%, #000 68%, rgba(0,0,0,0.55) 84%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, #000 0%, #000 68%, rgba(0,0,0,0.55) 84%, transparent 100%)",
          }}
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
                <stop offset="100%" stopColor="#050506" />
              </linearGradient>
              <linearGradient id="sz-hero-face-r" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#1A1E28" />
                <stop offset="42%" stopColor="#10131A" />
                <stop offset="85%" stopColor="#080A0E" />
                <stop offset="100%" stopColor="#050506" />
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
                <stop offset="80%" stopColor="rgba(255,243,62,0.52)" />
                <stop offset="100%" stopColor="rgba(255,243,62,0)" />
              </linearGradient>
              <linearGradient id="sz-hero-rim-r" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(255,255,255,0.14)" />
                <stop offset="56%" stopColor="rgba(255,255,255,0.28)" />
                <stop offset="80%" stopColor="rgba(255,243,62,0.52)" />
                <stop offset="100%" stopColor="rgba(255,243,62,0)" />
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

        </div>

        {/* Bottom atmospheric blend into page background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[12] hidden h-44 md:block"
          style={{
            background:
              "linear-gradient(180deg, rgba(5,5,6,0) 0%, rgba(5,5,6,0.48) 52%, rgba(5,5,6,0.92) 86%, #050506 100%)",
          }}
        />

        <div
          role="group"
          aria-label="Workflow tools and publishing platforms"
          className="pointer-events-none absolute inset-0 z-[15] hidden md:block"
        >
          {HERO_MARKS.map((mark) => (
            <span
              key={mark.file}
              className={`absolute -translate-x-1/2 -translate-y-1/2 ${mark.position}`}
            >
              <HeroMark {...mark} />
            </span>
          ))}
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
                aria-label={`Watch the cut${duration ? ` (${duration})` : ""}: ${project.title}`}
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

        <div
          role="group"
          aria-label="Workflow tools and publishing platforms"
          className="relative z-20 mt-auto flex flex-col gap-3 bg-gradient-to-b from-[#050506]/70 via-[#050506]/95 to-[#050506] px-5 py-5 md:hidden"
        >
          {[WORKFLOW_MARKS, PLATFORM_MARKS].map((marks) => (
            <div key={marks[0].file} className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              {marks.map((mark) => <HeroMark key={mark.file} {...mark} />)}
            </div>
          ))}
        </div>
      </section>

      {modalOpen && project && (
        <StudioCutModal project={project} onClose={handleCloseModal} />
      )}
    </>
  );
}
