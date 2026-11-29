"use client";

import { AnimatePresence, m } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";

const FAQS = [
  {
    q: "How fast is the turnaround for long-form and short-form edits?",
    a: "Turnaround is confirmed during Phase 01 scoping based on raw footage length, motion complexity and your upload calendar. Short-form cuts move faster; multi-camera or documentary long-form edits include a scheduled first-cut milestone.",
  },
  {
    q: "How do revisions work if we want pacing or graphic changes?",
    a: "We share a review cut first so you can leave consolidated timestamped notes on story flow, pacing, captions and graphics. Revisions are built into Phase 03 before final master exports.",
  },
  {
    q: "How should we send raw footage and brand assets?",
    a: "Share Google Drive, Frame.io, Dropbox or WeTransfer links along with any brand fonts, logos and 1–2 reference edits you like. We organize project folders before cutting begins.",
  },
  {
    q: "Can you deliver both 16:9 YouTube masters and 9:16 Reels/Shorts from the same shoot?",
    a: "Yes — we don't just auto-crop widescreen footage. As shown in our Nocturne Optics study, we re-order hooks, re-frame subjects and place kinetic captions strictly inside vertical mobile safe zones.",
  },
  {
    q: "How is project pricing structured?",
    a: "Every project or monthly cadence is scoped around actual deliverables — video count, runtime, motion graphics depth and thumbnail needs. Message us on Facebook or prepare a brief on the Contact page for a tailored scope.",
  },
];

export function HomeObjectionFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="faq-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-[var(--brand-yellow)]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
                Clarity before you start
              </p>
            </div>
            <h2
              id="faq-heading"
              className="font-display mt-4 text-balance text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl"
            >
              Five questions clients ask before starting
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              Straight answers on turnaround, revisions, footage handoff and multi-format delivery.
            </p>
          </div>

          <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] lg:col-span-8">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left transition-colors hover:text-[var(--brand-yellow)]"
                  >
                    <span className="font-display text-base font-semibold text-[var(--text-primary)] sm:text-lg">
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-[var(--brand-yellow)] transition-transform duration-300 ease-[var(--ease-out-quint)] ${
                        isOpen ? "rotate-45 border-[var(--brand-yellow)]/50 bg-[var(--brand-yellow-soft)]" : ""
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <m.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pr-8 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                          {item.a}
                        </p>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
