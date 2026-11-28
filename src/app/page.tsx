import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { LightCutHero } from "@/components/LightCutHero";
import { ProjectCard } from "@/components/ProjectCard";
import { getHomePageData } from "@/sanity/lib/data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { featuredProjects } = await getHomePageData();

  return (
    <main>
      <LightCutHero projects={featuredProjects} />

      {/* Selected work preview — hidden cleanly when no published featured projects exist */}
      {featuredProjects.length > 0 && (
        <section
          aria-labelledby="selected-work-heading"
          className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id="selected-work-heading"
                  className="font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-3xl"
                >
                  Selected work
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  Each project has its own page with the brief, what we worked on and the finished edit.
                </p>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[var(--brand-yellow)] transition-colors hover:text-[var(--brand-yellow-hover)]"
              >
                View selected work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((project) => (
                <ProjectCard key={project._id} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Services overview */}
      <section
        aria-labelledby="services-overview-heading"
        className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <h2
              id="services-overview-heading"
              className="font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-3xl"
            >
              Video editing, motion graphics and thumbnails
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Long-form editing for YouTube, podcasts and documentaries. Short-form edits for Reels and Shorts.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6">
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                Long-form editing
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                YouTube videos, podcasts and documentaries shaped for pacing, clarity and retention.
              </p>
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6">
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                Short-form edits
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Reels and Shorts cut for vertical framing, sharp openings and tight rhythm.
              </p>
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6">
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                Motion graphics &amp; thumbnails
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Custom visual elements and thumbnails designed to support the story and frame the click.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/services"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[var(--brand-yellow)] transition-colors hover:text-[var(--brand-yellow-hover)]"
            >
              Explore services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Process closing section */}
      <section aria-labelledby="process-overview-heading" className="bg-[var(--bg-canvas)]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col gap-6 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div className="max-w-xl">
              <h2
                id="process-overview-heading"
                className="font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-3xl"
              >
                From brief to final cut
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                We agree on the scope and references, share a first cut, work through feedback and deliver the agreed formats.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center rounded-md bg-[var(--brand-yellow)] px-6 py-3 text-sm font-semibold text-[var(--brand-ink)] transition-colors hover:bg-[var(--brand-yellow-hover)]"
              >
                Send a brief
              </Link>
              <Link
                href="/process"
                className="inline-flex min-h-12 items-center justify-center rounded-md border border-[var(--border-strong)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)]"
              >
                See the process
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
