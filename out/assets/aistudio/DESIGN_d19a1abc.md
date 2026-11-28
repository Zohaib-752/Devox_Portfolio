---
name: Kinetic Editorial Monolith
colors:
  surface: '#131412'
  surface-dim: '#131412'
  surface-bright: '#393937'
  surface-container-lowest: '#0d0e0d'
  surface-container-low: '#1b1c1a'
  surface-container: '#1f201e'
  surface-container-high: '#292a28'
  surface-container-highest: '#343533'
  on-surface: '#e4e2de'
  on-surface-variant: '#c6c8b2'
  inverse-surface: '#e4e2de'
  inverse-on-surface: '#30312e'
  outline: '#8f937e'
  outline-variant: '#454837'
  surface-tint: '#b4d34c'
  primary: '#d9f96d'
  on-primary: '#293500'
  primary-container: '#bddc54'
  on-primary-container: '#4d5f00'
  inverse-primary: '#526600'
  secondary: '#c6c7c3'
  on-secondary: '#2f312e'
  secondary-container: '#484947'
  on-secondary-container: '#b8b9b5'
  tertiary: '#ebece3'
  on-tertiary: '#2f312b'
  tertiary-container: '#cfd0c8'
  on-tertiary-container: '#575952'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d0ef65'
  primary-fixed-dim: '#b4d34c'
  on-primary-fixed: '#171e00'
  on-primary-fixed-variant: '#3d4d00'
  secondary-fixed: '#e2e3df'
  secondary-fixed-dim: '#c6c7c3'
  on-secondary-fixed: '#1a1c1a'
  on-secondary-fixed-variant: '#454745'
  tertiary-fixed: '#e2e3da'
  tertiary-fixed-dim: '#c6c7bf'
  on-tertiary-fixed: '#1a1c17'
  on-tertiary-fixed-variant: '#454841'
  background: '#131412'
  on-background: '#e4e2de'
  surface-variant: '#343533'
typography:
  display-hero:
    fontFamily: Space Grotesk
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 76px
    letterSpacing: -0.04em
  display-hero-mobile:
    fontFamily: Space Grotesk
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 52px
    letterSpacing: -0.03em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.025em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 30px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 22px
    fontWeight: '500'
    lineHeight: 28px
    letterSpacing: -0.015em
  body-lg:
    fontFamily: Work Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Work Sans
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  body-sm:
    fontFamily: Work Sans
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  code-md:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: -0.02em
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.06em
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 10px
    fontWeight: '700'
    lineHeight: 12px
    letterSpacing: 0.12em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-desktop: 2.5rem
  margin: 1.25rem
  margin-tablet: 2.5rem
  margin-desktop: 5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 3rem
---

## Brand & Style

This design system establishes an architectural, editorial identity tailored for a senior independent software engineer working across React, Laravel, and WordPress ecosystems. Drawing foundational cues from Swiss International Style and contemporary print monographs, the aesthetic discards tech-industry cliches—omitting saturated violet gradients, diffuse colored glows, rounded pill cards, and generic frosted glass. 

Instead, the interface prioritizes structured discipline, severe hierarchy, deliberate whitespace, and high-contrast typography. The emotional posture is quiet mastery: authoritative, engineered, restrained, and intentional. Every container, line, and character sits with purposeful weight. Micro-accents in sharp botanical lime highlight engineering status and interactive hooks, contrasting against an enveloping, warm deep-carbon canvas.

## Colors

The color architecture is built strictly on low-reflectance carbon substrates, tactile warm-ivory text values, and surgical deployments of an acidic olive-lime accent.

- **Background Canvas (`#111210`):** An organic deep charcoal holding slight green-warm undertones, avoiding the eye fatigue of absolute `#000000`.
- **Surface Elevation (`#171816`):** The primary container and panel surface, providing subtle contrast from the canvas floor without drop shadows.
- **Hairline Structural Borders (`#232522`):** Crisp 1px boundary lines for layout framing, grid partitions, and table separators.
- **Display & High Emphasis Typography (`#F4F4F0`):** Off-white ivory, eliminating blinding contrast while maintaining razor-sharp editorial legibility.
- **Body & Secondary Copy (`#A2A49C`):** Neutral gray with a mossy tint, calibrated for long-form case studies and technical documentation.
- **Captions & Metadata (`#72746C`):** Muted stone-olive tone for monospaced timestamps, Git commit logs, and secondary specs.
- **Primary Accent (`#BDDC54`):** A sharp, de-saturated electric lime. Reserved exclusively for interactive focus, live deployment states, active tabs, and critical calls-to-action. Never applied as decorative gradient washes or background floods.

## Typography

The typographic hierarchy pairs architectural modernist sans-serif forms with brutalist technical monospace accents:

- **Display & Headlines (`Space Grotesk`):** Delivers distinct editorial tension with ink-trap inspired geometry and tight negative tracking (`-0.03em` to `-0.04em`). Headlines must feel typeset, heavy, and physically grounded.
- **Prose & Case Studies (`Work Sans`):** Selected for exceptional screen legibility across dense project writeups, rationales, and structural documentation. Provides calm neutral pacing against the expressive display headers.
- **System Tags, Metas, & Code Blocks (`JetBrains Mono`):** Operates as the functional engineer's tool. Set in all-caps or tabular data rows for dates, commit SHAs, stack taxonomies (`REACT`, `LARAVEL`, `HEADLESS WP`), execution metrics, and architecture diagrams.

## Layout & Spacing

Layouts adhere to an asymmetric 12-column editorial grid structured by fine hairline axes. Content does not float loosely; it snaps to defined horizontal and vertical dividers.

- **Grid Architecture:** Desktop displays leverage a 12-column system constrained to an ultra-wide max-width of 1440px with `2.5rem` gutters. Tablet collapses to 8 columns with `1.5rem` gutters; mobile collapses to a single or 2-column stacked register with `1.25rem` outer margins.
- **Structural Partitioning:** Sections are isolated via full-bleed top or bottom borders (`#232522`) rather than arbitrary vertical whitespace blocks.
- **Rhythm & Proportions:** Vertical rhythm alternates between compressed data zones (dense lists using `space-xs` and `space-sm`) and generous editorial intervals (display hero introductions using `space-xl` and above).

## Elevation & Depth

Visual hierarchy is maintained without heavy blur drop shadows, colorful atmospheric glows, or skeuomorphic bevels:

- **Strict Tonal Tiering:** Elevation changes are conveyed exclusively through color steps:
  - Base viewport: `#111210`
  - Interactive/raised modules & side-panels: `#171816`
  - Focus/active overlay rows: `#1E201D`
- **Hairline Framing:** Surface separation is reinforced by continuous 1px `#232522` borders.
- **Zero Soft Shadows:** Blur radii for shadows are standard `0px`. When hovering interactive cards or case preview panes, depth is signaled by shifting border colors from `#232522` to `#353833` or invoking a sharp 1px `#BDDC54` corner indicator.

## Shapes

The geometric vocabulary prioritizes industrial precision and crisp physical edges:

- **Base Radius:** Components leverage near-zero rounding (`0.25rem` / `4px`) or hard zero corners (`0px`). Rounded-pill structures, bubbly chips, and heavy organic radiuses are strictly prohibited.
- **Containers & Project Cards:** Fixed at `rounded-none` or subtle `rounded-sm` to maintain the feeling of technical index cards and printed broadsheets.
- **Status Badges & Chips:** Square-cut with 1px border lines, echoing terminal badges and printed spec sheets.

## Components

### Buttons
- **Primary Action:** Solid `#BDDC54` background with pure `#111210` typography, set in `JetBrains Mono` (medium weight, uppercase, tracking `0.06em`). Border radius is `0.25rem`. Zero shadow. Hover state shifts background to a slightly brighter `#C6E062`.
- **Secondary Action:** Transparent background with a 1px `#232522` outline and `#F4F4F0` text. Hover state darkens border to `#72746C` and shifts background to `#171816`.
- **Inline Text Links:** Warm off-white `#F4F4F0` text featuring a solid `#BDDC54` 1px underline offset by 4px.

### Cards & Project Showcase Modules
- Constructed on surface `#171816` with a uniform 1px `#232522` border.
- Cards feature strict internal grid headers dividing metadata (year, client, stack) using hairline horizontal dividers.
- Hover interactions avoid buoyant vertical movement; instead, the border transitions cleanly to `#3A3D37`, and the project index number `#72746C` transitions to `#BDDC54`.

### Code & Tech Stack Chips
- Set in `label-caps` (`JetBrains Mono`, 10px uppercase).
- Rendered with an ultra-subtle background `#171816`, text in `#A2A49C`, and a crisp 1px `#232522` border.
- Active or highlighted tags switch border and font color directly to `#BDDC54`.

### Data Lists & Experience Chronology
- Built using tabular rows separated by 1px bottom borders in `#232522`.
- Fixed 3-column layout: Date/Period (`JetBrains Mono`, `#72746C`), Role & Client (`Space Grotesk`, `#F4F4F0`), Architecture/Stack (`JetBrains Mono`, `#A2A49C`).
- Row hover triggers an immediate shift of the background to `#141513` with no easing delay.

### Form Inputs & Terminal Inquiries
- Flat fields utilizing `#111210` or `#171816` background with a 1px `#232522` boundary.
- Input copy in `Work Sans` (`#F4F4F0`), label elements positioned top-left in `label-mono` (`#72746C`).
- Focus state eliminates standard browser rings and applies a sharp 1px `#BDDC54` perimeter.

### Live System Indicator (Status Pill)
- A specialized component indicating project availability.
- A minimalist module with a 6px solid `#BDDC54` square dot followed by `AVAILABLE FOR Q3 CONTRACTS` in `label-mono`, enclosed in a 1px border.