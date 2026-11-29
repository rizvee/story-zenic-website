"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ScrollReveal } from "@/components/MotionReveal";
import { STUDIO_METRICS, type StudioMetricItem } from "@/lib/studio-showcase-data";

function AnimatedNumber({ item, active }: { item: StudioMetricItem; active: boolean }) {
  const [display, setDisplay] = useState(item.value);
  const isDecimal = !Number.isInteger(item.value);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame = 0;
    const duration = 950;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = item.value * eased;
      setDisplay(isDecimal ? Number(current.toFixed(1)) : Math.round(current));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, item.value, isDecimal]);

  return (
    <span>
      {item.prefix ?? ""}
      {isDecimal ? display.toFixed(1) : display}
      {item.suffix}
    </span>
  );
}

export function StudioMetricsBand() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <section
      aria-labelledby="metrics-heading"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
    >
      {/* Subtle volumetric ambient light behind glass container */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--brand-yellow)]/[0.06] blur-[110px]"
      />

      <div ref={ref} className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <ScrollReveal>
          <div className="sz-glass-card rounded-2xl p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-4">
                <div className="flex items-center gap-2.5">
                  <span className="h-px w-5 bg-[var(--brand-yellow)]" aria-hidden="true" />
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
                    At a glance · Sample metrics
                  </p>
                </div>
                <h2
                  id="metrics-heading"
                  className="font-display mt-3 text-balance text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-3xl"
                >
                  Story Zenic delivers.
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Built for creators, agencies, and brands that publish on a consistent schedule.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:col-span-8">
                {STUDIO_METRICS.map((item) => (
                  <div
                    key={item.label}
                    className="border-l border-white/12 pl-4 sm:pl-5"
                  >
                    <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-3xl lg:text-[2.1rem]">
                      <AnimatedNumber item={item} active={inView} />
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]/90 sm:text-sm">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-muted)]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
