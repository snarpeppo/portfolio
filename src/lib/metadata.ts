import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const SITE_NAME = "Gabriele Battistata — Portfolio";
export const AUTHOR_NAME = "Gabriele Battistata";
export const AUTHOR_ROLE = "Full Stack Developer";

type PagePath = "/" | "/projects" | "/models";

interface PageMetadataOptions {
  /** Page title without the site suffix; `null` for the home page. */
  title: string | null;
  description: string;
  path: PagePath;
}

/**
 * Per-route metadata: complete openGraph / twitter objects (Next replaces
 * nested objects wholesale, so every page must provide its own url + titles)
 * and a canonical URL for the route. File-based opengraph-image is added by
 * Next independently of the openGraph object.
 */
export function pageMetadata({
  title,
  description,
  path,
}: PageMetadataOptions): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const shareTitle =
    title === null
      ? `${AUTHOR_NAME} — ${AUTHOR_ROLE}`
      : `${title} — ${AUTHOR_NAME}`;

  return {
    title: title === null ? { absolute: shareTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: SITE_NAME,
      title: shareTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
    },
  };
}
