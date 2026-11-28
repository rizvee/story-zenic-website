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
      index: "01",
      title: "Long-form Editing",
      formats: "YouTube · Podcasts · Documentaries",
      description:
        "Long-form editing for YouTube, podcasts and documentaries. Structured for story clarity, pacing, clean audio balance and cohesive visual flow from opening hook to final export.",
      linkedProject: links?.longFormProject ?? null,
    },
    {
      index: "02",
      title: "Short-form Editing",
      formats: "Reels · Shorts",
      description:
        "Short-form edits for Reels and Shorts. Cut for vertical framing with immediate openings, tight pacing and readable on-screen motion built for mobile viewing.",
      linkedProject: links?.shortFormProject ?? null,
    },
    {
      index: "03",
      title: "Motion Graphics & Thumbnails",
      formats: "Titles · Visual Elements · Thumbnails",
      description:
        "Motion graphics and thumbnails designed alongside the edit so typography, visual callouts and cover framing speak the same visual language.",
      linkedProject: links?.motionThumbnailsProject ?? null,
    },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <header className="max-w-2xl pb-10">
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

      <section
        aria-label="Service offerings"
        className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]"
      >
        {services.map((service) => (
          <article
            key={service.index}
            className="grid grid-cols-1 gap-4 py-8 sm:py-10 lg:grid-cols-12 lg:gap-8"
          >
            <div className="lg:col-span-5">
              <p className="font-display text-xs font-semibold tracking-[0.18em] text-[var(--brand-yellow)]">
                {service.index}
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                {service.title}
              </h2>
              <p className="mt-1.5 text-xs font-medium tracking-[0.12em] text-[var(--text-muted)] uppercase">
                {service.formats}
              </p>
            </div>

            <div className="lg:col-span-7">
              <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {service.description}
              </p>
              {service.linkedProject && (
                <div className="mt-5">
                  <Link
                    href={`/portfolio/${service.linkedProject.slug}`}
                    className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[var(--brand-yellow)] transition-colors hover:text-[var(--brand-yellow-hover)]"
                  >
                    View related project: {service.linkedProject.title}
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>
          </article>
        ))}
      </section>

      <div className="mt-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <p className="max-w-md text-sm text-[var(--text-secondary)]">
          Share your format, references and schedule to scope the right post-production workflow.
        </p>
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
