"use client";

import { m } from "framer-motion";
import { ArrowRight, CheckCircle2, CloudUpload, Film, Video } from "lucide-react";
import Link from "next/link";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/MotionReveal";

const STAGES = [
  {
    num: "01",
    title: "Record your video",
    caption: "Film on your camera or phone. Keep it natural.",
    badge: "RAW",
    Icon: Video,
  },
  {
    num: "02",
    title: "Upload the footage",
    caption: "Drop Drive, Frame.io, or Dropbox links with references.",
    badge: "SYNC",
    Icon: CloudUpload,
  },
  {
    num: "03",
    title: "We edit & add motion",
    caption: "Pacing, DaVinci grade, After Effects titles, and mix.",
    badge: "EDIT",
    Icon: Film,
  },
  {
    num: "04",
    title: "Download & publish",
    caption: "16:9 and 9:16 masters delivered ready to upload.",
    badge: "4K",
    Icon: CheckCircle2,
  },
];

function CurvedConnectorArrow({ delay }: { delay: number }) {
  return (
    <svg
      viewBox="0 0 100 36"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none hidden h-9 w-full overflow-visible lg:block"
    >
      <m.path
        d="M 4 28 Q 50 -4 92 24"
        stroke="rgba(255,243,62,0.55)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      />
      <m.path
        d="M 86 16 L 94 25 L 84 28"
        stroke="rgba(255,243,62,0.85)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.3, delay: delay + 0.55 }}
      />
    </svg>
  );
}

export function VisualProcessFlow() {
  return (
    <section
      aria-labelledby="process-overview-heading"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
                You record → We edit → You publish
              </p>
              <h2
                id="process-overview-heading"
                className="font-display mt-2 text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl"
              >
                From raw footage to final master
              </h2>
            </div>
            <Link
              href="/process"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--brand-yellow)]"
            >
              See full process
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Curved animated connector arrows row (desktop) */}
        <div className="mt-10 hidden grid-cols-4 items-center px-14 lg:grid">
          <div className="col-span-1 col-start-1 translate-x-1/2">
            <CurvedConnectorArrow delay={0.1} />
          </div>
          <div className="col-span-1 col-start-2 translate-x-1/2">
            <CurvedConnectorArrow delay={0.28} />
          </div>
          <div className="col-span-1 col-start-3 translate-x-1/2">
            <CurvedConnectorArrow delay={0.46} />
          </div>
        </div>

        <StaggerContainer className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-2 lg:grid-cols-4">
          {STAGES.map((stage) => {
            const Icon = stage.Icon;
            return (
              <StaggerItem key={stage.num}>
                <m.div
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="sz-glass-card flex h-full flex-col items-center rounded-2xl p-6 text-center"
                >
                  {/* Visual studio monitor / device frame illustration */}
                  <div className="relative flex h-24 w-full items-center justify-center overflow-hidden rounded-xl border border-white/[0.08] bg-[#06080D]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,243,62,0.12),transparent_70%)]"
                    />
                    <span className="sz-glass-pill flex h-12 w-12 items-center justify-center rounded-2xl text-[var(--brand-yellow)]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="absolute top-2.5 right-2.5 rounded bg-white/[0.07] px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-[0.14em] text-white/60 uppercase">
                      {stage.badge}
                    </span>
                    <span className="absolute bottom-2 left-2.5 font-mono text-[10px] font-semibold text-[var(--brand-yellow)]/75">
                      {stage.num}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-base font-semibold text-[var(--text-primary)] sm:text-lg">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    {stage.caption}
                  </p>
                </m.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
