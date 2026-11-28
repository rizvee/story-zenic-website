import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Process",
  description:
    "From brief to final cut. We agree on the scope and references, share a first cut, work through feedback and deliver the agreed formats.",
};

const STEPS = [
  {
    number: "01",
    label: "What you provide",
    title: "Scope and references",
    description:
      "You share raw footage, project goals, visual or pacing references and the target formats. We confirm scope and schedule before cutting begins.",
  },
  {
    number: "02",
    label: "What you receive first",
    title: "First cut",
    description:
      "You receive a structured first cut establishing story flow, pacing and motion direction so we can validate the core edit early.",
  },
  {
    number: "03",
    label: "How feedback happens",
    title: "Feedback and refinement",
    description:
      "We gather your consolidated notes on the cut, tighten pacing, and refine motion graphics, audio balance and visual polish.",
  },
  {
    number: "04",
    label: "What is delivered",
    title: "Final delivery",
    description:
      "You receive the finished edit exported in the agreed formats and aspect ratios, ready for publication.",
  },
];

export default function ProcessPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <header className="max-w-2xl pb-10">
        <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
          Process
        </p>
        <h1 className="font-display mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
          From brief to final cut
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
          We agree on the scope and references, share a first cut, work through feedback and deliver the agreed formats.
        </p>
      </header>

      <ol className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
        {STEPS.map((step) => (
          <li
            key={step.number}
            className="grid grid-cols-1 gap-4 py-8 sm:py-10 lg:grid-cols-12 lg:gap-8"
          >
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="font-display text-xs font-semibold tracking-[0.18em] text-[var(--brand-yellow)]">
                  {step.number}
                </span>
                <span className="text-xs font-medium tracking-[0.12em] text-[var(--text-muted)] uppercase">
                  {step.label}
                </span>
              </div>
              <h2 className="font-display mt-2 text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                {step.title}
              </h2>
            </div>

            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base lg:col-span-7">
              {step.description}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <p className="max-w-md text-sm text-[var(--text-secondary)]">
          Ready to share footage details or a rough brief? Send an overview to start the conversation.
        </p>
        <Link
          href="/contact"
          className="inline-flex min-h-12 items-center justify-center rounded-md bg-[var(--brand-yellow)] px-6 py-3 text-sm font-semibold text-[var(--brand-ink)] transition-colors hover:bg-[var(--brand-yellow-hover)]"
        >
          Send a brief
        </Link>
      </div>
    </main>
  );
}
