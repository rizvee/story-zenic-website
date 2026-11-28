import type { Metadata } from "next";
import { CompareFeaturedShowcase } from "@/components/CompareFeaturedShowcase";
import { CompareTwoCutsHero } from "@/components/CompareTwoCutsHero";
import { BRAND_NAME, BRAND_TAGLINE } from "@/lib/brand";
import { buildRouteMetadata } from "@/lib/seo";
import { SHOWCASE_CONCEPT } from "@/lib/showcase-concept";
import { getHomePageData } from "@/sanity/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  ...buildRouteMetadata({
    title: `One Scene, Two Cuts (Preview) | ${BRAND_NAME}`,
    description: `${BRAND_TAGLINE} Preview direction B: switch between 16:9 Editorial and 9:16 Social cuts from the same source material.`,
    path: "/compare/two-cuts",
    imageUrl: SHOWCASE_CONCEPT.editorial.posterUrl,
    imageAlt: SHOWCASE_CONCEPT.editorial.posterAlt,
  }),
  robots: { index: false, follow: false },
};

export default async function CompareTwoCutsPage() {
  const { featuredProjects, serviceLinks } = await getHomePageData();

  return (
    <main>
      <CompareTwoCutsHero />
      <CompareFeaturedShowcase
        featuredProjects={featuredProjects}
        serviceLinks={serviceLinks}
      />
    </main>
  );
}
