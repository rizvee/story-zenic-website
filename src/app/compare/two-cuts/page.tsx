import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CompareFeaturedShowcase } from "@/components/CompareFeaturedShowcase";
import { CompareTwoCutsHero } from "@/components/CompareTwoCutsHero";
import { BRAND_NAME, BRAND_TAGLINE } from "@/lib/brand";
import { buildRouteMetadata } from "@/lib/seo";
import { getHomePageData } from "@/sanity/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  ...buildRouteMetadata({
    title: `One Scene, Two Cuts (Preview) | ${BRAND_NAME}`,
    description: `${BRAND_TAGLINE} Experimental comparison route.`,
    path: "/compare/two-cuts",
  }),
  robots: { index: false, follow: false },
};

export default async function CompareTwoCutsPage() {
  if (process.env.ENABLE_COMPARE_ROUTES !== "true") {
    notFound();
  }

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
