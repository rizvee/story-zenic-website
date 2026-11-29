"use client";

import { AnimatePresence, m } from "framer-motion";
import { useState } from "react";
import { ScrollReveal } from "@/components/MotionReveal";
import { MILESTONE_DECK_CARDS } from "@/lib/studio-showcase-data";

export function ProudMomentsDeck() {
  const [activeIndex, setActiveIndex] = useState(2);
  const activeCard = MILESTONE_DECK_CARDS[activeIndex] ?? MILESTONE_DECK_CARDS[0];

  return (
    <section
      aria-labelledby="proud-moments-heading"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]"
    >
      {/* Ambient studio glow behind the fanned deck */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--brand-yellow)]/[0.055] blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <ScrollReveal>
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
              Studio showcase · Hover or tap a frame
            </p>
            <h2
              id="proud-moments-heading"
              className="font-display mx-auto mt-3 max-w-3xl text-balance text-3xl leading-[0.98] font-bold tracking-[-0.04em] text-[var(--text-primary)] uppercase sm:text-5xl lg:text-6xl"
            >
              Crafted cuts, frame by frame
            </h2>
          </div>
        </ScrollReveal>

        {/* Interactive Cuetone-style Fanned Card Deck */}
        <div
          className="mt-10 flex items-center justify-center overflow-x-auto pt-8 pb-6 sm:mt-12 sm:overflow-visible"
          role="tablist"
          aria-label="Studio cut highlights"
        >
          <div className="flex items-center justify-center px-4">
            {MILESTONE_DECK_CARDS.map((card, index) => {
              const isActive = index === activeIndex;
              const offsetFromActive = index - activeIndex;
              const shiftX =
                offsetFromActive === 0
                  ? 0
                  : offsetFromActive < 0
                    ? -14
                    : 14;

              return (
                <m.button
                  key={card.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`${card.title} (${card.tag})`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  animate={{
                    rotate: isActive ? 0 : card.rotation,
                    scale: isActive ? 1.14 : 0.94,
                    y: isActive ? -16 : Math.abs(offsetFromActive) * 4,
                    x: shiftX,
                    zIndex: isActive ? 30 : 10 - Math.abs(offsetFromActive),
                  }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  className={`group relative -ml-6 aspect-[16/11] w-40 shrink-0 overflow-hidden rounded-2xl border bg-[#07090F] text-left shadow-[0_20px_50px_rgba(0,0,0,0.7)] first:ml-0 focus-visible:outline-none sm:-ml-8 sm:w-48 md:w-56 ${
                    isActive
                      ? "border-[var(--brand-yellow)]/75 ring-2 ring-[var(--brand-yellow)]/25"
                      : "border-white/15 opacity-80 hover:opacity-100"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.image}
                    alt={card.title}
                    width={480}
                    height={330}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />
                  <span className="sz-glass-pill absolute bottom-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.1em] text-white uppercase">
                    {card.tag}
                  </span>
                </m.button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Cross-Fading Readout Underneath Deck */}
        <div className="mx-auto mt-4 min-h-[84px] max-w-xl text-center">
          <AnimatePresence mode="wait">
            <m.div
              key={activeCard.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[var(--brand-yellow)] uppercase">
                {activeCard.date}
              </p>
              <h3 className="font-display mt-1.5 text-lg font-semibold text-[var(--text-primary)] sm:text-2xl">
                {activeCard.title}
              </h3>
              <p className="mt-1 text-[11px] font-medium tracking-[0.14em] text-[var(--text-muted)] uppercase">
                {activeCard.subtitle}
              </p>
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
