# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are academic recruiters, hiring committees, research collaborators, and fellow faculty evaluating Aurghyadip Kundu's research, teaching, leadership, and open-source work. Secondary users are students looking for course material, laboratory resources, project guidance, and office hours.

## Product Purpose

This website is Aurghyadip Kundu's academic portfolio. It helps a visitor understand his current academic role, publication record, teaching range, curriculum work, leadership contributions, open-source output, and contact details, then reach supporting evidence or initiate contact.

## Positioning

The portfolio combines academic research, practical pedagogy, applied computing, and open-source development in one evidence-led faculty profile.

## Operating Context

Visitors assess the portfolio on desktop or mobile, often while reviewing a candidate, scanning publications, finding a course, or validating an academic profile. Existing interactions include searchable publications, course and courseware detail views, presentation mode, command-palette search, multiple color themes, a standalone courseware showcase, and SyncTask project pages.

## Capabilities and Constraints

- Preserve all verified portfolio content and claims.
- Preserve routes, working interactions, theme selection, search, modals, and courseware navigation.
- The visual work must improve the full responsive experience across the portfolio and related standalone pages.
- The primary visitor outcome is recruiter or collaborator confidence followed by direct contact or deeper review of evidence.
- The existing React 18 and Vite 5 implementation must remain.

## Brand Commitments

The portfolio is associated with the name Aurghyadip Kundu, the VIT Pune affiliation, and the supplied portrait asset. The existing academic evidence, courses, publications, tools, and project pages are product truth; the visual redesign must not invent new credentials, metrics, testimonials, or project claims.

## Evidence on Hand

The repository contains structured portfolio content in `src/data/portfolioData.js`, a supplied profile portrait in `profile.jpg` and `public/`, publication metadata, course and curriculum information, open-source project links, courseware details, and standalone SyncTask pages.

## Product Principles

- Lead with credible evidence rather than decoration.
- Make long-form academic material easy to scan and compare.
- Give each major achievement a clear destination and supporting detail.
- Keep student resources easy to reach without weakening the recruiter-focused opening.
- Use expressive visual hierarchy while preserving clarity, accessibility, and existing behavior.

## Accessibility & Inclusion

The site must remain usable with keyboard navigation, reduced motion, responsive layouts, and sufficient text and focus contrast across its supported light, dark, and sepia themes.
