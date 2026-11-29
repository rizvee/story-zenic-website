import type { Metadata } from "next";
import { ScrollReveal } from "@/components/MotionReveal";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { FALLBACK_REEL_CARDS } from "@/components/StudioHomeShowcase";
import { buildRouteMetadata } from "@/lib/seo";
import { getAllProjects } from "@/sanity/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildRouteMetadata({
  title: "Selected work",
  description:
    "Watch selected video editing and motion design projects, including the brief, what we worked on, and the finished edit.",
  path: "/portfolio",
});

export default async function PortfolioPage() {
  const cmsProjects = await getAllProjects();
  const projects = cmsProjects.length >= 2 ? cmsProjects : FALLBACK_REEL_CARDS;

  return (
    <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <ScrollReveal>
        <header className="max-w-2xl pb-8">
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-[var(--brand-yellow)]" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
              Portfolio
            </p>
          </div>
          <h1 className="font-display mt-4 text-3xl font-semibold tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl">
            Selected work
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            Each project has its own page with the brief, what we worked on and the finished edit.
          </p>
        </header>
      </ScrollReveal>

      <ScrollReveal delay={0.08}>
        <section aria-label="Published projects">
          <PortfolioGrid projects={projects} />
        </section>
      </ScrollReveal>
    </main>
  );
}
