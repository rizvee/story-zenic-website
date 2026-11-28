import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { getServiceLinks } from "@/sanity/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Video editing, motion graphics and thumbnails. Long-form editing for YouTube, podcasts and documentaries, plus short-form edits for Reels and Shorts.",
};

export default async function ServicesPage() {
  const links = await getServiceLinks();

  const services = [
    {
      title: "Long-form editing",
      description:
        "Long-form editing for YouTube, podcasts and documentaries. Built around clear narrative structure, pacing, sound balance and clean visual flow.",
      linkedProject: links?.longFormProject ?? null,
    },
    {
      title: "Short-form edits",
      description:
        "Short-form edits for Reels and Shorts. Cut for vertical screens with immediate hooks, tight rhythm and readable on-screen motion.",
      linkedProject: links?.shortFormProject ?? null,
    },
    {
      title: "Motion graphics and thumbnails",
      description:
        "Motion graphics, titles and thumbnails designed to match the tone of the edit and communicate the story clearly.",
      linkedProject: links?.motionThumbnailsProject ?? null,
    },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
          Services
        </p>
        <h1 className="font-display mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
          Video editing, motion graphics and thumbnails
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
          Long-form editing for YouTube, podcasts and documentaries. Short-form edits for Reels and Shorts.
        </p>
      </header>

      <section aria-label="Service offerings" className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {services.map((service) => (
          <article
            key={service.title}
            className="flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
          >
            <div>
              <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                {service.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {service.description}
              </p>
            </div>

            {service.linkedProject && (
              <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                <Link
                  href={`/portfolio/${service.linkedProject.slug}`}
                  className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[var(--brand-yellow)] transition-colors hover:text-[var(--brand-yellow-hover)]"
                >
                  View related project: {service.linkedProject.title}
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            )}
          </article>
        ))}
      </section>

      <div className="mt-12">
        <Link
          href="/contact"
          className="inline-flex min-h-12 items-center justify-center rounded-md bg-[var(--brand-yellow)] px-6 py-3 text-sm font-semibold text-[var(--brand-ink)] transition-colors hover:bg-[var(--brand-yellow-hover)]"
        >
          Discuss your project
        </Link>
      </div>
    </main>
  );
}
