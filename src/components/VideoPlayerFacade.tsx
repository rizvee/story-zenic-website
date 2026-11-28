"use client";

import { ExternalLink, Play, RotateCw } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { VideoSource } from "@/sanity/lib/types";

interface VideoPlayerFacadeProps {
  title: string;
  posterUrl: string | null;
  posterAlt: string;
  videoSource?: VideoSource | null;
}

function resolveEmbedUrl(videoSource?: VideoSource | null): {
  type: "iframe" | "video" | "none";
  src: string;
} {
  if (!videoSource?.url) return { type: "none", src: "" };
  const url = videoSource.url.trim();

  if (videoSource.provider === "directUrl" || /\.(mp4|webm|mov)(\?.*)?$/i.test(url)) {
    return { type: "video", src: url };
  }

  // YouTube parsing -> privacy-enhanced youtube-nocookie.com
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  if (ytMatch?.[1]) {
    return {
      type: "iframe",
      src: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?autoplay=1&rel=0`,
    };
  }

  // Vimeo parsing
  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch?.[1]) {
    return {
      type: "iframe",
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1&dnt=1`,
    };
  }

  return { type: "none", src: "" };
}

export function VideoPlayerFacade({
  title,
  posterUrl,
  posterAlt,
  videoSource,
}: VideoPlayerFacadeProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const resolved = resolveEmbedUrl(videoSource);
  const isVertical = videoSource?.aspectRatio === "9:16";
  const isSquare = videoSource?.aspectRatio === "1:1";

  const frameClass = isVertical
    ? "mx-auto aspect-[9/16] max-w-sm"
    : isSquare
      ? "mx-auto aspect-square max-w-xl"
      : "aspect-video w-full";

  const visiblePlayLabel = `Watch edit${videoSource?.duration ? ` (${videoSource.duration})` : ""}`;

  const handleRetry = () => {
    setHasError(false);
    setAttempt((n) => n + 1);
    setIsPlaying(true);
  };

  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] ${frameClass}`}
    >
      {isPlaying && hasError ? (
        <div
          role="alert"
          className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[#07090D] p-6 text-center"
        >
          <p className="font-display text-base font-semibold text-[var(--text-primary)]">
            Unable to load video playback
          </p>
          <p className="max-w-xs text-xs leading-relaxed text-[var(--text-secondary)]">
            Check your connection and retry inline playback, or open the media file directly.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--brand-yellow)] px-5 py-2.5 text-xs font-semibold text-[var(--brand-ink)] transition-colors hover:bg-[var(--brand-yellow-hover)]"
            >
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              Retry playback
            </button>
            {videoSource?.url && (
              <a
                href={videoSource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/20 px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)]"
              >
                Open video source
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      ) : isPlaying && resolved.type === "iframe" ? (
        <iframe
          key={`iframe-${attempt}`}
          src={resolved.src}
          title={`Video player for ${title}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          onError={() => setHasError(true)}
          className="h-full w-full border-0"
        />
      ) : isPlaying && resolved.type === "video" ? (
        <video
          key={`video-${attempt}`}
          src={resolved.src}
          poster={posterUrl ?? undefined}
          controls
          autoPlay
          playsInline
          onError={() => setHasError(true)}
          aria-label={`Video player for ${title}`}
          className="h-full w-full bg-black object-contain"
        />
      ) : (
        <>
          {posterUrl ? (
            <Image
              src={posterUrl}
              alt={posterAlt}
              fill
              priority
              sizes={isVertical ? "(max-width: 768px) 92vw, 384px" : "(max-width: 768px) 100vw, 1152px"}
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[var(--bg-elevated)]" />
          )}

          {resolved.type !== "none" && (
            <div className="absolute inset-0 flex items-center justify-center bg-[var(--bg-canvas)]/35">
              <button
                type="button"
                onClick={() => {
                  setHasError(false);
                  setIsPlaying(true);
                }}
                aria-label={`${visiblePlayLabel} — ${title}`}
                className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-[var(--brand-yellow)] px-6 py-3.5 text-sm font-semibold text-[var(--brand-ink)] shadow-lg transition-transform hover:scale-[1.03] hover:bg-[var(--brand-yellow-hover)]"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>{visiblePlayLabel}</span>
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
