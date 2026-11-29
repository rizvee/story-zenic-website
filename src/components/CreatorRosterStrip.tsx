"use client";

import { m } from "framer-motion";
import { ShieldCheck } from "lucide-react";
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
        className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--brand-yellow)]/[0.045] blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <ScrollReveal>
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
              Creators &amp; channels
            </p>
            <h2
              id="roster-heading"
              className="font-display mt-3 text-balance text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl"
            >
              Some of our clients &amp; featured channels
            </h2>
          </div>
        </ScrollReveal>

        <StaggerContainer className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {CREATOR_ROSTER.map((creator) => {
            const inner = (
              <m.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 360, damping: 26 }}
                className="group flex flex-col items-center text-center"
              >
                {/* Vertical capsule portrait frame in dark WithGlide glass */}
                <div className="sz-glass-card relative flex h-44 w-28 items-center justify-center overflow-hidden rounded-full bg-[#0A0C12] sm:h-48 sm:w-32">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 rounded-full ring-1 ring-inset ring-white/15 transition-all duration-300 group-hover:ring-[var(--brand-yellow)]/60"
                  />

                  {creator.isAnonymous || !creator.avatar ? (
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
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={creator.avatar}
                        alt={creator.name}
                        width={160}
                        height={240}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
                      />
                    </>
                  )}
                </div>

                <p className="mt-4 text-sm font-medium text-[var(--text-primary)] transition-colors group-hover:text-[var(--brand-yellow)]">
                  {creator.name}
                </p>
                <p className="font-display mt-1 text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
                  {creator.metric}
                </p>
                <p className="mt-0.5 text-[10px] font-semibold tracking-[0.18em] text-[var(--text-muted)] uppercase">
                  {creator.metricLabel}
                </p>
              </m.div>
            );

            return (
              <StaggerItem key={creator.name}>
                {creator.url ? (
                  <a
                    href={creator.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block focus-visible:outline-none"
                  >
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
