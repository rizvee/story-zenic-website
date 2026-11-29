"use client";

import { Play, Volume2 } from "lucide-react";
import { useState } from "react";
import { ScrollReveal } from "@/components/MotionReveal";

export function BrandReelSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section
      aria-labelledby="brand-reel-heading"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--brand-yellow)]/[0.06] blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-[var(--brand-yellow)]" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
                  Story Zenic · Brand Film
                </p>
              </div>
              <h2
                id="brand-reel-heading"
                className="font-display mt-3 text-balance text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]"
              >
                We don&apos;t just edit videos. We shape stories.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base lg:col-span-5">
              Watch our 29-second studio overview covering long-form YouTube, short-form Reels, SaaS promos, and VSLs.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="sz-glass-card relative mt-8 aspect-video w-full overflow-hidden rounded-2xl bg-black sm:mt-10">
            {playing ? (
              <video
                src="/video/storyzenic-reel.mp4"
                poster="/video/storyzenic-reel-poster.jpg"
                controls
                autoPlay
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label="Play Story Zenic Brand Film (00:29 with sound)"
                className="group relative block h-full w-full cursor-pointer text-left focus-visible:outline-none"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/video/storyzenic-reel-poster.jpg"
                  alt="Story Zenic team and brand reel preview"
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover:scale-[1.025]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/20" />

                <span className="sz-glass-pill absolute top-4 left-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-white uppercase">
                  <Volume2 className="h-3.5 w-3.5 text-[var(--brand-yellow)]" aria-hidden="true" />
                  <span>00:29 · With SFX</span>
                </span>

                <span className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#F5F6F8] text-[#050608] shadow-[0_0_40px_rgba(255,243,62,0.35)] transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                  <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                </span>

                <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[var(--brand-yellow)] uppercase">
                      Official Studio Promo
                    </p>
                    <p className="font-display mt-1 text-base font-semibold text-white sm:text-xl">
                      Long-form, Short-form, SaaS Videos &amp; VSLs
                    </p>
                  </div>
                  <span className="sz-glass-pill hidden rounded-full px-3.5 py-1.5 text-xs font-semibold text-white sm:inline-flex">
                    Click to play
                  </span>
                </div>
              </button>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
