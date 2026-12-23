/** Last content update, shown in the footer base row and the /cv meta band. */
export const LAST_UPDATED = "Dec 2026";

const LEGACY_SITE_URL = "https://gabriele-battistata.vercel.app";

/** Registro's home base. Single source for clock, coords and metadata copy. */
export const BERLIN = {
  city: "Berlin",
  country: "DE",
  countryName: "Germany",
  timeZone: "Europe/Berlin",
  coordinates: "52.5200° N, 13.4050° E",
  coordinatesCompact: "52.5200°N, 13.4050°E",
} as const;

/**
 * Normalizes an environment value to a bare http(s) origin.
 * Accepts bare hosts (e.g. Vercel's "portfolio.vercel.app") by prepending
 * https://, trims whitespace, removes a trailing slash, and rejects values
 * with a path, query, hash or credentials so canonical URLs stay consistent.
 */
function parseSiteOrigin(raw: string | undefined, source: string): string | null {
  const trimmed = raw?.trim();
  if (!trimmed) return null;

  // A trailing slash is just the origin form; any deeper path is rejected below.
  const normalized = trimmed.replace(/\/+$/, "");
  const hasExplicitScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(normalized);
  const withScheme = hasExplicitScheme ? normalized : `https://${normalized}`;
  let url: URL;
  try {
    url = new URL(withScheme);
  } catch {
    throw new Error(`${source} is not a valid URL: "${normalized}"`);
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error(`${source} must use http or https: "${normalized}"`);
  }
  if (url.username || url.password) {
    throw new Error(`${source} must not contain credentials: "${normalized}"`);
  }
  if (url.pathname !== "/" || url.search || url.hash) {
    throw new Error(
      `${source} must be an origin only (no path, query or hash): "${normalized}"`
    );
  }

  return url.origin;
}

/**
 * Canonical site origin, resolved at build time.
 *
 * Precedence:
 * 1. `SITE_URL` — explicit canonical origin (set it in Vercel Production env,
 *    and optionally Preview, or in CI).
 * 2. `VERCEL_PROJECT_PRODUCTION_URL` — Vercel system env for the production
 *    domain (usually a bare host; `https://` is prepended). Preview-only
 *    `VERCEL_URL` is intentionally ignored so previews keep canonical URLs.
 * 3. Legacy Vercel domain — local dev/builds with neither variable set.
 */
export const SITE_URL: string =
  parseSiteOrigin(process.env.SITE_URL, "SITE_URL") ??
  parseSiteOrigin(
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    "VERCEL_PROJECT_PRODUCTION_URL"
  ) ??
  LEGACY_SITE_URL;
