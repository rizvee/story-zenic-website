"use client";

import { m } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { useState } from "react";
import {
  REAL_YOUTUBE_PROJECTS,
  type RealYoutubeProject,
} from "@/lib/studio-showcase-data";

const FILTER_TABS = [
  { id: "all", label: "All work" },
  { id: "long-form", label: "Long-form" },
  { id: "ai-motion", label: "AI & Motion" },
  { id: "short-form", label: "Short-form" },
] as const;

type FilterTabId = (typeof FILTER_TABS)[number]["id"];

function YoutubeWorkCard({ project }: { project: RealYoutubeProject }) {
  const [playing, setPlaying] = useState(false);

  return (
    <article className="sz-glass-card group flex h-full flex-col overflow-hidden rounded-2xl">
      <div className="relative aspect-video w-full overflow-hidden bg-black">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${project.videoId}?autoplay=1&rel=0`}
            title={project.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${project.title} by ${project.channelName}`}
            className="relative block h-full w-full cursor-pointer text-left focus-visible:outline-none"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.thumbnail}
              alt={project.title}
              width={480}
              height={360}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/15" />

            <span className="sz-glass-pill absolute top-3 left-3 rounded-full px-3 py-1 text-[10px] font-semibold tracking-[0.12em] text-[var(--brand-yellow)] uppercase">
              {project.formatBadge}
            </span>

            <span className="sz-glass-pill pointer-events-none absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white transition-transform duration-300 group-hover:scale-110 group-hover:border-[var(--brand-yellow)] group-hover:text-[var(--brand-yellow)]">
              <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.channelAvatar}
                alt={project.channelName}
                width={32}
                height={32}
                loading="lazy"
                className="h-8 w-8 shrink-0 rounded-full border border-white/15 object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                  {project.channelName}
                </p>
                <p className="truncate text-[11px] text-[var(--text-muted)]">
                  {project.subscribers} subscribers · {project.categoryLabel}
                </p>
              </div>
            </div>
            <a
              href={`https://www.youtube.com/watch?v=${project.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} on YouTube`}
              className="sz-glass-pill inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/70 transition-colors hover:border-[var(--brand-yellow)]/50 hover:text-[var(--brand-yellow)]"
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <h3 className="font-display mt-3.5 text-lg font-semibold leading-snug text-[var(--text-primary)] sm:text-xl">
            {project.title}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            {project.summary}
          </p>
        </div>
      </div>
    </article>
  );
}

export function RealWorkGrid() {
  const [activeTab, setActiveTab] = useState<FilterTabId>("all");

  const filtered =
    activeTab === "all"
      ? REAL_YOUTUBE_PROJECTS
      : REAL_YOUTUBE_PROJECTS.filter((p) => p.category === activeTab);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter projects by format"
        className="flex flex-wrap items-center gap-2"
      >
        {FILTER_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`relative min-h-10 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.06em] transition-colors sm:text-sm ${
                isActive
                  ? "text-[#050608]"
                  : "sz-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {isActive && (
                <m.span
                  layoutId="real-work-tab-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#F5F6F8]"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Symmetrical 2x2 grid for 4 items (zero orphan bottom card) */}
      <div
        className={`mt-8 grid grid-cols-1 gap-6 ${
          filtered.length === 1 ? "mx-auto max-w-2xl" : "md:grid-cols-2"
        }`}
      >
        {filtered.map((project) => (
          <YoutubeWorkCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
