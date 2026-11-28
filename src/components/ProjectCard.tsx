import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { buildResponsiveImageUrl } from "@/sanity/lib/image";
import { CATEGORY_LABELS, type ProjectSummary } from "@/sanity/lib/types";

interface ProjectCardProps {
  project: ProjectSummary;
  priority?: boolean;
}

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  const cardSource = project.cardImage ?? project.coverImage;
  const imageUrl = buildResponsiveImageUrl(cardSource, 1280, 720);
  const altText = cardSource?.alt || project.coverImage?.alt || `${project.title} frame`;

  return (
    <article className="group flex flex-col">
      <Link
        href={`/portfolio/${project.slug}`}
        className="relative block aspect-video w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors group-hover:border-[var(--border-strong)]"
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={altText}
            fill
            priority={priority}
            fetchPriority={priority ? "high" : undefined}
            sizes="(max-width: 768px) 92vw, 50vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[var(--bg-elevated)] text-xs tracking-[0.16em] text-[var(--text-muted)] uppercase">
            {CATEGORY_LABELS[project.category] ?? project.category}
          </div>
        )}
        {project.editorialLabel && (
          <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-[#040507]/85 px-2.5 py-0.5 text-[11px] font-medium tracking-[0.08em] text-[var(--text-primary)] uppercase backdrop-blur-sm">
            {project.editorialLabel}
          </span>
        )}
        {project.videoDuration && (
          <span className="absolute right-3 bottom-3 rounded bg-[var(--bg-canvas)]/85 px-2 py-0.5 text-xs font-medium text-[var(--text-primary)]">
            {project.videoDuration}
          </span>
        )}
      </Link>

      <div className="mt-4 flex flex-1 flex-col justify-between">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.16em] text-[var(--brand-yellow)] uppercase">
            {CATEGORY_LABELS[project.category] ?? project.category}
          </p>
          <h3 className="font-display mt-1.5 text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl">
            <Link
              href={`/portfolio/${project.slug}`}
              className="transition-colors hover:text-[var(--brand-yellow)]"
            >
              {project.title}
            </Link>
          </h3>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.summary}
          </p>
        </div>

        <div className="mt-3.5">
          <Link
            href={`/portfolio/${project.slug}`}
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--brand-yellow)]"
          >
            View project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
