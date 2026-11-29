"use client";

import { MoveHorizontal } from "lucide-react";
import { useState } from "react";

const BEFORE_URL =
  "https://cdn.sanity.io/images/qr19d67t/review/16a1839280638d714ac950a8f7d9373ac1d59658-1280x720.jpg?w=1200&h=675&fit=crop&auto=format&q=82";
const AFTER_URL =
  "https://cdn.sanity.io/images/qr19d67t/review/05d833955250cea43520331cb5f13c55be3dc01b-1280x720.jpg?w=1200&h=675&fit=crop&auto=format&q=84";

const BREAKDOWN_PILLARS = [
  {
    label: "Color & Contrast",
    detail: "Flat log camera footage sculpted into deep pitch-black shadows with controlled highlights.",
  },
  {
    label: "Typography & HUD",
    detail: "Brand-matched lower-thirds and chapter cues locked cleanly inside mobile & desktop safe zones.",
  },
  {
    label: "Pacing & Retention",
    detail: "Dead air removed, shot order tightened, and visual rhythm engineered for completion rate.",
  },
];

export function BeforeAfterScrubber() {
  const [position, setPosition] = useState(52);

  return (
    <section
      aria-labelledby="before-after-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-[var(--brand-yellow)]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
                The craft difference · Studio Concept
              </p>
            </div>
            <h2
              id="before-after-heading"
              className="font-display mt-4 text-balance text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]"
            >
              Raw assembly vs. Story Zenic master
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base lg:col-span-5">
            Drag the divider across our Nocturne Optics studio concept to inspect how color grade, framing discipline and kinetic typography elevate raw footage.
          </p>
        </div>

        {/* Interactive Before/After split stage */}
        <div className="relative mt-8 aspect-video w-full select-none overflow-hidden rounded-xl border border-white/15 bg-black shadow-[0_24px_70px_rgba(0,0,0,0.65)] sm:mt-10">
          {/* AFTER (Full underlying layer — right side) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={AFTER_URL}
            alt="Story Zenic final graded and kinetic-titled master frame of Nocturne Optics"
            width={1200}
            height={675}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="h-full w-full object-cover"
          />

          {/* BEFORE (Clipped left layer) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BEFORE_URL}
              alt="Ungraded flat log camera assembly frame of Nocturne Optics before Story Zenic post-production"
              width={1200}
              height={675}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Razor-thin #FFF33E cut line & tactile drag handle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-[var(--brand-yellow)] shadow-[0_0_16px_rgba(255,243,62,0.65)]"
            style={{ left: `${position}%` }}
          >
            <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-black/20 bg-[var(--brand-yellow)] text-[#040507] shadow-xl">
              <MoveHorizontal className="h-5 w-5" />
            </div>
          </div>

          {/* Corner pills */}
          <span className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-full border border-white/15 bg-[#040507]/85 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-white/80 uppercase backdrop-blur-sm sm:text-[11px]">
            Before · Raw Log
          </span>
          <span className="pointer-events-none absolute right-3 bottom-3 z-10 rounded-full border border-[var(--brand-yellow)]/40 bg-[#040507]/85 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-[var(--brand-yellow)] uppercase backdrop-blur-sm sm:text-[11px]">
            After · Master Cut
          </span>

          {/* Full-area accessible range input for pointer, touch, and keyboard scrubbing */}
          <input
            type="range"
            min={5}
            max={95}
            value={position}
            onChange={(e) => setPosition(Number(e.target.value))}
            aria-label="Compare raw footage before and graded final cut after"
            className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>

        {/* 3 crisp craft pillars */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {BREAKDOWN_PILLARS.map((item, idx) => (
            <div
              key={item.label}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-5"
            >
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[var(--brand-yellow)] uppercase">
                0{idx + 1} · {item.label}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
