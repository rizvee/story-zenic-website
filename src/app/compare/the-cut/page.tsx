import type { Metadata } from "next";
import { CompareFeaturedShowcase } from "@/components/CompareFeaturedShowcase";
import { CompareTheCutHero } from "@/components/CompareTheCutHero";
import { BRAND_NAME, BRAND_TAGLINE } from "@/lib/brand";
import { buildRouteMetadata } from "@/lib/seo";
import { SHOWCASE_CONCEPT } from "@/lib/showcase-concept";
import { getHomePageData } from "@/sanity/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  ...buildRouteMetadata({
    title: `The Cut (Preview) | ${BRAND_NAME}`,
    description: `${BRAND_TAGLINE} Preview direction A: framed cinema hero with inline editorial cut.`,
    path: "/compare/the-cut",
    imageUrl: SHOWCASE_CONCEPT.editorial.posterUrl,
    imageAlt: SHOWCASE_CONCEPT.editorial.posterAlt,
  }),
  robots: { index: false, follow: false },
};

export default async function CompareTheCutPage() {
  const { featuredProjects, serviceLinks } = await getHomePageData();

  return (
    <main>
      <CompareTheCutHero />
      <CompareFeaturedShowcase
        featuredProjects={featuredProjects}
        serviceLinks={serviceLinks}
      />
    </main>
  );
}
