---
name: Soft Clarity Portfolio
colors:
  surface: '#f6f9ff'
  surface-dim: '#d5dae1'
  surface-bright: '#f6f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4fb'
  surface-container: '#e9eef5'
  surface-container-high: '#e4e9f0'
  surface-container-highest: '#dee3ea'
  on-surface: '#171c21'
  on-surface-variant: '#414752'
  inverse-surface: '#2b3136'
  inverse-on-surface: '#ecf1f8'
  outline: '#656b76'
  outline-variant: '#c1c7d3'
  surface-tint: '#005fac'
  primary: '#005da8'
  on-primary: '#ffffff'
  primary-container: '#2276cb'
  on-primary-container: '#fdfcff'
  inverse-primary: '#a4c9ff'
  secondary: '#006a63'
  on-secondary: '#ffffff'
  secondary-container: '#8bf1e6'
  on-secondary-container: '#006f67'
  tertiary: '#8b4c00'
  on-tertiary: '#ffffff'
  tertiary-container: '#af6100'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d4e3ff'
  primary-fixed-dim: '#a4c9ff'
  on-primary-fixed: '#001c39'
  on-primary-fixed-variant: '#004884'
  secondary-fixed: '#8ef4e9'
  secondary-fixed-dim: '#71d7cd'
  on-secondary-fixed: '#00201d'
  on-secondary-fixed-variant: '#00504a'
  tertiary-fixed: '#ffdcc1'
  tertiary-fixed-dim: '#ffb779'
  on-tertiary-fixed: '#2e1500'
  on-tertiary-fixed-variant: '#6c3a00'
  background: '#f6f9ff'
  on-background: '#171c21'
  surface-variant: '#dee3ea'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: -0.01em
  title-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: -0.005em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  meta:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.08em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.25rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1200px
  gutter: 32px
  margin-mobile: 24px
  section-gap: 96px
---

## Brand & Style

**Soft Clarity** is a minimal, clear, modern evolution of the original neumorphic portfolio. The brand personality stays precise, technical, and tactile: it targets clients and engineering managers who value attention to detail, but it lets whitespace, typography, and content hierarchy carry the page instead of heavy extrusion.

The rule is **70 / 20 / 10**:

- **70% flat:** canvas, text, informational panels, project cards, footer.
- **20% tonal + hairline:** grouping surfaces, separators, metadata, hover states.
- **10% tactile neumorphism:** primary CTA, compact theme/menu controls, active nav item, gallery prints, inputs.

Depth is a signal of interaction and hierarchy, never decoration. There is no nested depth: a single tactile element per block, and media never receive inset shadows.

## Colors

The palette is unchanged: a cool blue-tinted canvas (`#f6f9ff`), the Italian Blue accent (`#005da8`), dark slate headings (`#171c21` / `#2d3436`), and AA-safe muted text (`#414752`, `#656b76`).

| Role | Light | Dark |
|---|---|---|
| Canvas (`surface`) | `#f6f9ff` | `#1a1d23` |
| Tonal panel (`surface-container-low`) | `#eff4fb` | `#1e2128` |
| Paper card (`card`) | `#ffffff` | `#22262e` |
| Decorative hairline | `outline-variant` at 60% | `outline-variant` at 60% |
| Interactive control border | `outline` (`#656b76`) | `outline` (`#8a8f9a`) |

- **Italian Blue** remains the only accent, used sparingly for primary actions, active states, links, and one word in the hero name.
- **Hairlines** are decorative and use `outline-variant/60`. Interactive controls (ghost buttons, icon buttons, inputs) use the full `outline` token so their boundary stays above 3:1 contrast.
- **Tactile shadows** are compact and derived from the surface: light mode uses a white top-left highlight and `rgba(13, 39, 80, 0.14)` bottom-right shadow; dark mode uses `rgba(0,0,0,0.28)` and `rgba(255,255,255,0.055)`.

## Typography

**Inter** remains the only text family. **JetBrains Mono** (already loaded) is reserved for real metadata: hero location and years, work/education periods, project years, skill categories, and STL dimensions. Do not add decorative monospace eyebrows above titles.

- **Display** 48/32px: hero name, large 404.
- **Headline** 24px: section titles, project card titles, model titles, experience role, education degree.
- **Title small** 20px: project titles nested inside an experience role, so the role stays dominant.
- **Body** 18/16px: taglines, prose, card descriptions, bullets.
- **Label** 14px: buttons, chips, nav links, stats labels.
- **Meta** JetBrains Mono 12px, uppercase, tracked 0.08em: metadata only.

Section headings are clean text — the previous engraved/letterpress treatment is retired. Project card titles use `headline`, not `display`; `display` is reserved for standalone titles and hero moments.

## Layout & Spacing

The layout keeps the fixed-grid philosophy: 12 columns on desktop, 32px gutters, 24px mobile margins, 1200px max container. Generous breathing room still lets the compact shadows resolve without collision.

- Section padding: 64px mobile / 96px desktop.
- Heading-to-content gap: 32px mobile / 48px desktop.
- Section headers close with a full-width 1px hairline and 24px bottom padding.
- Card grids keep 24px mobile / 32px desktop gaps.
- Card internal padding: 24px default, 32px on desktop for large tonal panels.

## Elevation & Depth

Implementation lives in `src/app/globals.css` as `shadow-soft*` utilities and component classes. Old oversized elevation tiers (`-20/-28px` offsets) are retired.

| Token | Shadow | Use |
|---|---|---|
| `shadow-soft-sm` | `-3px -3px 8px` / `3px 3px 8px` | circular theme/menu controls at rest |
| `shadow-soft` | `-6px -6px 14px` / `6px 6px 14px` | primary CTA at rest |
| `shadow-soft-lg` | `-14px -14px 24px` / `14px 14px 24px` | gallery prints only |
| `shadow-soft-pressed-sm` | `inset ±3px 8px` | primary CTA hover, active nav item, small control press, input rest |
| `shadow-soft-pressed` | `inset ±6px 14px` | primary CTA active |

Rules:

1. **One tactile moment per block.** The gallery is the only place where a large soft shadow is allowed.
2. **No depth on information.** Bio, skills, experience, education, stats, project cards, tags, and footer are flat.
3. **No nested depth.** Images, canvases, and STL stages have no inset overlay; an image never sits inside a raised frame inside a raised card.
4. **Pressed means state.** Inset shadows appear on hover/press for controls and on the active navigation item — not as decoration.
5. **Dark mode leans on tone and hairline**, keeping tactile shadows only on CTA, compact controls, and gallery prints.

## Shapes

- **Cards and tonal panels:** 20px (`rounded-xl`, `1.25rem`).
- **Media, inputs, buttons, nav items:** 12px (`rounded-md`, `0.75rem`).
- **Chips and badges:** full pill radius only.
- **Gallery prints:** 20px outer frame, 12px inner image.
- **STL stage:** 12px flat tonal frame with a 1px hairline border.

## Components

- **Cards:** Flat `neo-card` base = 1px `outline-variant/60` border + 20px radius. `tone="card"` uses the paper surface (projects, models, 404/error); `tone="panel"` uses the tonal grouping surface (bio, skills, experience, education). No shadow, no hover scale, no fake click affordance.
- **Project cards:** Paper surface, zero padding on the card shell, image full-bleed at the top with `aspect-video`, then a 24px content block. Title `headline`, year in mono meta, hairline above the flat tag row. No inset media frame.
- **Buttons:** Secondary (`neo-button`) is a ghost control with 12px radius and control-grade `outline` border; hover fills with the tonal panel. Primary (`neo-button-primary`) is the tactile moment: raised `soft` at rest, pressed-sm on hover, pressed on active with a 0.98 scale. Social links use the circular ghost `neo-button-icon`.
- **Navigation:** Sticky translucent bar with a 1px hairline. Inactive links are flat ghost rows; the active item uses `shadow-soft-pressed-sm` + primary text. Theme and mobile menu controls are 40px `neo-tactile-sm` circles. Mobile menu is flat with a hairline above the theme row.
- **Chips:** Flat pills with hairline border and canvas fill, no shadow. Reserved for tech stack tags; dates, years, periods, and categories use mono metadata instead.
- **Inputs:** 12px radius, control-grade `outline` border, compact inset `pressed-sm` at rest, primary border on focus, global focus-visible ring.
- **Code blocks:** Flat tonal surface with hairline and 12px radius; no inset shadow.
- **Sections:** Clean `headline` title + `body-lg` subtitle, closed by a full-width hairline. No engraved text, no short gradient divider.
- **Stats:** A single typographic strip framed by top/bottom hairlines with vertical dividers on desktop; no cards and no decorative icons.
- **Gallery:** Keeps the physical stacked-print shuffle and all motion/reduced-motion behavior. Frame uses `card` surface, hairline, radius 20px, `shadow-soft-lg`; inner photo radius 12px, no inset overlay.
- **STL models:** Flat paper card; stage is a tonal `neo-media` frame with hairline border and 12px radius; dimensions render in mono meta; download is a compact ghost button.
- **Footer:** Hairline top border; social links are plain text links with primary hover, not pills.
- **Skip link:** Solid primary pill top-left on focus, with heading-colored focus outline.

## Motion

- Control color/border transitions: 180–200ms ease.
- Tactile controls: 180ms shadow transition, 120ms transform; only the primary CTA scales on active (0.98); circular controls settle to 0.95 on press.
- No hover scale or press emulation on cards.
- Existing gallery shuffle, FadeIn reveals, and reduced-motion rules are preserved.
