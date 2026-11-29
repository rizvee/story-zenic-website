import {
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  Check,
  Film,
  Layers,
  Repeat,
  Smartphone,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/MotionReveal";
import { buildRouteMetadata } from "@/lib/seo";
import { SHOWCASE_CONCEPT } from "@/lib/showcase-concept";
import { getServiceLinks } from "@/sanity/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildRouteMetadata({
  title: "Services",
  description:
    "Video editing, motion graphics and thumbnails. Long-form editing for YouTube, podcasts and documentaries, plus short-form edits for Reels and Shorts.",
  path: "/services",
});

const ENGAGEMENT_MODELS = [
  {
    badge: "Per project",
    title: "Single project or launch cut",
    summary:
      "Ideal for flagship YouTube episodes, product launch films, or one-off campaign packages.",
    points: [
      "Scoped around runtime, motion depth, and target date",
      "Includes 16:9 master plus optional 9:16 social cutdowns",
      "Clear first-cut review and consolidated revision round",
    ],
    Icon: CalendarClock,
  },
  {
    badge: "Ongoing partner",
    title: "Monthly post-production cadence",
    summary:
      "Built for creators and brands publishing weekly long-form episodes or daily short-form clips.",
    points: [
      "Dedicated editing team aligned with your brand look",
      "Consistent weekly turnaround and reusable motion systems",
      "Direct communication and priority upload scheduling",
    ],
    Icon: Repeat,
  },
];

export default async function ServicesPage() {
  const links = await getServiceLinks();

  const services = [
    {
      index: "01",
      badge: "16:9 Master",
      title: "Long-form Editing",
      formats: "YouTube · Podcasts · Documentaries",
      image:
        "https://cdn.sanity.io/images/qr19d67t/review/05d833955250cea43520331cb5f13c55be3dc01b-1280x720.jpg?w=960&h=540&fit=crop&auto=format&q=80",
      Icon: Film,
      description:
        "Built around clear story structure, tight pacing, clean audio balance and steady visual flow from opening frame to final export.",
      deliverables: [
        "16:9 widescreen master cut",
        "Chapter structure, lower-thirds & audio polish",
        "Review cuts with consolidated feedback rounds",
      ],
      linkedProject: links?.longFormProject ?? {
        title: "Nocturne Optics: Cinema Lens Study",
        slug: "nocturne-optics",
      },
    },
    {
      index: "02",
      badge: "9:16 Vertical",
      title: "Short-form Editing",
      formats: "Reels · Shorts · Vertical Cuts",
      image: `${SHOWCASE_CONCEPT.social.posterUrl}?w=960&h=540&fit=crop&auto=format&q=80`,
      Icon: Smartphone,
      description:
        "Reframed for vertical attention: frame-one visual hooks, tight beat cuts, subject-centered framing and mobile safe-zone typography.",
      deliverables: [
        "9:16 vertical exports ready for Reels & Shorts",
        "Hook-first shot ordering & animated captions",
        "Safe-zone verified typography for phone screens",
      ],
      linkedProject: links?.shortFormProject ?? null,
    },
    {
      index: "03",
      badge: "4K Motion & 3D",
      title: "Motion Graphics & Thumbnails",
      formats: "Titles · Visual Systems · Thumbnails",
      image:
        "https://cdn.sanity.io/images/qr19d67t/review/f91d761f6bb453b068ece52b06dd2e168b22a043-1280x720.png?w=960&h=540&fit=crop&auto=format&q=80",
      Icon: Layers,
      description:
        "Modular title packages, lower-thirds, 3D/2D visual callouts and cover frames designed to match the color grade of your cut.",
      deliverables: [
        "Reusable title & lower-third motion templates",
        "Custom callouts, graphics & Blender 3D accents",
        "High-contrast thumbnails composed for small screens",
      ],
      linkedProject: links?.motionThumbnailsProject ?? null,
    },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <ScrollReveal>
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
            Dedicated post-production for creators and brands, built around tight pacing, clear deliverables and consistent visual quality.
          </p>
        </header>
      </ScrollReveal>

      <StaggerContainer className="space-y-8">
        {services.map((service) => {
          const Icon = service.Icon;
          return (
            <StaggerItem key={service.title}>
              <article className="sz-panel group grid grid-cols-1 overflow-hidden rounded-2xl transition-colors hover:border-white/22 lg:grid-cols-12">
                <div className="relative aspect-video w-full overflow-hidden bg-black lg:col-span-5 lg:aspect-auto lg:min-h-[290px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={service.image}
                    alt={service.title}
                    width={960}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-3 py-1 text-[10px] font-semibold tracking-[0.12em] text-[var(--brand-yellow)] uppercase backdrop-blur-md">
                    <Icon className="h-3 w-3" aria-hidden="true" />
                    {service.badge}
                  </span>
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                  <div>
                    <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.16em] uppercase">
                      <span className="text-[var(--brand-yellow)]">{service.index}</span>
                      <span className="text-[var(--text-muted)]">{service.formats}</span>
                    </div>
                    <h2 className="font-display mt-2 text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-5 text-sm text-[var(--text-primary)]">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-yellow)]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {service.linkedProject && (
                    <div className="mt-6">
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
              </article>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      {/* Engagement Models */}
      <section aria-labelledby="engagement-heading" className="mt-16 sm:mt-24">
        <ScrollReveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-[var(--brand-yellow)]" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
              Engagement models
            </p>
          </div>
          <h2
            id="engagement-heading"
            className="font-display mt-3 text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl"
          >
            Flexible ways to work together
          </h2>
        </ScrollReveal>

        <StaggerContainer className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ENGAGEMENT_MODELS.map((model) => {
            const ModelIcon = model.Icon;
            return (
              <StaggerItem key={model.title}>
                <div className="sz-panel flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center rounded-full border border-[var(--brand-yellow)]/30 bg-[var(--brand-yellow)]/10 px-3 py-1 text-[11px] font-semibold tracking-[0.1em] text-[var(--brand-yellow)] uppercase">
                        {model.badge}
                      </span>
                      <ModelIcon className="h-5 w-5 text-white/40" aria-hidden="true" />
                    </div>
                    <h3 className="font-display mt-4 text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                      {model.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {model.summary}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-5 text-sm text-[var(--text-primary)]">
                      {model.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-yellow)]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>

      <ScrollReveal className="mt-14">
        <div className="sz-panel flex flex-col items-start justify-between gap-6 rounded-xl p-6 sm:flex-row sm:items-center sm:p-9">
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
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#F5F6F8] px-6 py-3 text-sm font-semibold text-[#040507] transition-colors hover:bg-white"
          >
            Discuss the project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </ScrollReveal>
    </main>
  );
}
