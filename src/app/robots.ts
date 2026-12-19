import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Required for metadata route handlers under `output: "export"` (Next.js 16).
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
