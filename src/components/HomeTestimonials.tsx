"use client";

import { m } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/MotionReveal";

const TESTIMONIALS = [
  {
    metric: "2.4x Avg Watch Time",
    format: "YouTube Long-form",
    quote:
      "They rebuilt our opening 30 seconds, tightened every interview pause, and gave our channel a repeatable lower-third system. Audience retention jumped on the very first upload.",
    author: "Creator Channel Partner",
    role: "Tech & Documentary YouTube (Sample Review)",
    initials: "CC",
  },
  {
    metric: "48h First Cut",
    format: "Reels & Shorts",
    quote:
      "Instead of lazy auto-crops, Story Zenic reframes every vertical shot and times animated captions to the beat. Our short-form output went from occasional posts to a weekly machine.",
    author: "Brand Growth Lead",
    role: "DTC Lifestyle Brand (Sample Review)",
    initials: "BG",
  },
  {
    metric: "16:9 + 9:16 Master",
    format: "Motion & Color Grade",
    quote:
      "Raw camera footage came back looking like a commercial spot. DaVinci color grading, After Effects titles, and clean audio mix all landed on schedule without back-and-forth chaos.",
    author: "Founder & Podcast Host",
    role: "B2B Media Studio (Sample Review)",
    initials: "FP",
  },
];

export function HomeTestimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-[var(--brand-yellow)]" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
                  Client feedback · Studio preview
                </p>
              </div>
              <h2
                id="testimonials-heading"
                className="font-display mt-4 text-balance text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl"
              >
                Built for creators and brands who care about every frame.
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-[var(--text-muted)]">
              Sample review layout ready to swap with verified client testimonials.
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <StaggerItem key={item.author}>
              <m.article
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className="sz-panel flex h-full flex-col justify-between rounded-xl p-6 transition-colors hover:border-white/22"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-[var(--brand-yellow)]/30 bg-[var(--brand-yellow)]/10 px-3 py-1 text-[11px] font-semibold tracking-[0.08em] text-[var(--brand-yellow)] uppercase">
                      {item.metric}
                    </span>
                    <Quote className="h-4 w-4 text-white/25" aria-hidden="true" />
                  </div>

                  <div className="mt-4 flex items-center gap-1" aria-label="5 out of 5 rating">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-[var(--brand-yellow)] text-[var(--brand-yellow)]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-white/[0.08] pt-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#121622] text-xs font-semibold text-[var(--brand-yellow)]">
                    {item.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                      {item.author}
                    </p>
                    <p className="truncate text-xs text-[var(--text-muted)]">
                      {item.role}
                    </p>
                  </div>
                </div>
              </m.article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
