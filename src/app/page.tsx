import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { LightCutHero } from "@/components/LightCutHero";
import { ProjectCard } from "@/components/ProjectCard";
import { BRAND_NAME, BRAND_TAGLINE } from "@/lib/brand";
import { buildRouteMetadata } from "@/lib/seo";
import { getHomePageData } from "@/sanity/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildRouteMetadata({
  title: `${BRAND_NAME} — Video Editing & Motion Design`,
  description: `${BRAND_TAGLINE} Watch selected work, see what goes into each project, and start a conversation.`,
  path: "/",
});

export default async function HomePage() {
  const { featuredProjects, serviceLinks } = await getHomePageData();

  const disciplines = [
    {
      formats: "YouTube · Podcasts · Documentaries",
      title: "Long-form Editing",
      summary:
        "YouTube videos, podcasts and documentaries shaped around narrative arc, pacing, clean audio and visual continuity.",
      linkedProject: serviceLinks?.longFormProject ?? null,
    },
    {
      formats: "Reels · Shorts",
      title: "Short-form Editing",
      summary:
        "Reels and Shorts built for vertical framing with immediate hooks, tight rhythm and clear on-screen motion.",
      linkedProject: serviceLinks?.shortFormProject ?? null,
    },
    {
      formats: "Titles · Motion Systems · Thumbnails",
      title: "Motion Graphics & Thumbnails",
      summary:
        "Custom motion elements, title systems and thumbnails crafted to match the tone of the edit.",
      linkedProject: serviceLinks?.motionThumbnailsProject ?? null,
    },
  ];

  return (
    <main>
      <LightCutHero projects={featuredProjects} />

      {/* Selected work — omitted cleanly when no published featured projects exist */}
      {featuredProjects.length > 0 && (
        <section
          id="selected-work"
          aria-labelledby="selected-work-heading"
          className="scroll-mt-16 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
        >
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
            <div className="flex flex-col gap-3 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-end sm:justify-between sm:pb-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
                  Portfolio
                </p>
                <h2
                  id="selected-work-heading"
                  className="font-display mt-2 text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-4xl"
                >
                  Selected work
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--brand-yellow)]"
              >
                View full portfolio
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 sm:mt-10 sm:gap-y-12 md:grid-cols-2">
              {featuredProjects.map((project, idx) => (
                <ProjectCard key={project._id} project={project} priority={idx === 0} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Editorial services band — seamless matte-graphite transition from hero */}
      <section
        aria-labelledby="services-overview-heading"
        className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-[var(--brand-yellow)]" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
                  Services
                </p>
              </div>
              <h2
                id="services-overview-heading"
                className="font-display mt-4 text-balance text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl"
              >
                Video editing, motion graphics and thumbnails
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Long-form editing for YouTube, podcasts and documentaries. Short-form edits for Reels and Shorts.
              </p>
              <div className="mt-7">
                <Link
                  href="/services"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/18 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)]"
                >
                  Explore services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] lg:col-span-7 lg:border-t-0">
              {disciplines.map((item) => (
                <div key={item.title} className="py-6 first:pt-0 lg:py-7">
                  <p className="text-[11px] font-medium tracking-[0.16em] text-[var(--text-muted)] uppercase">
                    {item.formats}
                  </p>
                  <h3 className="font-display mt-1.5 text-lg font-semibold tracking-[-0.015em] text-[var(--text-primary)] sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.summary}
                  </p>
                  {item.linkedProject && (
                    <Link
                      href={`/portfolio/${item.linkedProject.slug}`}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold tracking-[0.06em] text-[var(--brand-yellow)] uppercase transition-colors hover:text-[var(--brand-yellow-hover)]"
                    >
                      See {item.linkedProject.title}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process & direct path to Contact */}
      <section aria-labelledby="process-overview-heading" className="bg-[var(--bg-canvas)]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="sz-panel rounded-xl p-7 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <span className="h-px w-6 bg-[var(--brand-yellow)]" aria-hidden="true" />
                  <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
                    Process
                  </p>
                </div>
                <h2
                  id="process-overview-heading"
                  className="font-display mt-4 text-balance text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl"
                >
                  From brief to final cut
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  We agree on the scope and references, share a first cut, work through feedback and deliver the agreed formats.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:col-span-5 lg:justify-end">
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#F5F6F8] px-6 py-3 text-sm font-semibold text-[#040507] transition-colors hover:bg-white"
                >
                  Send a brief
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/process"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/18 px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)]"
                >
                  See the process
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
