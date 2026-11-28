import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us what you’re working on. Share your project type, brief, and optional reference link, timeline, or budget range.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <header className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-[var(--brand-yellow)]" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
              Contact
            </p>
          </div>
          <h1 className="font-display mt-4 text-balance text-3xl font-semibold tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl">
            Tell us what you’re working on
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            Share your name, work email, project type and a short brief. A reference link, timeline and budget range are optional.
          </p>

          <dl className="mt-8 space-y-4 border-t border-[var(--border-subtle)] pt-6 text-sm">
            <div>
              <dt className="text-xs font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                Helpful to include
              </dt>
              <dd className="mt-1.5 leading-relaxed text-[var(--text-secondary)]">
                Format (long-form or short-form), approximate runtime, and links to edits or pacing references you like.
              </dd>
            </div>
          </dl>
        </header>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
