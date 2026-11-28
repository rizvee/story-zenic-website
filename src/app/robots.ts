import type { MetadataRoute } from "next";
import { IS_INDEXABLE_PRODUCTION, PRODUCTION_SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  if (!IS_INDEXABLE_PRODUCTION || !PRODUCTION_SITE_URL) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/studio", "/api/"],
      },
    ],
    sitemap: `${PRODUCTION_SITE_URL}/sitemap.xml`,
  };
}
