---
name: Neumorphic Portfolio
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
  outline: '#717783'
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
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1200px
  gutter: 32px
  margin-mobile: 24px
  section-gap: 128px
---

## Brand & Style
The brand personality is precise, technical, and highly tactile. It targets potential clients and engineering managers who value attention to detail and modern web aesthetics. The design system leverages **Neomorphism** to create a soft, extruded UI that feels physical and interactive.

The aesthetic prioritizes depth through light and shadow rather than color or lines. The emotional response should be one of calm sophistication—a digital workspace that feels "soft" to the touch while maintaining the structural integrity of a professional developer's portfolio.

## Colors
The palette is centered around a light blue-tinted neutral (`#f6f9ff` — the `surface` token in the frontmatter above) which serves as the canvas for all neumorphic effects.

- **Primary Canvas:** Used for the background and the surface of all components to ensure they blend seamlessly into the page.
- **Shadows:** A dual-shadow system is required for the "extruded" effect. A light shadow (`#FFFFFF`, `--neo-shadow-light`) on the top-left and a dark blue-tinted shadow (`rgba(13, 39, 80, 0.18)`, `--neo-shadow-dark`) on the bottom-right. In dark mode the tokens invert (dark light-side, faint white dark-side).
- **Accents:** A sophisticated Italian Blue (`#005da8`, `primary`) is used sparingly for active states, links, and key calls to action to provide a focal point within the monochromatic environment.

## Typography
The system uses **Inter** exclusively to maintain a clean, systematic, and developer-centric appearance. 

The typographic hierarchy relies on weight and slight letter-spacing adjustments rather than drastic color changes. Headings should be dark grey (`#2D3436`) to contrast against the soft background. Use "Display" sizes for project titles and "Body" sizes for technical descriptions.

## Layout & Spacing
The layout follows a **Fixed Grid** philosophy to ensure the neumorphic shadows have enough room to "breathe" without overlapping or feeling cluttered. 

- **Breathing Room:** Use large section gaps (128px+) to separate different portfolio sections (Hero, Projects, Skills).
- **Grid:** A 12-column grid on desktop with generous 32px gutters. 
- **Alignment:** Components should be center-aligned or staggered to emphasize the 3D nature of the project cards.

## Elevation & Depth
Depth is the core of this design system. It is achieved through two distinct states, implemented as the `neo-elevated*` / `neo-pressed*` utility classes in `src/app/globals.css`:

1. **Elevated (Default):** Components appear to pop out of the background. The default size uses a top-left shadow of `-20px -20px 28px` in `--neo-shadow-light` and a bottom-right shadow of `20px 20px 28px` in `--neo-shadow-dark`. Small (`sm`) variants use `-10px/-10px 14px`; large (`lg`) variants use `-28px/-28px 36px`.
2. **Pressed (Active/Inset):** Components appear sunken into the surface. Use the same coordinates and colors with `inset` shadows.

Avoid traditional "floating" shadows (black with low opacity). Every shadow must be a derivative of the background color or pure white.

## Shapes
Neumorphism requires significant roundedness to allow the light-source simulation to wrap around corners naturally. 

- **General Elements:** Use a 0.5rem radius for smaller inputs and buttons.
- **Large Cards:** Use `rounded-xl` (1.5rem) for project cards and containers to soften the overall interface and enhance the "organic" feel of the extruded surfaces.

## Components
- **Buttons:** By default, buttons are "Elevated." On hover, they transition toward the "Pressed" (inset) state, and on click (active) they are fully pressed. Label text remains the primary accent color or dark grey.
- **Cards:** Used for project showcases. They should feature a soft outer elevation. Inside the card, screenshots should be nested with a subtle `inset` shadow to look like they are embedded in the surface.
- **Input Fields:** Use the "Pressed" (inset) state as the default for text fields to create a clear affordance that they can be filled.
- **Chips:** Small "Elevated" pills used for tech stack tags (e.g., "React", "TypeScript").
- **Code Blocks:** Displayed in a "Pressed" container with a monospaced font, using a slightly darker version of the background for the internal surface to provide visual separation.