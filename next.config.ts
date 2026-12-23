import type { NextConfig } from "next";

// Static CSP (no nonce: a nonce would require proxy.ts and dynamic rendering;
// Next does not support hashes for inline scripts). `script-src-attr 'none'`
// is safe: the site has zero inline event handler attributes.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "form-action 'self'",
].join("; ");

const isDevelopment = process.env.NODE_ENV === "development";
const isProductionDeployment = process.env.VERCEL_ENV === "production";

// Strict-Transport-Security is intentionally not set here: Vercel provides HSTS
// at the platform level. Verify it after the first deploy with `curl -I`.
// Enforcing in production/preview; Report-Only in development so React eval and
// HMR keep working while violations are still observable.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: isDevelopment
      ? "Content-Security-Policy-Report-Only"
      : "Content-Security-Policy",
    value: contentSecurityPolicy,
  },
  // Preview and local builds stay out of search indexes; production is indexable.
  ...(isProductionDeployment
    ? []
    : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
];

const pdfHeaders = [
  { key: "Content-Type", value: "application/pdf" },
  {
    key: "Content-Disposition",
    value: 'inline; filename="Gabriele_Battistata_CV.pdf"',
  },
  {
    key: "Cache-Control",
    value: "public, max-age=0, must-revalidate",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/cv/:file*.pdf",
        headers: pdfHeaders,
      },
    ];
  },
};

export default nextConfig;
