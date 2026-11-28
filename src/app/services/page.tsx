import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { buildRouteMetadata } from "@/lib/seo";
import { getServiceLinks } from "@/sanity/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildRouteMetadata({
  title: "Services",
  description:
    "Video editing, motion graphics and thumbnails. Long-form editing for YouTube, podcasts and documentaries, plus short-form edits for Reels and Shorts.",
  path: "/services",
});

export default async function ServicesPage() {
  const links = await getServiceLinks();

  const services = [
    {
      index: "01",
      title: "Long-form Editing",
      formats: "YouTube · Podcasts · Documentaries",
      description:
        "Structured around narrative arc, intentional pacing, clean audio balance and cohesive visual flow from opening frame to final export.",
      deliverables: [
        "16:9 widescreen master cut",
        "Chapter structure, lower-thirds & audio polish",
        "Review cuts with consolidated feedback rounds",
      ],
      linkedProject: links?.longFormProject ?? {
        title: "Nocturne Optics — Cinema Lens Study",
        slug: "nocturne-optics",
      },
    },
    {
      index: "02",
      title: "Short-form Editing",
      formats: "Reels · Shorts · Vertical Cuts",
      description:
        "Re-engineered for vertical attention: frame-one visual hooks, tight rhythmic cuts, subject-centered re-framing and mobile safe-zone typography.",
      deliverables: [
        "9:16 vertical exports ready for Reels & Shorts",
        "Hook-first shot ordering & kinetic captions",
        "Safe-zone verified typography for phone screens",
      ],
      linkedProject: links?.shortFormProject ?? null,
    },
    {
      index: "03",
      title: "Motion Graphics & Thumbnails",
      formats: "Titles · Visual Systems · Thumbnails",
      description:
        "Modular title packages, architectural lower-thirds, 3D/2D visual callouts and art-directed cover frames built to match the grade of the edit.",
      deliverables: [
        "Reusable title & lower-third motion templates",
        "Custom callouts, graphics & 3D accents",
        "High-contrast thumbnails composed for small screens",
      ],
      linkedProject: links?.motionThumbnailsProject ?? null,
    },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <header className="max-w-3xl pb-12">
        <div className="flex items-center gap-3">
          <span className="h-px w-6 bg-[var(--brand-yellow)]" aria-hidden="true" />
          <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
            Services
          </p>
        </div>
        <h1 className="font-display mt-4 text-balance text-3xl font-semibold tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem]">
          Video editing, motion graphics and thumbnails
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          Dedicated post-production for creators and brands — structured around editorial pacing, clear deliverables and consistent visual craft.
        </p>
      </header>

      <section
        aria-label="Service offerings"
        className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]"
      >
        {services.map((service) => (
          <article
            key={service.title}
            className="grid grid-cols-1 gap-6 py-10 sm:py-12 lg:grid-cols-12 lg:gap-10"
          >
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.16em] uppercase">
                <span className="text-[var(--brand-yellow)]">{service.index}</span>
                <span className="text-[var(--text-muted)]">{service.formats}</span>
              </div>
              <h2 className="font-display mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-3xl">
                {service.title}
              </h2>
              {service.linkedProject && (
                <div className="mt-5">
                  <Link
                    href={`/portfolio/${service.linkedProject.slug}`}
                    className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-[var(--brand-yellow)] uppercase transition-colors hover:text-[var(--brand-yellow-hover)]"
                  >
                    See example: {service.linkedProject.title}
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {service.description}
              </p>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[var(--text-muted)] uppercase">
                  Typical deliverables
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[var(--text-primary)]">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-yellow)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </section>

      <div className="sz-panel mt-14 flex flex-col items-start justify-between gap-6 rounded-xl p-6 sm:flex-row sm:items-center sm:p-9">
        <div>
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
            Scope your next edit
          </h2>
          <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            Share your format, references and target turnaround to align on the right post-production setup.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#F5F6F8] px-6 py-3 text-sm font-semibold text-[#040507] transition-colors hover:bg-white"
        >
          Discuss your project
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </main>
  );
}
