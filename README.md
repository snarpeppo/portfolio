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
| `npm run build` | Static export build (writes `out/`) |
| `npm run start` | Serve `out/` locally on http://localhost:3000 (`serve`) |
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

The site builds as a static export (`output: "export"`):

```bash
SITE_URL=https://your.domain npm run build
```

The generated static site is written to `out/`; `SITE_URL` is used for metadata,
`robots.txt` and `sitemap.xml` (configurable in CI via the repository variable
`SITE_URL`).

The `deploy/` directory contains the deployment kit for the no-VM rootless Podman setup:

- `deploy/Containerfile` + `deploy/Caddyfile` — read-only, non-root Caddy image serving
  `out/` on HTTP `:8080` inside the container (clean-URL routing, custom 404, cache
  policy and security headers). Security headers are applied by this Caddyfile; any
  other host serving `out/` must provide equivalent headers itself.
- `deploy/quadlet/` — rootless Podman Quadlet units for the `portfolio` pod
  (`portfolio-web` and `portfolio-tunnel`) with no published host ports.
- `deploy/nftables/portfolio-guard.nft.in` — UID-scoped nftables egress guard for the
  `portfolio` user.
- `deploy/scripts/` — `bootstrap-host.sh` (host packages, `portfolio` user,
  subuid/subgid, guard installation), `deploy-release.sh <image@sha256:...>` and
  `verify-isolation.sh`.

Secrets, the DNS domain and Cloudflare Tunnel configuration are intentionally not in
this repository: the tunnel token is created as the `cloudflared_token` Podman secret
on the host, and the release workflow publishes the image to GHCR on pushes to
`master`. The GHCR package must be public for the unauthenticated rootless pull (or
`portfolio` needs a read-only registry login).
