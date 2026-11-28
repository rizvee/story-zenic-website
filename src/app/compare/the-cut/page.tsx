import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CompareFeaturedShowcase } from "@/components/CompareFeaturedShowcase";
import { CompareTheCutHero } from "@/components/CompareTheCutHero";
import { BRAND_NAME, BRAND_TAGLINE } from "@/lib/brand";
import { buildRouteMetadata } from "@/lib/seo";
import { getHomePageData } from "@/sanity/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  ...buildRouteMetadata({
    title: `The Cut (Preview) | ${BRAND_NAME}`,
    description: `${BRAND_TAGLINE} Experimental comparison route.`,
    path: "/compare/the-cut",
  }),
  robots: { index: false, follow: false },
};

export default async function CompareTheCutPage() {
  if (process.env.ENABLE_COMPARE_ROUTES !== "true") {
    notFound();
  }

  const { flagshipProject, featuredProjects, serviceLinks } =
    await getHomePageData();

  return (
    <main>
      <CompareTheCutHero project={flagshipProject} />
      <CompareFeaturedShowcase
        featuredProjects={featuredProjects}
        serviceLinks={serviceLinks}
      />
    </main>
  );
}
