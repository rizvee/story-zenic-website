"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { buildResponsiveImageUrl } from "@/sanity/lib/image";
import { CATEGORY_LABELS, type ProjectSummary } from "@/sanity/lib/types";

interface ProjectCardProps {
  project: ProjectSummary;
  priority?: boolean;
}

function getDirectPreviewMp4(project: ProjectSummary): string | null {
  const url = project.videoSource?.url?.trim();
  if (!url) return null;
  if (
    project.videoSource?.provider === "directUrl" ||
    /\.(mp4|webm)(\?.*)?$/i.test(url)
  ) {
    return url;
  }
  return null;
}

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  const cardSource = project.cardImage ?? project.coverImage;
  const imageUrl = buildResponsiveImageUrl(cardSource, 1280, 720);
  const altText =
    cardSource?.alt || project.coverImage?.alt || `${project.title} frame`;
  const previewMp4 = getDirectPreviewMp4(project);

  // Hover-to-play live muted preview (Preymaker / Cuetone / Piven Ilya pattern)
  // Zero <video> tags or bytes requested until deliberate pointer hover/focus
  const [hoverPreview, setHoverPreview] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);

  const handleEnter = () => {
    if (!previewMp4) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    setHoverPreview(true);
  };

  const handleLeave = () => {
    setHoverPreview(false);
    setVideoLoaded(false);
  };

  return (
    <article
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="group flex flex-col"
    >
      <Link
        href={`/portfolio/${project.slug}`}
        onFocus={handleEnter}
        onBlur={handleLeave}
        className="relative block aspect-video w-full overflow-hidden rounded-lg border border-white/10 bg-[var(--bg-surface)] transition-all duration-300 ease-[var(--ease-out-quint)] group-hover:border-white/25 active:scale-[0.99]"
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={altText}
            fill
            priority={priority}
            fetchPriority={priority ? "high" : undefined}
            sizes="(max-width: 768px) 92vw, 50vw"
            className="object-cover transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[var(--bg-elevated)] text-xs tracking-[0.16em] text-[var(--text-muted)] uppercase">
            {CATEGORY_LABELS[project.category] ?? project.category}
          </div>
        )}

        {hoverPreview && previewMp4 && (
          <video
            src={previewMp4}
            muted
            loop
            autoPlay
            playsInline
            preload="metadata"
            onCanPlay={() => setVideoLoaded(true)}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              videoLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#020305]/70 to-transparent"
        />

        {project.editorialLabel && (
          <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-[#040507]/85 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.1em] text-[var(--text-primary)] uppercase backdrop-blur-sm">
            {project.editorialLabel}
          </span>
        )}

        <div className="absolute right-3 bottom-3 flex items-center gap-2">
          {hoverPreview && videoLoaded && (
            <span className="rounded bg-[#040507]/85 px-2 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-[var(--brand-yellow)] uppercase">
              Preview
            </span>
          )}
          {project.videoDuration && (
            <span className="rounded bg-[var(--bg-canvas)]/85 px-2 py-0.5 text-xs font-medium text-[var(--text-primary)]">
              {project.videoDuration}
            </span>
          )}
        </div>
      </Link>

      <div className="mt-4 flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase">
            <span className="text-[var(--brand-yellow)]">
              {CATEGORY_LABELS[project.category] ?? project.category}
            </span>
            {project.videoSource?.aspectRatio && (
              <>
                <span className="text-white/25" aria-hidden="true">/</span>
                <span className="text-[var(--text-muted)]">
                  {project.videoSource.aspectRatio}
                </span>
              </>
            )}
          </div>
          <h3 className="font-display mt-1.5 text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl">
            <Link
              href={`/portfolio/${project.slug}`}
              className="transition-colors hover:text-[var(--brand-yellow)]"
            >
              {project.title}
            </Link>
          </h3>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.summary}
          </p>
        </div>

        <div className="mt-3.5">
          <Link
            href={`/portfolio/${project.slug}`}
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--brand-yellow)]"
          >
            Open study
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
