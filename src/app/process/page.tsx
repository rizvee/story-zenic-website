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
    title: "Scope and references",
    description:
      "We align on the goal of the edit, pacing references, footage handoff and the formats you need.",
  },
  {
    number: "02",
    title: "First cut",
    description:
      "We assemble the story structure, rhythm and core motion direction so you can review the direction early.",
  },
  {
    number: "03",
    title: "Feedback and refinement",
    description:
      "We work through your notes, tighten pacing and refine sound, color and motion details.",
  },
  {
    number: "04",
    title: "Final delivery",
    description:
      "We export and deliver the finished edit in the agreed formats ready for publication.",
  },
];

export default function ProcessPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <header className="max-w-2xl">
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

      <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {STEPS.map((step) => (
          <li
            key={step.number}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
          >
            <p className="font-display text-sm font-semibold tracking-[0.14em] text-[var(--brand-yellow)]">
              {step.number}
            </p>
            <h2 className="font-display mt-2 text-xl font-semibold text-[var(--text-primary)]">
              {step.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {step.description}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-12">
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
