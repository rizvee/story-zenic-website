import type { Metadata } from "next";
import { StudioAnnotatedHero } from "@/components/StudioAnnotatedHero";
import { StudioHomeShowcase } from "@/components/StudioHomeShowcase";
import { BRAND_NAME, BRAND_OG_IMAGE_URL, BRAND_TAGLINE } from "@/lib/brand";
import { buildRouteMetadata } from "@/lib/seo";
import { getHomePageData } from "@/sanity/lib/data";
import { buildResponsiveImageUrl } from "@/sanity/lib/image";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { flagshipProject } = await getHomePageData();
  const ogSource =
    flagshipProject?.heroStill ??
    flagshipProject?.cardImage ??
    flagshipProject?.coverImage;
  const ogUrl =
    buildResponsiveImageUrl(ogSource, 1200, 630, 82) ?? BRAND_OG_IMAGE_URL;

  return buildRouteMetadata({
    title: `${BRAND_NAME} | Video Editing & Motion Design`,
    description: `${BRAND_TAGLINE} Watch selected work, see what goes into each project, and start a conversation.`,
    path: "/",
    imageUrl: ogUrl,
    imageAlt: ogSource?.alt || `${BRAND_NAME} | ${BRAND_TAGLINE}`,
  });
}

export default async function HomePage() {
  const { flagshipProject, featuredProjects, serviceLinks } =
    await getHomePageData();

  return (
    <main>
      <StudioAnnotatedHero project={flagshipProject} />
      <StudioHomeShowcase
        flagshipProject={flagshipProject}
        featuredProjects={featuredProjects}
        serviceLinks={serviceLinks}
      />
    </main>
  );
}
