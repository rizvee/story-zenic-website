import { ArrowRight, FolderUp, Scissors, Send, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/MotionReveal";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Process",
  description:
    "From brief to final cut. See what you provide and what you receive at every stage of a Story Zenic edit.",
  path: "/process",
});

const PHASES = [
  {
    step: "01",
    title: "Scope and references",
    provide:
      "Raw footage links, target formats (16:9 / 9:16), pacing references and publication schedule.",
    receive:
      "Confirmed editorial scope, deliverable list and first-cut review date before cutting begins.",
    Icon: FolderUp,
  },
  {
    step: "02",
    title: "First cut",
    provide:
      "Any brand assets, fonts or key talking-point notes that should guide story hierarchy.",
    receive:
      "A structured first assembly setting the opening hook, story flow, rhythm and motion direction.",
    Icon: Scissors,
  },
  {
    step: "03",
    title: "Feedback and polish",
    provide:
      "Consolidated timestamped notes on pacing, structure, captions and visual callouts.",
    receive:
      "Tightened cut with finished motion graphics, balanced audio mix and studio color grade.",
    Icon: Sparkles,
  },
  {
    step: "04",
    title: "Final delivery",
    provide: "Final sign-off on the review cut and any platform-specific framing checks.",
    receive:
      "Clean mastered exports in the agreed aspect ratios, ready for immediate upload.",
    Icon: Send,
  },
];

export default function ProcessPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <ScrollReveal>
        <header className="max-w-3xl pb-12">
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-[var(--brand-yellow)]" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
              Process
            </p>
          </div>
          <h1 className="font-display mt-4 text-balance text-3xl font-semibold tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem]">
            From brief to final cut
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            A clear four-phase post-production workflow so you always know what we need from you and what you receive next.
          </p>
        </header>
      </ScrollReveal>

      <StaggerContainer className="space-y-6">
        {PHASES.map((phase) => {
          const PhaseIcon = phase.Icon;
          return (
            <StaggerItem key={phase.step}>
              <div className="sz-panel grid grid-cols-1 gap-6 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/22 sm:p-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-[#080A0F] text-[var(--brand-yellow)]">
                      <PhaseIcon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <p className="text-xs font-semibold tracking-[0.18em] text-[var(--brand-yellow)] uppercase">
                      Phase {phase.step}
                    </p>
                  </div>
                  <h2 className="font-display mt-4 text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-3xl">
                    {phase.title}
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-5">
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[var(--text-muted)] uppercase">
                      What you provide
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {phase.provide}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--brand-yellow)]/20 bg-[var(--brand-yellow)]/[0.04] p-5">
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[var(--brand-yellow)] uppercase">
                      What you receive
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                      {phase.receive}
                    </p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      <ScrollReveal className="mt-14">
        <div className="sz-panel flex flex-col items-start justify-between gap-6 rounded-xl p-6 sm:flex-row sm:items-center sm:p-9">
          <div>
            <h2 className="font-display text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
              Ready to start Phase 01?
            </h2>
            <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              Message us directly on Facebook or prepare your brief to align on scope and schedule.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#F5F6F8] px-6 py-3 text-sm font-semibold text-[#040507] transition-colors hover:bg-white"
          >
            Discuss the project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </ScrollReveal>
    </main>
  );
}
