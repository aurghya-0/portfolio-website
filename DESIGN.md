# Design

## World

The portfolio uses a **technical dossier / drafting-office folio**. It treats academic evidence as reviewed work sheets: structured, measurable, legible, and ready for close inspection. The old glass-card purple identity is not inherited.

The visual world is recognizable with its content removed: cool paper grounds, blueprint grid structure, cobalt rules, vermilion annotations, offset paper shadows, square-cornered controls, numbered index rails, and condensed editorial display type.

## Palette

- **Paper:** `--bg-page` is the primary canvas; `--bg-card` is a lifted sheet.
- **Blueprint ink:** `--accent-blue` and `--accent-gold` carry index marks, evidence metadata, and structural emphasis.
- **Redline:** `--accent-crimson` is reserved for active state, primary actions, and key annotations.
- **Working neutrals:** body copy uses `--text-body`; secondary evidence uses `--text-muted`; rules use `--border-main`.
- Light, dark, and sepia palettes preserve the same semantic roles rather than becoming separate identities.

## Typography

- **Archivo Narrow** provides the condensed display voice for names, section titles, and project headings.
- **IBM Plex Sans** carries all body copy and interface labels.
- **IBM Plex Mono** is limited to registers, measurements, dates, tags, code, and technical metadata.
- Section display type stays large and decisive; body text uses a practical reading measure and never inherits the display face.

## Composition

- The first viewport is a dossier cover, not a hero-metric template: dominant identity, role, recruiter actions, portrait, and an evidence register.
- Main navigation is a persistent index rail on desktop and an offset drawer on mobile.
- Sections are full-width evidence sheets with strong headings and concise side notes.
- Cards appear only where the content is a discrete object, such as a course, publication, project, or credential. Repeated nested glass treatments are prohibited.
- Dense records use rules, alignment, and white space before containers.

## Controls

- Primary actions use solid vermilion fills; secondary actions use paper fills and one-pixel blue rules.
- Filter controls remain compact rectangular tabs rather than decorative pills.
- Focus indicators are always visible and use a three-pixel vermilion outline.
- Motion is limited to short movement or reveal feedback; users who prefer reduced motion receive an effectively static interface.

## Responsive Behavior

- The desktop portfolio is a two-column shell: a 248px index rail and flexible document.
- Below 1024px, the shell becomes a single column and navigation moves into the mobile header.
- Below 900px, the portrait moves below the cover copy, section headings stack above notes, and the index drawer clears the sticky header.
- Metric registers become two columns on small screens.
- Standalone courseware and SyncTask routes retain the same palette, typography, square corners, and paper rules while expressing their own content hierarchy.

## Content and Interaction Rules

- Preserve verified claims and source data in `src/data/portfolioData.js`.
- Do not invent metrics, testimonials, affiliations, project status, or publication details.
- Recruiter actions remain publications, presentation, search, and direct contact.
- Student resources remain findable through course, courseware, project, and office-hours sections.
- Interactive demos must state that their data is local and temporary when that behavior is true.

## Prohibitions

- No glass blur, decorative glow fields, gradient text, purple/cyan AI-palette styling, or same-size icon-card section grids.
- No eyebrow over section headings; the heading must carry the hierarchy.
- No thick colored side borders on content cards.
- No decorative numeric section labels; numbers belong only to the navigation index or factual sequence.
