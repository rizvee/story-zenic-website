"use client";

import { m } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/MotionReveal";
import { AUDIENCE_SEGMENTS } from "@/lib/studio-showcase-data";

export function AudienceNicheCards() {
  return (
    <section
      aria-labelledby="audience-heading"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
    >
      {/* Volumetric glass backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-1/4 h-72 w-96 rounded-full bg-[var(--brand-yellow)]/[0.05] blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
              Who we edit for
            </p>
            <h2
              id="audience-heading"
              className="font-display mt-3 text-balance text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]"
            >
              Built for agencies, creators, and brands who{" "}
              <span className="text-[var(--brand-yellow)]">ship every week</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Whether you run a multi-client agency roster or a weekly flagship channel, our post-production team scales with your calendar.
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {AUDIENCE_SEGMENTS.map((seg) => (
            <StaggerItem key={seg.id}>
              <m.article
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className={`sz-glass-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7 ${
                  seg.featured ? "border-[var(--brand-yellow)]/35" : ""
                }`}
              >
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl">
                    {seg.title}
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {seg.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`sz-glass-pill rounded-full px-3 py-1 text-xs font-medium ${
                          seg.featured
                            ? "border-[var(--brand-yellow)]/25 text-[var(--brand-yellow)]"
                            : "text-white/80"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {seg.summary}
                  </p>
                </div>

                <div className="mt-7 border-t border-white/[0.08] pt-4">
                  <Link
                    href={seg.href}
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-yellow)] transition-colors hover:text-[var(--brand-yellow-hover)]"
                  >
                    <span>{seg.ctaLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </m.article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
