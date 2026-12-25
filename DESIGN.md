# Design

## World

**Herbarium Ledger** — the portfolio reads as a working field ledger from a university herbarium: ink-green folio pages, pressed-sage paper, jade ink, brass and sienna annotations, ruled hairlines, and archive-mono cataloguing. It replaces the previous Royal Amethyst glass look.

The world is recognizable with its content removed: a faint ledger grid, translucent sheet cards, jade rule lines, mint/amber annotations, high-contrast didone headings, and small tracked mono metadata.

## Palette

Three themes share the same semantic tokens in `src/styles/index.css`:

| Role | Dark — Midnight Herbarium | Light — Pressed Sage | Sepia — Tobacco Ledger |
|---|---|---|---|
| Page / sheet | `#0b1310` / `#14211b` | `#f3f4ee` / `#ffffff` | `#f5eddb` / `#fcf6e8` |
| Primary accent (`--accent-crimson`) | `#6fe0bd` jade | `#0e5f4e` verdigris | `#2f5d50` pine |
| Secondary accent (`--accent-gold`) | `#f0b45f` brass | `#8a4b10` burnt amber | `#8a4a12` sienna |
| Solid action (`--accent-solid` → `--accent-solid-end`) | `#0f6e5a` → `#11836b`, white ink | `#0e5f4e` → `#0c7259`, white ink | `#2f5d50` → `#236b57`, white ink |
| Body / muted ink | `#cfded7` / `#93b6a8` | `#364a43` / `#4a6a5e` | `#45382a` / `#655343` |

- Text roles meet WCAG AA (≥ 4.5:1) on page, card, input and tag tints in all three themes.
- Accent hues stay within the ledger's jade/brass idea; there is no purple/violet/cyan neon.
- `--bg-tag` carries the tinted chips; `--grid-line`, `--glow-orb`, and `--shadow-card` tint the ledger grid and sheet lifts to match each theme.

## Typography

- **Bodoni Moda** — display headings (`--font-display`, `font-display`): high-contrast didone for names, section titles, card titles, and presentation headlines.
- **Spectral** — serif voice (`--font-serif`, `font-serif`): italic role lines and serif sub-phrases.
- **Hanken Grotesk** — body and interface copy (`--font-sans`).
- **Azeret Mono** — cataloguing metadata (`--font-mono`): dates, course codes, tags, labels, and microtype.

## Composition

- The single-column document inside the 280px index rail (`.shell`) is unchanged; typography and palette carry the restyle.
- Cards stay translucent sheets lifted by one border and a soft shadow; the ledger grid stays faint behind content.
- Section hierarchy is carried by headings and spacing; small square dots mark section registers.

## Controls

- Primary actions use the solid jade→emerald fill with white ink; secondary controls use paper fills with ledger borders.
- Active filter pills use the solid token pair; inactive pills use the surface tokens.
- `:focus-visible` outlines use the primary accent (2px, 2px offset).
- Theme classes on `<html>` are `dark`, `light`, and `theme-sepia` — the prefixed sepia class avoids Tailwind's built-in `sepia` filter utility, which would otherwise filter the whole page. Stored preference values remain `dark | light | sepia | system`.

## Responsive Behaviour

- Single column under 1024px with the mobile drawer; no horizontal overflow from 320px upward.
- Courseware card action rows wrap at 320px so the "Details" action stays inside the sheet.

## Content and Interaction Rules

- Preserve verified claims and source data in `src/data/portfolioData.js`; no invented metrics, affiliations, publications, or project status.
- Keep the keyboard, dialog, and reduced-motion behaviour from the polish pass intact.
- Font families are referenced only through the four token roles so a future restyle is a token change.

## Prohibitions

- No purple/violet/cyan palette, neon glow fields, or gradient text.
- No new typefaces outside the four token roles.
