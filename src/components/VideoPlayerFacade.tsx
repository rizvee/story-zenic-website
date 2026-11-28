"use client";

import { Play } from "lucide-react";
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
  const resolved = resolveEmbedUrl(videoSource);
  const isVertical = videoSource?.aspectRatio === "9:16";
  const isSquare = videoSource?.aspectRatio === "1:1";

  const frameClass = isVertical
    ? "mx-auto aspect-[9/16] max-w-sm"
    : isSquare
      ? "mx-auto aspect-square max-w-xl"
      : "aspect-video w-full";

  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] ${frameClass}`}
    >
      {isPlaying && resolved.type === "iframe" ? (
        <iframe
          src={resolved.src}
          title={`Video player for ${title}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full border-0"
        />
      ) : isPlaying && resolved.type === "video" ? (
        <video
          src={resolved.src}
          poster={posterUrl ?? undefined}
          controls
          autoPlay
          playsInline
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
              sizes="(max-width: 768px) 100vw, 1152px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[var(--bg-elevated)]" />
          )}

          {resolved.type !== "none" && (
            <div className="absolute inset-0 flex items-center justify-center bg-[var(--bg-canvas)]/35">
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                aria-label={`Play video for ${title}`}
                className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-[var(--brand-yellow)] px-6 py-3.5 text-sm font-semibold text-[var(--brand-ink)] shadow-lg transition-transform hover:scale-[1.03] hover:bg-[var(--brand-yellow-hover)]"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>
                  Watch edit{videoSource?.duration ? ` (${videoSource.duration})` : ""}
                </span>
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
