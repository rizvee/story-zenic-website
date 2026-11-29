import type { Metadata } from "next";
import { ScrollReveal } from "@/components/MotionReveal";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { RealWorkGrid } from "@/components/RealWorkGrid";
import { buildRouteMetadata } from "@/lib/seo";
import { getAllProjects } from "@/sanity/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildRouteMetadata({
  title: "Selected work",
  description:
    "Watch selected video editing and motion design projects across YouTube long-form, short-form clips, and AI-assisted editing workflows.",
  path: "/portfolio",
});

export default async function PortfolioPage() {
  const cmsProjects = await getAllProjects();
  const hasRealCmsProjects =
    cmsProjects.length >= 2 &&
    cmsProjects.some((p) => !/studio concept/i.test(p.editorialLabel ?? ""));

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
            Play real edits across top creator channels, from long-form retention cuts to viral short-form clips.
          </p>
        </header>
      </ScrollReveal>

      <ScrollReveal delay={0.08}>
        <section aria-label="Published projects">
          {hasRealCmsProjects ? <PortfolioGrid projects={cmsProjects} /> : <RealWorkGrid />}
        </section>
      </ScrollReveal>
    </main>
  );
}
