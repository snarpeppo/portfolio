const FALLBACK_SITE_URL = "https://gabriele-battistata.vercel.app";

function normalizeSiteUrl(raw: string | undefined): string {
  const value = raw?.trim();
  if (!value) return FALLBACK_SITE_URL;
  return value.replace(/\/+$/, "");
}

/**
 * Canonical site origin, resolved at build time.
 * Set SITE_URL for production; falls back to the previous Vercel domain.
 */
export const SITE_URL = normalizeSiteUrl(process.env.SITE_URL);
