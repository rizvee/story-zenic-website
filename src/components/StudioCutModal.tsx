"use client";

import { ArrowUpRight, ExternalLink, RotateCw, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { buildResponsiveImageUrl } from "@/sanity/lib/image";
import type { ProjectSummary } from "@/sanity/lib/types";

interface StudioCutModalProps {
  project: ProjectSummary;
  onClose: () => void;
}

function resolveVideo(project: ProjectSummary): {
  type: "video" | "iframe" | "none";
  src: string;
} {
  const url = project.videoSource?.url?.trim();
  if (!url) return { type: "none", src: "" };
  if (
    project.videoSource?.provider === "directUrl" ||
    /\.(mp4|webm|mov)(\?.*)?$/i.test(url)
  ) {
    return { type: "video", src: url };
  }
  const yt = url.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  if (yt?.[1]) {
    return {
      type: "iframe",
      src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0`,
    };
  }
  const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm?.[1]) {
    return {
      type: "iframe",
      src: `https://player.vimeo.com/video/${vm[1]}?autoplay=1&dnt=1`,
    };
  }
  return { type: "none", src: "" };
}

export function StudioCutModal({ project, onClose }: StudioCutModalProps) {
  const [hasError, setHasError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const playable = resolveVideo(project);
  const posterUrl = buildResponsiveImageUrl(
    project.heroStill ?? project.cardImage ?? project.coverImage,
    1280,
    720,
    80
  );

  useEffect(() => {
    closeBtnRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const handleRetry = () => {
    setHasError(false);
    setAttempt((n) => n + 1);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Watch edit: ${project.title}`}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#020305]/92 p-4 backdrop-blur-md sm:p-6"
    >
      <div className="w-full max-w-4xl overflow-hidden rounded-xl border border-white/15 bg-[#07090D] shadow-[0_32px_90px_rgba(0,0,0,0.85)]">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase">
              {project.editorialLabel && (
                <span className="text-[var(--brand-yellow)]">{project.editorialLabel}</span>
              )}
              {project.videoSource?.duration && (
                <span className="text-[var(--text-muted)]">{project.videoSource.duration}</span>
              )}
            </div>
            <p className="font-display truncate text-sm font-semibold text-[var(--text-primary)] sm:text-base">
              {project.title}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href={`/portfolio/${project.slug}`}
              onClick={onClose}
              className="hidden min-h-10 items-center gap-1 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)] sm:inline-flex"
            >
              Case study
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close video player"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[var(--text-primary)] transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative aspect-video w-full bg-black">
          {hasError ? (
            <div
              role="alert"
              className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center"
            >
              <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                Unable to load video playback
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--brand-yellow)] px-5 py-2 text-xs font-semibold text-[var(--brand-ink)]"
                >
                  <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                  Retry playback
                </button>
                {project.videoSource?.url && (
                  <a
                    href={project.videoSource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    Open video source
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          ) : playable.type === "iframe" ? (
            <iframe
              key={`modal-iframe-${attempt}`}
              src={playable.src}
              title={`Video player for ${project.title}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              onError={() => setHasError(true)}
              className="h-full w-full border-0"
            />
          ) : playable.type === "video" ? (
            <video
              key={`modal-video-${attempt}`}
              src={playable.src}
              poster={posterUrl ?? undefined}
              controls
              autoPlay
              playsInline
              onError={() => setHasError(true)}
              aria-label={`Video player for ${project.title}`}
              className="h-full w-full bg-black object-contain"
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
