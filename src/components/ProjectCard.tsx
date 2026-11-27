import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { buildResponsiveImageUrl } from "@/sanity/lib/image";
import { CATEGORY_LABELS, type ProjectSummary } from "@/sanity/lib/types";

interface ProjectCardProps {
  project: ProjectSummary;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const imageUrl = buildResponsiveImageUrl(project.coverImage, 1200, 675);
  const altText = project.coverImage?.alt || `${project.title} preview`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors hover:border-[var(--border-strong)]">
      <Link
        href={`/portfolio/${project.slug}`}
        className="relative block aspect-video w-full overflow-hidden bg-[var(--bg-elevated)]"
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={altText}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[var(--bg-elevated)] text-xs tracking-[0.14em] text-[var(--text-muted)] uppercase">
            {CATEGORY_LABELS[project.category] ?? project.category}
          </div>
        )}
        {project.videoDuration && (
          <span className="absolute right-3 bottom-3 rounded bg-[var(--bg-canvas)]/85 px-2 py-0.5 text-xs font-medium text-[var(--text-primary)]">
            {project.videoDuration}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-xs font-medium tracking-[0.14em] text-[var(--brand-yellow)] uppercase">
            {CATEGORY_LABELS[project.category] ?? project.category}
          </p>
          <h3 className="font-display mt-2 text-xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            <Link
              href={`/portfolio/${project.slug}`}
              className="transition-colors hover:text-[var(--brand-yellow)]"
            >
              {project.title}
            </Link>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.summary}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[var(--border-subtle)]">
          <Link
            href={`/portfolio/${project.slug}`}
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--brand-yellow)]"
          >
            View project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
