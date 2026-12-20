---
name: anti-slop-design
description: Anti-AI-slop frontend design system and finish gate for Bharath Reddy's Earth Observation, Remote Sensing, and Hydrology portfolio. Use before editing HTML, CSS, JS, animations, or 3D scenes in this repository so every change stays cohesive, intentional, and free of generic AI template clichés.
---

# Anti-Slop Design System — Earth Observation Portfolio

## 1. Ground Identity in the Domain (Not Generic SaaS)
This is a **Scientist/Engineer (ISRO / NRSC)** portfolio covering Remote Sensing, Synthetic Aperture Radar (SAR), Hydrology, GIS, and interactive 3D terrain — *not* a generic tech startup template.

- **Visual metaphors that belong here**: topographic contour lines, lat/lon graticules, elevation ramps, radar swath lines, sensor coordinates, clean editorial cartography, scientific monograph typography.
- **Visual clichés explicitly BANNED**:
  - Blurred neon/emerald/blue glowing hero orbs (`blur-[150px] animate-pulse`).
  - Capsule/pill badges with glowing green "live" status dots (e.g., `● Location · Coordinates`).
  - Fake sci-fi/telemetry chrome on 3D viewers (`DEM_TERRAIN_01.GLB`, triangle counts, crosshair corner brackets, heavy toolbar boxes).
  - Unrequested vanity KPI/stats strips jammed between Hero and About.
  - Default `Inter`-only typography paired with generic `slate-900` + `emerald-600` gradient headlines everywhere.
  - Rainbow pastel card backgrounds with tilted white icon squares.
  - Blanket identical `fade-up` copy-pasted blindly without rhythm or choreography.
  - `animate-bounce` floating action buttons or `animate-float` bobbing interactive 3D canvases.
  - Using `Typed.js` as a fake loading spinner or buzzword marquee (`"Fast Learner"`).
  - Cookie-cutter 3×3 identical card grids where flagship engineering work gets the same weight as a stub.

## 2. Typography & Color Token Contract
Always consume CSS custom properties from `:root` / `[data-theme="dark"]` / `[data-theme="light"]` — never scatter raw Tailwind default hexes or ad-hoc slate/gray classes.

- **Typefaces** (loaded with `display=swap` and crisp fallbacks):
  - Display: **Space Grotesk** (tight tracking `-0.025em` to `-0.035em` on headings).
  - Body: **IBM Plex Sans** (comfortable `1.65` line height, `<= 65ch` measure for prose).
  - Mono / Scientific metadata: **IBM Plex Mono** (years, DOIs, coordinates, elevation, tags, nav indices, tabular numerals `font-variant-numeric: tabular-nums`).
- **Dual Theme Parity (Light Topographic + Dark Observatory)**:
  - Light theme ("Topographic Map"): warm cartographic paper (`#f4f2ec`), crisp ink (`#141918`), hairline rules (`rgba(20, 25, 24, 0.12)`), deep forest/teal signal accent (`#0d6b56`), subtle amber contour highlight (`#b46b24`).
  - Dark theme ("SAR Observatory"): deep ocean/slate (`#0a0f12`), surface panels (`#11181c`), crisp parchment ink (`#e8edea`), hairline rules (`rgba(232, 237, 234, 0.10)`), crisp sea-foam/radar emerald signal (`#34d399`), warm copper secondary highlight (`#d99043`).
  - Persist choice in `localStorage` with `prefers-color-scheme` fallback and apply the theme synchronously in `<head>` before first paint (zero flash).
  - Check WCAG AA contrast (`>= 4.5:1` for body text, `>= 3:1` for large text/controls) in **both** themes.

## 3. Layout, Rhythm & Component Restraint
- **Editorial hierarchy**: alternate spacious asymmetric sections with crisp hairline borders (`1px solid var(--border)`), not floating white drop-shadow boxes on gray backgrounds.
- **Featured Projects (Bento + Filter)**: promote flagship projects (SAR SegFormer, SRI Explorer, SGWI Explorer, WBIS) with richer layouts, sensor/domain labels, and interactive inspection (e.g., SAR/Water mask interactive comparison slider); keep secondary projects compact and scannable.
- **Hobby & Field Tools Separation**: separate field/utility tools (`Data Capture`, `DraftGen`) from browser games (`Tappy Bird`, `Guess the Word`, `Indian Bingo`, `Sodaswap`) so every shelf has one cohesive visual grammar.
- **Interactive 3D Canvas**: anchor `<model-viewer>` inside a grounded instrument frame with subtle coordinate HUD, camera view presets, loading progress bar, and poster fallback — never float/bob it while users drag.
- **Icons**: use crisp inline SVG icons (Lucide-style 1.5–1.75px stroke) instead of legacy FontAwesome 4.x font sheets.

## 4. Purposeful Motion Budget
- Honor `@media (prefers-reduced-motion: reduce)` globally for CSS transitions, keyframes, scroll reveals, and 3D auto-rotation.
- Animate **only** `transform`, `opacity`, and `clip-path`.
- Reserve motion for high-signal moments:
  1. One subtle staggered hero entrance on load.
  2. Scroll-linked reading progress hairline & active nav indicator.
  3. Targeted section reveals using `IntersectionObserver` (subtle `translateY(16px)` + opacity, never dramatic spinning/zooming).
  4. Tactile transitions on filter tabs, theme switch, interactive SAR comparison handle, camera preset pills, and drawer/modal open-close.

## 5. Finish Gate (Before Presenting Any Build)
Before concluding any UI update:
1. **Asset check**: no missing files, no broken icons, no unused libraries (no jQuery, no Play CDN bloat unless strictly justified), optimized 3D/image weights with `alt` text and `loading="lazy"` below the fold.
2. **Data integrity**: single source of truth in `context.js` (no stale duplicate `MY_CONTEXT`), graceful offline/error fallbacks for live APIs (Publications & AI assistant).
3. **Accessibility**: semantic landmarks (`header`, `main`, `nav`, `section`, `footer`), skip-to-content or keyboard-focusable controls, visible `:focus-visible` rings, `aria-pressed`/`aria-expanded` states on toggles/filters/dialogs.
4. **Live browser verification**: serve on `localhost`, inspect both **Light** and **Dark** themes at desktop and mobile widths, verify zero console errors, test theme toggle, project filters, 3D viewer, SAR slider, publications fallback/search, and assistant drawer.
