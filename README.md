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
| `npm run build` | Production build |
| `npm run start` | Serve production build |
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
