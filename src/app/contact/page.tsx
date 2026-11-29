import { ArrowUpRight, MessageSquare } from "lucide-react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { ScrollReveal } from "@/components/MotionReveal";
import { BRAND_FACEBOOK_URL } from "@/lib/brand";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Contact",
  description:
    "Message Story Zenic directly on Facebook or draft and validate your project brief.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <ScrollReveal className="lg:col-span-5">
          <header>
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
              Reach Story Zenic directly on Facebook for active project inquiries, or use the brief checker below to prepare your scope.
            </p>

            <div className="sz-panel mt-6 rounded-xl p-5 sm:p-6">
              <p className="text-xs font-semibold tracking-[0.16em] text-[var(--brand-yellow)] uppercase">
                Direct inquiry channel
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Message the official Story Zenic Facebook page with your format, runtime and reference links for a direct response.
              </p>
              <a
                href={BRAND_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#F5F6F8] px-6 py-3 text-sm font-semibold text-[#040507] transition-colors hover:bg-white sm:w-auto"
              >
                <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Message on Facebook</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <dl className="mt-7 space-y-4 border-t border-[var(--border-subtle)] pt-6 text-sm">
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
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="lg:col-span-7">
          <ContactForm />
        </ScrollReveal>
      </div>
    </main>
  );
}
