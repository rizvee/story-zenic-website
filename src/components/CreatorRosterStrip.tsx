"use client";

import { m } from "framer-motion";
import { ShieldCheck, UserRound } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/MotionReveal";
import { CREATOR_ROSTER } from "@/lib/studio-showcase-data";

export function CreatorRosterStrip() {
  return (
    <section
      aria-labelledby="roster-heading"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.03] blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <ScrollReveal>
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
              Client roster · Sample preview
            </p>
            <h2
              id="roster-heading"
              className="font-display mt-3 text-balance text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl"
            >
              Some of the channels we build for
            </h2>
          </div>
        </ScrollReveal>

        <StaggerContainer className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {CREATOR_ROSTER.map((creator) => (
            <StaggerItem key={creator.name}>
              <m.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 360, damping: 26 }}
                className="group flex flex-col items-center text-center"
              >
                {/* Vidpros-inspired vertical capsule frame in dark WithGlide liquid glass */}
                <div
                  className="sz-glass-card relative flex h-44 w-28 items-center justify-center overflow-hidden rounded-full sm:h-48 sm:w-32"
                  style={{
                    background: `radial-gradient(circle at 50% 25%, ${creator.accentFrom}, ${creator.accentTo})`,
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/15 transition-all duration-300 group-hover:ring-[var(--brand-yellow)]/50"
                  />

                  {creator.isAnonymous ? (
                    <div className="flex flex-col items-center gap-2 text-white/80">
                      <ShieldCheck
                        className="h-10 w-10 text-[var(--brand-yellow)]/85"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-white/60 uppercase">
                        NDA
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-1.5">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white/85 backdrop-blur-md">
                        <UserRound className="h-7 w-7 text-white/75" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[var(--brand-yellow)] uppercase">
                        {creator.initials}
                      </span>
                    </div>
                  )}
                </div>

                <p className="mt-4 text-sm font-medium text-[var(--text-secondary)]">
                  {creator.name}
                </p>
                <p className="font-display mt-1 text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
                  {creator.metric}
                </p>
                <p className="mt-0.5 text-[10px] font-semibold tracking-[0.18em] text-[var(--text-muted)] uppercase">
                  {creator.metricLabel}
                </p>
              </m.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
