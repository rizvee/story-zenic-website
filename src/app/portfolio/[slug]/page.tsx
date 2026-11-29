import { PortableText } from "@portabletext/react";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FormatComparisonPlayer } from "@/components/FormatComparisonPlayer";
import { ProjectCard } from "@/components/ProjectCard";
import { VideoPlayerFacade } from "@/components/VideoPlayerFacade";
import { buildRouteMetadata } from "@/lib/seo";
import { getProjectBySlug, getRelatedProjects } from "@/sanity/lib/data";
import { buildResponsiveImageUrl } from "@/sanity/lib/image";
import { hasTwoFormatCuts } from "@/sanity/lib/resolve-flagship";
import { CATEGORY_LABELS } from "@/sanity/lib/types";

export const dynamic = "force-dynamic";
export const dynamicParams = true;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) {
    return { title: "Project not found" };
  }
  const ogSource = project.cardImage ?? project.coverImage;
  const ogImageUrl = buildResponsiveImageUrl(ogSource, 1200, 630);
  return buildRouteMetadata({
    title: project.title,
    description: project.summary,
    path: `/portfolio/${project.slug}`,
    imageUrl: ogImageUrl,
    imageAlt: ogSource?.alt || `${project.title} | Story Zenic`,
  });
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const related = await getRelatedProjects(slug);
  const aspectRatio = project.videoSource?.aspectRatio;
  const posterDims =
    aspectRatio === "9:16"
      ? ([900, 1600] as const)
      : aspectRatio === "1:1"
        ? ([1080, 1080] as const)
        : ([1600, 900] as const);
  const posterUrl = buildResponsiveImageUrl(project.coverImage, posterDims[0], posterDims[1]);
  const posterAlt = project.coverImage?.alt || `${project.title} frame`;
  const mediaCaption = project.coverImage?.caption;

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Link
        href="/portfolio"
        className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--brand-yellow)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Selected work
      </Link>

      <header className="mt-6 max-w-3xl">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-semibold tracking-[0.16em] uppercase">
          <span className="text-[var(--brand-yellow)]">
            {CATEGORY_LABELS[project.category] ?? project.category}
          </span>
          {project.editorialLabel && (
            <span className="rounded-full border border-white/15 bg-[var(--bg-surface)] px-2.5 py-0.5 text-[11px] font-medium tracking-[0.1em] text-[var(--text-primary)]">
              {project.editorialLabel}
            </span>
          )}
          {project.videoSource?.duration && (
            <span className="text-[var(--text-muted)]">{project.videoSource.duration}</span>
          )}
        </div>
        <h1 className="font-display mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {project.summary}
        </p>

        {/* Client credit rendered only when cleared & projected by GROQ */}
        {project.clientName && (
          <p className="mt-4 text-sm text-[var(--text-muted)]">
            Client:{" "}
            <span className="font-medium text-[var(--text-primary)]">
              {project.clientName}
            </span>
          </p>
        )}
      </header>

      {/* Poster-first on-demand video stage (two-format player only when project defines alternateCut) */}
      <figure className="mt-10">
        {hasTwoFormatCuts(project) ? (
          <FormatComparisonPlayer project={project} />
        ) : (
          <VideoPlayerFacade
            title={project.title}
            posterUrl={posterUrl}
            posterAlt={posterAlt}
            videoSource={project.videoSource}
          />
        )}
        {mediaCaption && (
          <figcaption className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
            {mediaCaption}
          </figcaption>
        )}
      </figure>

      {/* Cleared verified outcomes — omitted unless approved and present */}
      {project.results && project.results.length > 0 && (
        <section
          aria-label="Verified outcomes"
          className="mt-10 grid grid-cols-1 gap-6 border-y border-[var(--border-subtle)] py-8 sm:grid-cols-3"
        >
          {project.results.map((item, idx) => (
            <div key={`${item.label}-${idx}`}>
              <p className="font-display text-2xl font-semibold text-[var(--brand-yellow)] sm:text-3xl">
                {item.metric}
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">{item.label}</p>
            </div>
          ))}
        </section>
      )}

      {/* Editorial case study breakdown */}
      <section className="mt-12 grid grid-cols-1 gap-10 border-t border-[var(--border-subtle)] pt-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-6">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            The brief
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {project.brief && project.brief.length > 0 ? (
              <PortableText value={project.brief} />
            ) : (
              <p>{project.summary}</p>
            )}
          </div>
        </div>

        <div className="md:col-span-6">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            What Story Zenic worked on
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {project.workPerformed && project.workPerformed.length > 0 ? (
              <PortableText value={project.workPerformed} />
            ) : null}
          </div>

          {project.deliverables && project.deliverables.length > 0 && (
            <div className="mt-8 border-t border-[var(--border-subtle)] pt-6">
              <h3 className="text-xs font-semibold tracking-[0.16em] text-[var(--text-muted)] uppercase">
                Deliverables
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-[var(--text-primary)]">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-yellow)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Start a project CTA */}
      <section className="sz-panel mt-14 rounded-xl p-6 sm:flex sm:items-center sm:justify-between sm:p-8">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
            Planning a similar edit?
          </h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Share your scope, references and target formats.
          </p>
        </div>
        <Link
          href="/contact"
          className="mt-5 inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-[#F5F6F8] px-6 py-3 text-sm font-semibold text-[#040507] transition-colors hover:bg-white sm:mt-0"
        >
          Start a project
        </Link>
      </section>

      {/* Related work */}
      {related.length > 0 && (
        <section aria-labelledby="related-work-heading" className="mt-16 border-t border-[var(--border-subtle)] pt-12">
          <h2
            id="related-work-heading"
            className="font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]"
          >
            More selected work
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
            {related.map((item) => (
              <ProjectCard key={item._id} project={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
