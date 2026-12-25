# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

General professional and academic audience; all three groups are served at equal priority (confirmed):

- Academic hiring committees, recruiters, and academic peers evaluating credibility.
- Students (current and prospective) looking for courses, courseware, and teaching resources.
- Industry, open-source, and product contacts (collaborators, package users, SyncTask users).

## Product Purpose

Personal academic and faculty portfolio for Aurghyadip Kundu — Assistant Professor in the Department of Engineering, Science and Humanities at VIT Pune and open-source developer. The site presents his academic record, publications, teaching, appointments, institutional service, open-source packages, projects, and contact channels, and hosts a catalog of courseware portals.

A first visit should establish credibility and lead to contact, hiring, or collaboration inquiries (confirmed). It also routes students to courseware and showcases open-source work as supporting proof of the same record.

## Positioning

One public record that combines peer-reviewed publications, faculty appointments and accreditation/committee roles, live courseware portals authored for actual courses, and open-source packages published on CTAN, Typst Universe, and GitHub. A generic template portfolio or third-party academic profile could not truthfully present that first-hand combination in one place.

## Operating Context

Public web presence at `aurghyadip.in` (GitHub Pages; static build output to `docs/`), shared as a single link in academic and professional outreach and read on desktop and mobile. Visitors scan the record, open or assign the courseware portals, and make contact through email, social links, vCard download, or the embedded Tally form.

The SyncTask Android app landing page (`/synctask/`) and its privacy policy (`/synctask/privacy/`) are separate compliance and product-landing pages built by the same Vite project; they are outside this product's scope (confirmed).

## Capabilities and Constraints

- Surfaces in scope (confirmed): portfolio home (`src/App.jsx`) and courseware catalog (`courseware/index.html` → `src/courseware/CoursewareApp.jsx`).
- Home sections: Orientation, Research & Papers (publications), Courses & Pedagogy, Courseware Portals, Appointments (experience), Service & Clubs (leadership), Open Source, Qualifications & Skills, Office Hours & Contact.
- Home features: syllabus-code sidebar navigation, Cmd/Ctrl+K command palette, Cmd/Ctrl+Shift+P presentation mode, theme toggle (dark, light, sepia, system), publication search/filter with expandable abstracts and BibTeX copy, course detail modal, CV modal rendered from site data, vCard download, Tally contact form embed, scroll progress indicator, page transitions.
- Courseware catalog: five external laboratory portals (KernelCraft OS Lab, Advanced Python/EDA, PCC-CS393 Python, C Programming, PCC-CS593 Java) with category filtering, iframe previews, and links to live sites and GitHub repositories.
- All factual content is centralized in `src/data/portfolioData.js`.
- Binding constraint (confirmed): facts must not change. Publications, degrees and GPAs, appointments and dates, roles, metrics, course details, package names and links, and contact details must be preserved as recorded.
- Existing stack: Vite 5, React 18, Tailwind CSS v4, lucide-react; static build to `docs/` with `public/CNAME` = `aurghyadip.in`.
- Undecided: accessibility conformance standard (none established).

## Brand Commitments

- Owner and identity: Aurghyadip Kundu — Assistant Professor & Open Source Developer.
- Custom domain: `aurghyadip.in`.
- Existing assets: `public/profile.jpg` portrait, `public/CNAME`.
- Current copy is written in a formal third-person academic voice (repository evidence, not an explicitly confirmed binding constraint).

## Evidence on Hand

- `src/data/portfolioData.js`: 4 peer-reviewed publications (NASL 2026, ICADM 2022, Springer Nature 2021, IJAER 2018), 6 courses, 5 appointments (Feb 2022–present), 7 institutional service and club roles, 6 authored open-source packages, 3 projects, 2 degrees (M.Tech CSE 8.74/10.0; B.Tech IT 7.39/10.0), skills and interests.
- `public/profile.jpg`: portrait photo.
- 5 live courseware portals with public GitHub Pages URLs and GitHub repositories.
- External profiles: GitHub, LinkedIn, X, Instagram, Google Scholar link.
- Contact details: email, phone, Tally form embed.
- Absent (do not fabricate): testimonials, press coverage, student outcome metrics, a downloadable PDF CV file.

## Product Principles

1. The record is fixed, not marketing copy: every factual claim traces to the verified record and is never altered, inflated, or embellished.
2. A first visit must establish credibility and make contact obvious: the inquiry path (email, vCard, form) is the primary conversion.
3. Serve academic peers, students, and open-source contacts at equal standing: the scholarly record and the teaching/courseware resources are both first-class and findable.
4. Keep scope honest: portfolio home and courseware catalog are the product; SyncTask pages remain separate compliance and product-landing surfaces.
