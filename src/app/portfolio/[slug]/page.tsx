import { PortableText } from "@portabletext/react";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/ProjectCard";
import { VideoPlayerFacade } from "@/components/VideoPlayerFacade";
import { getProjectBySlug, getRelatedProjects } from "@/sanity/lib/data";
import { buildResponsiveImageUrl } from "@/sanity/lib/image";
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
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const related = await getRelatedProjects(slug);
  const posterUrl = buildResponsiveImageUrl(project.coverImage, 1600, 900);
  const posterAlt = project.coverImage?.alt || `${project.title} frame`;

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
        <p className="text-xs font-semibold tracking-[0.18em] text-[var(--brand-yellow)] uppercase">
          {CATEGORY_LABELS[project.category] ?? project.category}
        </p>
        <h1 className="font-display mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {project.summary}
        </p>

        {/* Client name rendered only when cleared & projected by GROQ */}
        {project.clientName && (
          <p className="mt-4 text-sm text-[var(--text-muted)]">
            Client:{" "}
            <span className="font-medium text-[var(--text-primary)]">
              {project.clientName}
            </span>
          </p>
        )}
      </header>

      {/* Poster-first on-demand video stage */}
      <section aria-label="Finished edit" className="mt-10">
        <VideoPlayerFacade
          title={project.title}
          posterUrl={posterUrl}
          posterAlt={posterAlt}
          videoSource={project.videoSource}
        />
      </section>

      {/* Cleared results — omitted unless approved and present */}
      {project.results && project.results.length > 0 && (
        <section aria-label="Results" className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {project.results.map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
            >
              <p className="font-display text-2xl font-semibold text-[var(--brand-yellow)]">
                {item.metric}
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">{item.label}</p>
            </div>
          ))}
        </section>
      )}

      {/* Case study body */}
      <section className="mt-12 grid grid-cols-1 gap-10 border-t border-[var(--border-subtle)] pt-10 md:grid-cols-2">
        <div>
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

        <div>
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            What we worked on
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {project.workPerformed && project.workPerformed.length > 0 ? (
              <PortableText value={project.workPerformed} />
            ) : null}
          </div>

          {project.deliverables && project.deliverables.length > 0 && (
            <div className="mt-6">
              <h3 className="text-xs font-semibold tracking-[0.16em] text-[var(--text-muted)] uppercase">
                Deliverables
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.deliverables.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Start a project CTA */}
      <section className="mt-14 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:flex sm:items-center sm:justify-between sm:p-8">
        <div>
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            Planning a similar edit?
          </h2>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            Share your scope, references, and target formats.
          </p>
        </div>
        <Link
          href="/contact"
          className="mt-4 inline-flex min-h-12 items-center justify-center rounded-md bg-[var(--brand-yellow)] px-6 py-3 text-sm font-semibold text-[var(--brand-ink)] transition-colors hover:bg-[var(--brand-yellow-hover)] sm:mt-0"
        >
          Start a project
        </Link>
      </section>

      {/* Related projects */}
      {related.length > 0 && (
        <section aria-labelledby="related-work-heading" className="mt-16">
          <h2
            id="related-work-heading"
            className="font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]"
          >
            More selected work
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {related.map((item) => (
              <ProjectCard key={item._id} project={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
