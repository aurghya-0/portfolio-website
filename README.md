# Aurghyadip Kundu — Academic & Faculty Portfolio (React + Vite)

A modern, high-performance, single-page academic portfolio application for **Aurghyadip Kundu**, Assistant Professor in the Department of Engineering, Science and Humanities at VIT Pune. Built with **React 18**, **Vite**, and styled with an **Academic Syllabus** layout and a **Midnight Herbarium & Pressed Sage** theming family across dark, light, and sepia modes.

---

## 🌟 Key Features

- **Academic Syllabus Navigation (`SidebarNav`)**: Sticky sidebar with section navigation, active-section tracking, a mobile drawer, and a three-mode theme switcher (`Dark`, `Light`, `Sepia`, `System`).
- **Interactive Publications Catalog (`PublicationsSection`)**:
  - Live full-text search across paper titles, venues, abstracts, and keywords.
  - Category filter tabs (*AI & Risk Optimisation*, *IoT & Healthcare*, *Software Engineering*).
  - Expandable abstract cards and formatted **BibTeX** code blocks.
  - One-click copy-to-clipboard citation feedback with animated toast notifications.
- **Pedagogy & Course Offerings (`TeachingSection`)**: Structured cards detailing lab practicals, outcomes, and tech stacks.
- **Career & Experience Timeline (`ExperienceSection`)**: Responsive vertical timeline covering university faculty appointments, IQAC Core Committee roles, NAAC Criteria 2 coordination, and industry IoT development.
- **Institutional Leadership & Service (`LeadershipSection`)**: Faculty advisory, CodeNEST club mentorship, Open Source Student Developers Club, and NVIDIA Jetson Lab governance.
- **Toolkit & Qualifications (`ToolkitSection`)**: Matrix of technical competencies (CUDA, OpenMP, MPI, Python, C/C++) and academic degrees (M.Tech CSE, B.Tech CSE).
- **Office Hours & Direct Inquiry Form (`ContactSection`)**: Direct email/social cards and interactive contact form with mail client fallback.
- **Themeable Academic Aesthetics**: Typography with Google Fonts (*Bodoni Moda*, *Spectral*, *Hanken Grotesk*, *Azeret Mono*), Lucide React and inline brand SVG icons, dark/light/sepia themes applied before first paint, and reduced-motion support.

---

## 📁 Repository Structure

```
.
├── public/
│   ├── profile.jpg     # Hero section portrait image
│   └── CNAME           # Custom domain mapping (aurghyadip.in)
├── src/
│   ├── components/     # Modular React components (sections, modals, palette, icons)
│   ├── courseware/     # Standalone courseware catalog entry (`/courseware/`)
│   ├── hooks/          # Shared theme and dialog accessibility hooks
│   ├── utils/          # Motion preference helpers
│   ├── data/
│   │   └── portfolioData.js # Structured data model for all sections
│   ├── styles/
│   │   └── index.css   # CSS design system, theme tokens & layout
│   ├── App.jsx         # Main application container & scroll observer
│   └── main.jsx        # React application entry point
├── index.html          # Vite HTML template with Google Fonts & CDN icons
├── package.json        # NPM dependencies & scripts
├── vite.config.js      # Vite build configuration
└── README.md           # Project documentation
```

---

## 🚀 Local Development

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Dev Server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:5173`.

3. **Production Build**:
   ```bash
   npm run build
   ```
   The compiled bundle will be generated in the `docs/` directory.

---

## 📜 License & Copyright

© 2026 Aurghyadip Kundu. All rights reserved.
