import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const SITE_NAME = "Gabriele Battistata — Portfolio";
export const AUTHOR_NAME = "Gabriele Battistata";
export const AUTHOR_ROLE = "Software Engineer → Applied AI";
export const SITE_DESCRIPTION =
  "Software engineer in Berlin with 5+ years in enterprise software for Stellantis/FIAT, now moving into applied AI: RAG, evals, tool calling and guardrails.";

type PagePath = "/" | "/projects" | "/models" | "/cv";

// The file-based OG image lives in the root segment (`src/app/opengraph-image.tsx`).
// Nested `openGraph`/`twitter` objects are replaced wholesale by Next, so the image
// has to be repeated on every route.
const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `Gabriele Battistata — ${AUTHOR_ROLE}, Berlin`,
};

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
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
