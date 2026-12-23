---
name: Registro Portfolio
colors:
  canvas:
    light: '#FFFFFF'
    dark: '#0F1012'
  surface:
    light: '#F4F4F1'
    dark: '#17191C'
  surface-2:
    light: '#EBEBE6'
    dark: '#1F2226'
  ink:
    light: '#0A0A0A'
    dark: '#F3F3F1'
  ink-soft:
    light: '#3D3D3D'
    dark: '#C2C5C9'
  muted:
    light: '#5F5F5F'
    dark: '#8E9297'
  rule:
    light: '#0A0A0A'
    dark: '#34383E'
  rule-strong:
    light: '#0A0A0A'
    dark: '#E9E9E6'
  hairline:
    light: '#D8D8D4'
    dark: '#2A2D31'
  accent:
    light: '#0B4FD6'
    dark: '#7FA5FF'
  accent-hover:
    light: '#0840B0'
    dark: '#9DBAFF'
  on-accent:
    light: '#FFFFFF'
    dark: '#0B1020'
  accent-soft:
    light: '#E8EEFF'
    dark: '#1A2338'
  status:
    light: '#00875A'
    dark: '#3DDC97'
typography:
  hero:
    fontFamily: Geist
    fontSize: clamp(2.25rem, 4.6vw, 3.5rem)
    fontWeight: '400'
    lineHeight: '1.06'
    letterSpacing: -0.022em
    textTransform: uppercase
  page-title:
    fontFamily: Geist
    fontSize: clamp(2.75rem, 6.2vw, 4.75rem)
    fontWeight: '400'
    lineHeight: '0.98'
    letterSpacing: -0.03em
    textTransform: uppercase
  band-title:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: '500'
    letterSpacing: 0.02em
    textTransform: uppercase
  body-lg:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: '400'
    lineHeight: '1.5'
  body:
    fontFamily: Geist
    fontSize: 17px
    fontWeight: '400'
    lineHeight: '1.55'
  label:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: '500'
    letterSpacing: 0.07em
    textTransform: uppercase
  meta:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    letterSpacing: 0.08em
    textTransform: uppercase
  micro:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '400'
    letterSpacing: 0.08em
    textTransform: uppercase
rounded:
  rows: 0
  plates: 0
  tokens: 2px
  controls: 9999px
spacing:
  base: 4px
  container: 1280px
  gutter: clamp(20px, 5vw, 56px)
  header: 64px
motion:
  ease: cubic-bezier(0.2, 0.7, 0.2, 1)
  ease-draw: cubic-bezier(0.65, 0, 0.35, 1)
  press: 90ms
  micro: 140ms
  state: 200ms
  enter: 360ms
  enter-lg: 420ms
  wipe: 560ms
  settle: 600ms
  stagger: 40ms
---

# REGISTRO — the portfolio as a working engineering ledger

**Registro** treats the site as a live document: every fact is a ruled row with
a key, a value and a timestamp. Rules run full-bleed; sections are numbered
bands (`[01] PROFILE` … `[06] CONTACT`); monospace metadata carries the ledger
voice; a live **Berlin** clock, bracket indexes and print-job sheets repeat the
motif across all routes and the OG image.

Three motifs only:

| Motif | What it is | Where |
| --- | --- | --- |
| **Rule draw** | 1px rule draws left→right when a band/entry enters | Band tops, index table, project sheets, mobile menu rows |
| **Posting** | Rows/blocks settle in with a 40ms stagger, 6–10px rise | Rows, heads, spec lists, plate columns, page heads |
| **Tick** | Immediate mechanical feedback: 3px arrow, fill, press, icon roll, label tick | Pills, links, rows, thumbs, theme toggle, copy, rack |

The ledger aesthetic is precise and dry; character comes from the `[OFF THE
CLOCK]` row, the specimen rack, the live 3D mark and the dark “night shift”
contact band.

## Token pipeline

Raw custom properties are unprefixed and theme-flipped; `--color-*` is reserved
for the Tailwind v4 `@theme inline` bridge so utility names never collide with
raw tokens (`src/app/globals.css`):

- **Raw:** `--canvas`, `--surface`, `--surface-2`, `--ink`, `--ink-soft`,
  `--muted`, `--rule`, `--rule-strong`, `--hairline`, `--accent`,
  `--accent-hover`, `--on-accent`, `--accent-soft`, `--status`,
  `--status-border`.
- **Bridge:** `--color-canvas: var(--canvas)` … (used by `bg-*`/`text-*`
  utilities); fonts `--font-sans: var(--font-geist)…`, `--font-mono:
  var(--font-jetbrains-mono)…`.
- **Theme contract:** an inline pre-paint script reads `localStorage.theme`
  (else OS preference), toggles `.dark` on `<html>` and writes `data-theme`;
  `ThemeProvider` stays the single client store. `color-scheme` is set per
  theme. No theme library.
- **Night shift:** `.dark` flips the raw tokens; `.dark-band` re-declares the
  same night tokens locally so the contact band/strip and footer stay dark in
  both themes. The IndexRail receives the same tokens via `data-on-dark` when
  the active spy section is a `.dark-band`.
- `@custom-variant dark` stays available.

## Colors

| Role | Light (“Ledger”) | Dark (“Night shift”) |
| --- | --- | --- |
| Canvas (`--canvas`) | `#FFFFFF` | `#0F1012` |
| Surface (`--surface`) | `#F4F4F1` | `#17191C` |
| Surface 2 (`--surface-2`) | `#EBEBE6` | `#1F2226` |
| Ink (`--ink`) | `#0A0A0A` | `#F3F3F1` |
| Ink soft (`--ink-soft`) | `#3D3D3D` | `#C2C5C9` |
| Muted (`--muted`) | `#5F5F5F` | `#8E9297` |
| Row rule (`--rule`) | `#0A0A0A` | `#34383E` |
| Band rule (`--rule-strong`) | `#0A0A0A` | `#E9E9E6` |
| Hairline (`--hairline`) | `#D8D8D4` | `#2A2D31` |
| Accent (`--accent`) | `#0B4FD6` | `#7FA5FF` |
| Accent hover (`--accent-hover`) | `#0840B0` | `#9DBAFF` |
| On accent (`--on-accent`) | `#FFFFFF` | `#0B1020` |
| Accent soft (`--accent-soft`) | `#E8EEFF` | `#1A2338` |
| Status (`--status`) | `#00875A` | `#3DDC97` |

- **Accent** is limited to signal: primary pills, active nav pill, bracket
  indexes, focus rings, row accent ticks, link hovers, spec codes and the 3D
  logo's base cylinder (rings stay white in both themes).
- **Rules vs hairlines:** row/band rules are ink (`--rule`, `--rule-strong`);
  `--hairline` is the quiet internal divider and token border.
- **Elevation:** none. Depth is created by the night-shift bands, row hover
  fill (`--accent-soft`) and 1px rules. No shadows, no gradients, no blur.

## Typography

Two self-hosted families via `next/font/google` (no external requests, no CLS):

- **Geist** (`--font-geist`, mapped to `--font-sans`): hero statement, page
  titles, band titles, rows, prose. Uppercase is applied via CSS for UI labels
  and titles; prose stays sentence case.
- **JetBrains Mono** (`--font-jetbrains-mono`, mapped to `--font-mono`):
  ledger metadata only — clocks, bracket indexes, row indexes, keys, spec rows,
  tokens, counts, captions, sheet codes.

Scale floor: body 17px, body-lg 20px, mono meta 12px, micro 11px (never
smaller). Display sizes use `clamp()` so 320px never overflows. Tabular
numerals (`font-variant-numeric: tabular-nums`) are set on clocks, counters,
stat values and dimensions.

## Layout & geometry

- Base unit 4px; container `1280px` with fluid gutters
  `clamp(20px, 5vw, 56px)`. **Rules are full-bleed**; content aligns to the
  container via `.container` or `.bleed-row`.
- Row anatomy: `56px` index · `3/12` key · `9/12` value; collapses to
  index + stacked key/value at ≤720px.
- Header 64px (56px ≤980px), three zones: brand (Logo3D 40px + name), centred
  live Berlin clock, nav/toggles/Contact pill.
- **Radius:** `0` on rows, plates, media, viewers and images; `2px` on skill
  tokens; `9999px` on controls only (pills, active nav pill, status badge,
  theme/menu toggles, rack arrows).
- Sticky header uses `position: sticky`; the mobile sheet is an absolute
  overlay below it. Anchor targets carry
  `scroll-margin-top: calc(var(--header-h) + 8px)`.

## Components

- **Nav** (`src/components/ui/Nav.tsx`): sticky ruled bar, CSS-only rolling
  sun/moon theme toggle (`.icon-roll`, driven by `.dark`), nav pills with
  accent `aria-current`, Contact pill, 44px menu toggle and an animated ruled
  mobile sheet (`data-state` machine: opening → open → closing, 220ms guard,
  row rules draw, Esc returns focus, breakpoint close). Renders the scroll
  progress line as its first child.
- **Logo3D / Logo3DFallback / Logo3DLoader**: spinning cylinder + rings,
  theme-aware accent material (`#0B4FD6` / `#7FA5FF`, rings white). Loaded via
  `next/dynamic` (`ssr: false`) with a same-size SVG fallback (CSS vars). rAF
  pauses offscreen/on hidden tabs; prefers-reduced-motion renders a static
  frame; cleanup disposes geometries, materials and the renderer. Used at 40px
  in the header on every page — the only WebGL logo instance.
- **Clock**: live `Europe/Berlin` time via `Intl.DateTimeFormat` (CET/CEST
  automatic), aligned to the second boundary, refreshed on
  `visibilitychange`, SSR placeholder `Berlin · --:--:--`. Variants: full
  (`Berlin · HH:MM:SS CET`), compact (no zone), footer (full, aria-hidden).
- **MotionController** (`src/components/ui/MotionController.tsx`): one client
  module mounted in the layout. Owns two shared `IntersectionObserver`s
  (`reveal` on `[data-reveal], [data-count]` with `rootMargin: 0px 0px -10% 0px`;
  `spy` on `[data-spy-section]` with `-42% 0px -52% 0px`), the rAF-throttled
  scroll listener with cached `maxScroll` + `ResizeObserver` (scroll-progress
  line + bottom-of-page spy check), the `5+` count-up (720ms, 140ms delay,
  easeOutCubic), and the IndexRail state (aria-current, `is-visible`,
  `data-on-dark`, 1600ms tooltip announce). It signals
  `data-motion-ready` on `<html>` on mount/route change; the pre-paint script
  removes `.js` after ~2.8s if that signal never arrives, so a hard JS/chunk
  failure still reveals all content. Any init failure or missing
  `IntersectionObserver` removes `.js` immediately.
- **IndexRail**: fixed right 8px, vertically centred, ≥1200px only, hidden
  until the first spy target is active (never without JS). Home: 6 links;
  `/projects`: 2 project links; `/cv`: 6 section links; `/models`: none. 44px tall pills, tooltip
  labels on hover/focus/announce. The dark contact band is a spy target on
  home and `/projects`: when it becomes active (including at the very bottom
  of the page, where a short strip sits below the spy band) the rail gets
  `data-on-dark`; on `/projects` it has no rail link, so `aria-current` is
  cleared while the rail stays visible.
- **SpecimenRack**: 4:5 ruled photo cell with `Fig. 0N — …` caption. With more than one
  photo: `01 / 03` counter in an `aria-live="polite"` status row, 44px pause/play,
  prev/next arrows, 64px ruled thumbnails (`aria-pressed`), keyboard
  Left/Right, direction-aware slide (`data-dir`, incoming 300ms / outgoing
  180ms, initial photo uses load curtain + settle only via `data-rack-ready`).
  With the single current photo (`profile-1`) only the frame and caption render
  (no controls, counter, thumbs, live region or arrow-key handler).
  Auto-advances every 5.5s (timer resets on any index change); pauses while
  the image is hovered, keyboard focus is inside the rack (except the
  pause/play toggle), off-screen or the tab is hidden; the caption live region
  is `aria-live="off"` while autoplay runs and `polite` for manual navigation;
  `prefers-reduced-motion` disables autoplay (manual play still possible via
  the toggle).
  Hero load timings are trimmed for LCP: no opacity fade on the rack wrapper
  (opacity animations defer LCP), rack curtain 80ms, first-image settle 80ms
  + 600ms duration (image loads eagerly with `fetchPriority="high"`).
- **CopyEmailButton**: clipboard API with `execCommand` fallback, `Copied` /
  `Copy failed` for 2s, `aria-live` label + `aria-label` state,
  `data-state` styled pill with 7.5rem min-width, press 0.96.
- **Band / Container**: `Band` draws the full-bleed top rule (`::before`),
  renders `[NN] TITLE` + meta/aside, and optionally registers `dark` and
  `spy`. Children are not auto-wrapped so index tables can bleed edge to edge
  while plates/sheets sit in `.container`.
- **Button / Chip**: pills (`accent` / `outline`, `md` / `sm`) with internal
  hrefs via `next/link`, external `http(s)` auto `target="_blank"` +
  `rel="noopener noreferrer"`, `#hash`/`mailto` as anchors. `Chip` renders
  `.token` (`span` or `li`) with a hairline, 2px radius, mono 12px uppercase
  label and an optional 14px monochrome icon.
- **StlCardViewer / StlCanvas / StlScene / StlDrawing / StlPlaceholder /
  StlErrorBoundary**: print-job stage (`surface` + 48px hairline grid, 1px
  rule, 4:3) with `CAT. 0N` and `DRAG TO ROTATE` overlay tags (the drag hint
  is hidden under `@media (hover: none), (pointer: coarse)` since touch
  pointers cannot rotate). The heavy renderer (`@react-three/fiber` +
  three.js) lives in `StlCanvas` and is loaded with `next/dynamic`
  (`ssr: false`) only when the viewer nears the viewport (200px rootMargin).
  A static technical drawing (`StlDrawing`) stands in before load, without JS
  and on error; the error boundary swaps in “3D preview unavailable”. Model
  material uses the theme accent; dimensions render in a reserved mono row so
  loading never shifts layout.
- **Header/Footer/Tables**: full-bleed index table rows (`index-row`) and
  project table rows (`ptable-row`) are interactive ledger rows with
  background fill + 2px accent tick (`::before` scaleY) on hover/focus.
  Footer is a dark band: base row (© / updated + built-with / live clock) +
  Berlin colophon with meta and links (email, GitHub, LinkedIn, CV).
  Contact bands on home/projects/models/cv close the page in night-shift tokens
  with the pulsing status pill (`Open to new opportunities`).

## Motion

The full choreography lives in the motion spec
(vault: `projects/portfolio/docs/registro-motion-spec.md`); implementation
lives in `src/app/globals.css` (tokens + engine) and `MotionController`.

- **Curves:** `--ease` (enter/state) and `--ease-draw` (rules, curtains, menu
  sheet). No bouncy curves.
- **Budget:** one loud moment per viewport, everything animates once per page
  view, max 880ms, stagger chains ≤ 6 steps (`--i` capped at 6), only
  transform/opacity. Ambient loops: clock (1s, second-aligned) and status dot
  pulse (2.4s, paused until its band posts). No animation libraries.
- **Load (`data-load`):** `rise | fade | word | curtain | settle | rule`,
  delay `--d` ms, word index `--i` (16ms). Self-resolving CSS keyframes.
- **Scroll (`data-reveal`):** `band` (rule draw 560ms), `media` (curtain +
  settle 1.045→1, tags fade in), `row` (6px / 360ms), `rise` (10px / 420ms);
  `data-reveal-group` gives DOM-order `--i` (cap 6), `data-reveal-delay` sets
  `--d`. Reveals never re-hide.
- **Ticks:** arrow shift 3px on hover/focus, row accent tick, pill press,
  theme icon roll (200ms), copy label tick (180ms), rack caption tick (200ms),
  rack arrows nudge 2px + press 0.94.
- **Reduced motion:** explicit overrides — no load animations, reveals
  visible/no transform, band rules scaleX(1), curtains `content: none`, media
  images untransformed, viewer tags visible, rack/menu/rail transitions off,
  status dot pulse off; count-up writes the final value and the menu closes
  synchronously.
- **No-JS / JS failure:** all hidden states, curtains and slides are scoped to
  `.js`; if the motion module fails it removes `.js`, and if its chunk never
  loads the pre-paint script strips `.js` after ~2.8s without
  `data-motion-ready`. Without JS the mobile nav sheet renders as a static
  ruled list, dead controls (theme toggle, copy, rack controls, menu toggle)
  are hidden, and the STL stage shows its drawing.
- **Print:** rail/progress/menu/interactive controls hidden, reveals and
  curtains forced open, job sheets kept whole (`break-inside: avoid`).

## Berlin & content

All location references point to **Berlin, Germany** (`52.5200° N, 13.4050° E`):

- `src/lib/content.ts` → `profile.location = "Berlin, Germany"`, coordinates,
  and the `Fig. 01 — Portrait, Berlin` specimen caption.
- `src/lib/site.ts` → `BERLIN` constant (city, country, time zone coords).
- `src/app/layout.tsx` → metadata/OG/Twitter copy (“from Berlin”, keywords
  Berlin/Germany) and JSON-LD `addressLocality: "Berlin"`,
  `addressCountry: "DE"`.
- Clock timezone `Europe/Berlin`; header/footer labels `Berlin · HH:MM:SS
  CET/CEST`; footer colophon `Berlin, DE (52.5200°N, 13.4050°E)`.
- Hero meta `[Location] Berlin, DE (52.5200°N, 13.4050°E)`.
- `opengraph-image.tsx` renders the Ledger palette, meta band, bracket
  eyebrow, live-mark rings and Berlin coords (Geist + JetBrains Mono TTFs
  from `assets/`).

## Accessibility

- One `<h1>` per page; skip link; `main` focusable (`tabIndex={-1}`) with
  `scroll-margin-top: calc(var(--header-h) + 8px)` so the skip target clears
  the sticky header; semantic landmarks and uniquely labelled navs (index
  table `Projects index`, rail `Project sections`); sections
  `aria-labelledby` their band titles.
- `:focus-visible` 2px accent outline (offset 2px; inset on rows/sheet rows).
  Hover effects are mirrored on `:focus-visible` for pills, rows, tokens
  links, icon buttons, nav, menu rows, toggles and the skip link.
- Contrast: ink on canvas, ink-soft on canvas, muted on canvas (≥ 4.5:1),
  white on accent (light), `#0B1020` on accent (dark) all meet WCAG 2.2 AA.
- Live regions: rack caption + counter (`aria-live="polite"
  aria-atomic="true"`), copy label (`aria-live="polite"`).
- Keyboard: rack arrows Left/Right; mobile sheet Escape closes and returns
  focus; rail links are only tabbable while visible (visibility hidden
  otherwise); external links expose accessible names.
- Reduced motion, no-JS and print paths are first-class (see Motion).
- Images keep contextual alt text from `content.ts`; decorative drawings,
  duplicate clocks, icons and the 3D mark are `aria-hidden`.

## Performance

- Transform/opacity only; no `will-change` on rows; two shared observers with
  unobserve-on-first-hit; re-init on route change; one passive rAF-throttled
  scroll listener (progress + bottom-of-page spy check); no scroll listeners
  for spy intersection; count-up terminates; ambient loops are the clock + dot
  pulse only.
- CLS safeguards: word spans keep spaces; curtains are absolute overlays;
  tabular numerals in counters/clocks; fixed rail; overlay mobile sheet;
  min-width copy pill; reserved clock slot; fixed 4:5 rack and 4:3/16:10 media
  aspect ratios; STL dimensions row reserves height; fonts self-hosted with
  `display: swap` + metric fallbacks.
- 3D budget: Logo3D (40px header on all routes) is dynamically imported with
  an SVG fallback and pauses rAF offscreen/hidden. The STL renderer is split
  into `StlCanvas` and only fetched when a viewer approaches the viewport.
  No new dependencies, no animation/UI libraries.
