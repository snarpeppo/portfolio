# Gabriele Battistata — Portfolio

Personal CV portfolio of a fullstack developer from Turin, Italy. Built with a custom
Soft Clarity design system — minimal surfaces with restrained neumorphic accents (see
[DESIGN.md](./DESIGN.md)).

**Live routes:** `/` (hero + CV), `/projects` (project showcase), `/models` (interactive
3D-printable models with an in-browser STL viewer).

## Tech Stack

- **Framework:** Next.js 16 (App Router) + TypeScript (strict)
- **Styling:** Tailwind CSS v4 with custom Soft Clarity design tokens in `globals.css`
- **3D Viewer:** Three.js via React Three Fiber (lazy-initialized, with error boundary)
- **Content:** Structured content in `src/lib/content.ts` (upgradable to MDX —
  `next-mdx-remote` is reserved for a future blog)

## Getting Started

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

## Project Structure

```
src/
  app/            # Routes: /, /projects, /models (+ layout, globals.css)
  components/ui/  # Component library (Card, Button, Chip, Nav, ...)
  components/models/  # STL viewer (StlCardViewer, StlScene, error boundary)
  lib/            # content.ts (all site content), tech-icons.tsx
public/           # Images, 3D models (.stl), favicon
```

## Content Workflow

All profile/project/model content lives in `src/lib/content.ts`. Edit that file to
update the site — no CMS required.

## Design System

The Soft Clarity token system (colors, typography, surfaces, tactile elevation, shapes)
is specified in [DESIGN.md](./DESIGN.md) and implemented as CSS custom properties +
Tailwind v4 `@theme inline` tokens in `src/app/globals.css`. Dark mode is included via
`.dark` class tokens.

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
   Security headers (CSP Report-Only, `X-Frame-Options`, `X-Content-Type-Options`,
   `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`) are set in
   `next.config.ts`.

GitHub Actions CI runs lint, typecheck and build on branches; Vercel handles
deployments, preview URLs and rollback.

The homelab deployment kit (Podman + Caddy + Cloudflare Tunnel) is archived on branch
`deploy/homelab-kit` (PR #1) and is not part of this branch.
