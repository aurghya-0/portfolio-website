# Design

## World

**Blue–White–Red Lecture Deck** — the academic record as a live lecture deck: full-bleed flat poster slides in cobalt blue (`#1446D8`), paper white (`#FFFFFF`) and signal red (`#C8172C`), oversized Anton capitals, thick 2px rules and slightly rounded 8–12px corners. It replaces the Herbarium Ledger field-ledger look.

Recognizable with all content removed: alternating solid-colour full-height slides, huge uppercase headings paired with a poster numeral, flat bordered cards with no shadow or blur, and a fixed flat top bar.

## Palette

Global theme tokens live in `src/styles/index.css`; each slide carries its own solid tone override.

| Role | Light (paper) | Dark (ink blue) | Blue slide (`.tone-blue`) | Red slide (`.tone-red`) |
|---|---|---|---|---|
| Background | `#ffffff` | `#07103a` | `#1446d8` | `#c8172c` |
| Card / tag / input | `#ffffff` / `#e9efff` / `#f1f4fc` | `#0c1a55` / `#1a2f8c` / `#0c1a55` | transparent / `#2b57de` / `#ffffff` | transparent / `#a51222` / `#ffffff` |
| Primary ink / body / muted | `#0a1744` / `#1b2a5c` / `#3f4d7c` | `#ffffff` / `#d4ddff` / `#b3c0f0` | `#ffffff` / `#ffffff` / `#dce6ff` | `#ffffff` / `#ffffff` / `#ffe6e8` |
| Accent red | `#c8172c` | `#ff8a94` | `#ffd9dd` (index/emphasis) | `#ffffff` |
| Accent blue | `#1446d8` | `#9ab5ff` | `#ffffff` | `#ffffff` |
| Solid action | `#1446d8` → white ink | `#2f61ee` → white ink | `#ffffff` → `#0a1744` ink | `#ffffff` → `#a51222` ink |

- Text roles meet WCAG AA (≥4.5:1) on every slide tone and both themes; verified across home and `/courseware/`.
- There are no gradients, blur, glow or drop shadows in the portfolio surfaces. Depth is a 1.5–2px border and solid fill only.
- `html.theme-sepia` and `.glass-card` remain only for the out-of-scope SyncTask pages.

## Typography

- **Anton** — display voice (`--font-display`, `font-display`): cover name (`deck-hero`, max 6rem), slide headings (`deck-title`, clamped 2.25–4.5rem, uppercase, tracking −0.02em), poster numerals and quick-stat values.
- **Archivo** — heading voice (`--font-heading`, `font-heading`): card and list titles, bold leads, institution lines.
- **Public Sans** — body (`--font-sans`, `font-sans`): `.deck-body` 17–18px, 1.6 line-height; `.deck-lead` 21–30px bold.
- **DM Mono** — metadata (`--font-mono`, `font-mono`): labels, dates, codes, chips, buttons (13px floor).

Type sizes are authored large on purpose: slide titles are 36–72px, card titles 20–24px, body 16–18px. No functional text is smaller than 12px.

## Composition

- `<main>` is a vertical deck of ten `.slide` sections (`#cover` + 01–09), each `min-height:100svh`, `scroll-snap-align:start`; the page uses `scroll-snap-type: y proximity` so long slides never trap scrolling.
- A fixed 64px top bar (`TopBar`) holds the red `AK` monogram, section links (≥1360px), slide counter with previous/next arrows, search, presentation mode, theme toggle and an Index button below 1360px. `IndexMenu` opens a full-screen blue slide index.
- Slides alternate solid fields: Cover blue → 01 paper → 02 blue → 03 paper → 04 red → 05 paper → 06 blue → 07 paper → 08 blue → 09 red.
- Each section opens with `SlideHeading`: a large poster numeral beside the Anton title. The red progress rule sits under the top bar.
- Cards are flat (`flat-card`, 10px radius, 1.5px border). Lists that would read as repetitive card grids use rule-separated rows or numbered pillars (Research Pillars, Courseware portals, Appointments).
- A thin red scrollbar, red text selection and flat white-focus outlines complete the surface.

## Controls

- `.btn-primary` uses the solid action pair; `.btn-line` is outlined; `.btn-sm` is the compact step. All have 8–10px radius and no shadow.
- `.field` inputs are solid white on coloured slides and surface-tinted on paper, with AA placeholder tokens.
- `.chip` is the small mono tag; highlight chips in the skills matrix reuse the solid action pair.
- Focus rings are 3px `--focus-ring` (blue on paper, white on blue/red), offset 3px.
- Themes: `html.light` (default) and `html.dark`, stored as `light | dark | system`; the pre-paint script applies the class before first paint. Legacy `sepia` storage folds into the two-tone system.

## Responsive Behaviour

- Below 1360px the top-bar section links collapse into the `IndexMenu`; slide counter and arrows hide below 768px while native scrolling and the index remain.
- No horizontal overflow from 320px to 1440px on home or `/courseware/`; the cover name wraps and top-bar controls compact at 320px.
- Scroll snapping and transitions switch off under `prefers-reduced-motion: reduce`.

## Content and Interaction Rules

- Preserve verified claims and source data in `src/data/portfolioData.js`; no invented metrics, affiliations, publications, or project status.
- Keep the keyboard, dialog and reduced-motion behaviour: every overlay uses `useDialogA11y`, the palette is combobox/listbox/option, and `IndexMenu` traps focus and restores it on close.
- Slide findings from the earlier audit remain fixed (accessible course cards, labelled inputs, `aria-pressed` filters, focus restore).

## Prohibitions

- No gradients (including gradient text), blur/glass, glow orbs, or drop shadows.
- No palette outside cobalt blue, paper white, signal red and their tinted inks; no purple/violet/sepia in portfolio surfaces.
- No full-pill containers or large radii; corners stay 8–12px.
