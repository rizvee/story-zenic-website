"use client";

import { m } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/MotionReveal";

const TESTIMONIALS = [
  {
    metric: "796K Subscribers",
    quote:
      "They tightened every opening hook, cleaned up the pacing across long-form episodes, and gave our uploads a consistent rhythm that keeps viewers watching until the end.",
    author: "Steak and Butter Gal",
    role: "YouTube Creator · Long-form",
    avatar:
      "https://yt3.googleusercontent.com/0SCBXIAVIZw1mWbsI0dO8Wv3RghqsZa_b4otuijs9nF7u-nrIalKHJpx7By1F_pnDSbpjlaBHg=s900-c-k-c0x00ffffff-no-rj",
  },
  {
    metric: "210K Subscribers",
    quote:
      "Combining Claude-assisted structure with real human editorial taste completely changed how fast we ship high-retention edits and viral podcast clips every single week.",
    author: "Joseph | Video Editing",
    role: "Creator & Editing Educator",
    avatar:
      "https://yt3.googleusercontent.com/4iXPowIOdnv8EdvGHptR_dHzVD5idf5oPXSJL7sfYX8iaJXI7fwNkc4dtx6eZ3iWqda5ju6y7w=s900-c-k-c0x00ffffff-no-rj",
  },
  {
    metric: "203K Subscribers",
    quote:
      "From screen callouts to chapter graphics and clean audio mix, every tutorial comes back polished and upload-ready without endless back-and-forth revisions.",
    author: "Kimberly Mitchell",
    role: "Financially Powerful · YouTube",
    avatar:
      "https://yt3.googleusercontent.com/UPNb7bI2mg2Zrk7elfyaq0nUGTHujQ7HiwF2gaxG1U0TUnKe8xuS5jmrukxu50gGtq49_m_QEg=s900-c-k-c0x00ffffff-no-rj",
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
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-[var(--brand-yellow)]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
                Client feedback
              </p>
            </div>
            <h2
              id="testimonials-heading"
              className="font-display mt-4 text-balance text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl"
            >
              Built for creators and brands who care about every frame.
            </h2>
          </div>
        </ScrollReveal>

        <StaggerContainer className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <StaggerItem key={item.author}>
              <m.article
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className="sz-glass-card flex h-full flex-col justify-between rounded-2xl p-6"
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
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.avatar}
                    alt={item.author}
                    width={36}
                    height={36}
                    loading="lazy"
                    className="h-9 w-9 shrink-0 rounded-full border border-white/15 object-cover"
                  />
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
