import type { Metadata } from "next";
import { CompareFeaturedShowcase } from "@/components/CompareFeaturedShowcase";
import { CompareTheCutHero } from "@/components/CompareTheCutHero";
import { BRAND_NAME, BRAND_TAGLINE } from "@/lib/brand";
import { buildRouteMetadata } from "@/lib/seo";
import { SHOWCASE_CONCEPT } from "@/lib/showcase-concept";
import { getHomePageData } from "@/sanity/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildRouteMetadata({
  title: `${BRAND_NAME} — Video Editing & Motion Design`,
  description: `${BRAND_TAGLINE} Watch selected work, see what goes into each project, and start a conversation.`,
  path: "/",
  imageUrl: SHOWCASE_CONCEPT.editorial.posterUrl,
  imageAlt: SHOWCASE_CONCEPT.editorial.posterAlt,
});

export default async function HomePage() {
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
