import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us what you’re working on. Share your project type, brief, and optional reference link, timeline, or budget range.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
          Contact
        </p>
        <h1 className="font-display mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
          Tell us what you’re working on
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
          Share your name, work email, project type and a short brief. A reference link, timeline and budget range are optional.
        </p>
      </header>

      <div className="mt-10">
        <ContactForm />
      </div>
    </main>
  );
}
