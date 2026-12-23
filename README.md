# Gabriele Battistata — Portfolio

Personal portfolio of a software engineer in Berlin — 5+ years in enterprise software
(Stellantis/FIAT), now moving into applied AI. Built with a
custom **REGISTRO** design system — the portfolio as a working engineering ledger:
ruled rows, bracket indexes, print-job sheets, a live Berlin clock and a dark
“night shift” contact band (see [DESIGN.md](./DESIGN.md)).

**Live routes:** `/` (hero + CV ledger), `/projects` (project spec sheets),
`/models` (interactive 3D-printable models documented as print job sheets, with an
in-browser STL viewer), `/cv` (CV page with a downloadable one-page PDF at
`/cv/Gabriele_Battistata_CV.pdf`).

## Tech Stack

- **Framework:** Next.js 16.5 (App Router) + React 19 + TypeScript (strict)
- **Styling:** Tailwind CSS v4 with REGISTRO raw tokens + `@theme inline` bridge in
  `src/app/globals.css` (semantic component classes, no CSS-in-JS)
- **Fonts:** Geist + JetBrains Mono via `next/font/google` (self-hosted, no CLS)
- **3D:** Three.js via React Three Fiber — spinning 3D mark in the header
  (lazy, SVG fallback, reduced-motion static frame) and an STL viewer split into a
  lazy renderer chunk with error boundary
- **Motion:** one dependency-free `MotionController` module (IntersectionObserver +
  rAF) plus CSS keyframes/transitions — no animation libraries
- **Content:** Structured content in `src/lib/content.ts` (no CMS required)
- **Observability:** Vercel Analytics + Vercel Speed Insights
- **Security:** static Content Security Policy (enforcing in production/preview,
  Report-Only in development) and strict response headers in `next.config.ts`

## Getting Started

Requires Node 24 (see `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Production build (writes `.next/`) |
| `npm run start` | Serve the production build locally on http://localhost:3000 (`next start`) |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`) |
| `npm run smoke` | Post-build smoke test: spawns `next start` on 127.0.0.1:3100 and checks headers, pages, metadata, OG image, sitemap, robots, CV PDF and 404 (`SITE_URL` required; `VERCEL_ENV=production` switches noindex expectations off) |

## Project Structure

```
src/
  app/            # Routes: /, /projects, /models, /cv (+ layout, globals.css, 404/error, OG image, sitemap/robots)
  components/ui/  # Nav, Footer, Band, Button, Chip, Container, Clock, Logo3D*,
                  # SpecimenRack, CopyEmailButton, IndexRail, MotionController, ThemeProvider,
                  # ProjectMedia (image or terminal-style data plate), BrandText, PrintButton
  components/models/  # STL viewer: StlCardViewer, lazy StlCanvas, StlScene,
                      # StlDrawing/StlPlaceholder, error boundary
  lib/            # content.ts (all site content), site.ts (SITE_URL, BERLIN),
                  # metadata.ts (per-route canonical + OG/Twitter), tech-icons.tsx, format.ts
scripts/          # smoke.mjs (post-build smoke test)
public/           # Images, 3D models (.stl), cv/Gabriele_Battistata_CV.pdf
```

## Content Workflow

All profile/project/model content lives in `src/lib/content.ts`. Edit that file to
update the site — no CMS required. Location, clock timezone and coordinates are
centralised in `src/lib/site.ts` (`BERLIN`).

## Design System — REGISTRO

The REGISTRO token system (Ledger light + Night shift dark, typography, ruled
layout, components, motion budget, Berlin copy) is specified in
[DESIGN.md](./DESIGN.md) and implemented as raw CSS custom properties + Tailwind v4
`@theme inline` tokens in `src/app/globals.css`.

- **Theme contract:** inline pre-paint script + `.dark` class + `data-theme` +
  `ThemeProvider`; `color-scheme` per theme; no theme library.
- **Motion:** `data-load` hero sequence, `data-reveal` / `data-reveal-group` scroll
  reveals, rule draws, curtain media reveals, count-up (`5+`), live Berlin clock
  (`Europe/Berlin`, CET/CEST), IndexRail scroll-spy on home, `/projects` and `/cv`, status
  dot pulse, direction-aware specimen rack, animated mobile sheet. Reduced motion,
  no-JS and print are handled explicitly (all hidden states are scoped to `.js`).
- **Berlin relocation:** metadata/OG/Twitter/JSON-LD, footer colophon, live clock and
  coordinates all reference Berlin, Germany (`52.5200° N, 13.4050° E`).
- **Accessibility:** WCAG 2.2 AA focus-visible + hover parity, skip link, one h1 per
  page, labelled landmarks/live regions, keyboard rack, Esc/focus-return mobile
  menu, reduced-motion overrides.

## Deployment

The site is a standard Next.js app deployed on [Vercel](https://vercel.com), which
auto-detects the framework — no `vercel.json` is needed.

1. Import this repository into Vercel under a **Hobby personal account** (Hobby is for
   personal, non-commercial use; use Pro if the site becomes commercial). The site is
   public.
2. Set `SITE_URL=https://<your-domain>` in the **Production** environment (and
   optionally **Preview**). It is read at build time for metadata, Open Graph, JSON-LD,
   `sitemap.xml` and `robots.txt`. When unset, the app falls back to Vercel's
   `VERCEL_PROJECT_PRODUCTION_URL` (the production domain), then to the legacy Vercel
   domain `https://gabriele-battistata.vercel.app` for local dev/builds. Preview-only
   `VERCEL_URL` is intentionally ignored.
3. Add your custom domain in Vercel and point DNS at it — Cloudflare with **DNS-only**
   records or Vercel nameservers. HSTS is provided by Vercel at the platform level;
   after the first deploy, verify headers with `curl -I https://<your-domain>`.
   Security headers are set in `next.config.ts`: a static CSP enforced in
   production and preview (same policy served as `Content-Security-Policy-Report-Only`
   in `next dev`), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`,
   `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, and
   `poweredByHeader: false`. `/cv/Gabriele_Battistata_CV.pdf` gets explicit
   `Content-Type: application/pdf`, `Content-Disposition: inline` and
   `Cache-Control: public, max-age=0, must-revalidate` headers.
4. Preview and local builds send `X-Robots-Tag: noindex, nofollow` and render
   `metadata.robots = { index: false, follow: false }` (only when
   `VERCEL_ENV !== "production"`), so preview URLs stay out of search indexes.
5. Vercel Analytics and Vercel Speed Insights are mounted in the root layout;
   enable both in the Vercel dashboard.

GitHub Actions CI runs lint, `next typegen`, typecheck, build and the smoke test on
branches (with `VERCEL_ENV=preview` and a fallback `SITE_URL`); Vercel handles
deployments, preview URLs and rollback. Local smoke check:

```bash
SITE_URL=https://portfolio.example VERCEL_ENV=preview npm run build
SITE_URL=https://portfolio.example VERCEL_ENV=preview npm run smoke
```

Dependabot checks npm (weekly, minor/patch grouped; TypeScript and ESLint major
upgrades ignored) and GitHub Actions (weekly).

The homelab deployment kit (Podman + Caddy + Cloudflare Tunnel) is archived on branch
`deploy/homelab-kit` (PR #1) and is not part of this branch.
