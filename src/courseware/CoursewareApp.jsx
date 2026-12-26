import React, { useState, useEffect } from 'react';
import { COURSEWARE_SITES, AUTHOR_INFO } from '../data/portfolioData';
import CoursewareIframeModal from './CoursewareIframeModal';
import CoursewareModal from '../components/CoursewareModal';
import ThemeToggle from '../components/ThemeToggle';
import CommandPalette from '../components/CommandPalette';
import PageTransitionCurtain, { navigateWithTransition } from '../components/PageTransitionCurtain';
import useTheme from '../hooks/useTheme';
import {
  ArrowLeft, Search, Globe, Github, ExternalLink, Sparkles,
  CheckCircle2, Monitor,
} from 'lucide-react';

const CATEGORIES = [
  'All',
  'Operating Systems',
  'Python & Data Science',
  'Python & Data Mining',
  'C & Systems Programming',
  'Java & OOP',
];

export default function CoursewareApp() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [previewSite, setPreviewSite] = useState(null);
  const [detailSite, setDetailSite] = useState(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [transitionState, setTransitionState] = useState({ active: false, message: '' });
  const [theme, handleThemeChange] = useTheme();

  // Keyboard listener for Cmd+K search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleBackToPortfolio = (e) => {
    e.preventDefault();
    navigateWithTransition('/', setTransitionState, 'Opening Academic Portfolio...');
  };

  const filteredSites = COURSEWARE_SITES.filter((site) => {
    const matchesCategory = selectedCategory === 'All' || site.category === selectedCategory;
    const matchesQuery =
      query.trim() === '' ||
      site.title.toLowerCase().includes(query.toLowerCase()) ||
      site.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      site.courseCode.toLowerCase().includes(query.toLowerCase()) ||
      site.techStack.some((t) => t.toLowerCase().includes(query.toLowerCase()));
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-[var(--bg-page)] theme-body font-sans text-left">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <PageTransitionCurtain isTransitioning={transitionState.active} message={transitionState.message} />

      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b-2 border-[var(--border-main)] bg-[var(--bg-page)] px-4 py-3 sm:px-8">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={handleBackToPortfolio}
              aria-label="Back to main portfolio"
              className="btn btn-line btn-sm min-h-10 shrink-0"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span className="hidden sm:inline">Back to Portfolio</span>
            </button>

            <span className="chip hidden lg:inline-flex">CSE-420 · Courseware Showcase</span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search courseware portals"
              className="btn btn-line btn-sm min-h-10"
              title="Spotlight Search (Cmd + K)"
            >
              <Search size={15} aria-hidden="true" />
              <span className="hidden md:inline">Search</span>
              <kbd className="hidden font-mono text-[11px] text-[var(--text-muted)] sm:inline">⌘K</kbd>
            </button>

            <ThemeToggle theme={theme} onThemeChange={handleThemeChange} />
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        {/* Blue hero band */}
        <section className="tone-blue px-6 pb-14 pt-14 sm:px-10 lg:pb-20 lg:pt-20">
          <div className="mx-auto max-w-[1240px]">
            <p className="font-mono text-sm uppercase tracking-[0.18em] text-[var(--text-muted)]">
              Academic Courseware &amp; Laboratory Portals
            </p>

            <h1 className="mt-3 font-display text-[clamp(2.75rem,6.5vw,5.5rem)] uppercase leading-[0.9] tracking-[-0.02em] text-white">
              Coursework Mini-Websites
              <br />
              &amp; Interactive Labs
            </h1>

            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white sm:text-xl">
              A curated directory of dedicated mini-websites, interactive laboratory visualizers,
              courseware documentation portals, and open-source codebases developed by{' '}
              <span className="font-bold">{AUTHOR_INFO.name}</span> for undergraduate Computer Science
              &amp; Engineering instruction under the MAKAUT curriculum.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-lg border border-white bg-white px-3 py-1.5 font-mono text-sm font-semibold text-[#0a1744]">
                <span className="h-2 w-2 rounded-sm bg-[#c8172c]" aria-hidden="true" />
                <span>{COURSEWARE_SITES.length} Dedicated Mini-Websites</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-lg border border-white bg-white px-3 py-1.5 font-mono text-sm font-semibold text-[#0a1744]">
                <span className="h-2 w-2 rounded-sm bg-[#1446d8]" aria-hidden="true" />
                <span>100% GitHub Pages Hosted</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-lg border border-white bg-white px-3 py-1.5 font-mono text-sm font-semibold text-[#0a1744]">
                <span className="h-2 w-2 rounded-sm bg-[#c8172c]" aria-hidden="true" />
                <span>Interactive Visualizers &amp; Codebases</span>
              </span>
            </div>
          </div>
        </section>

        {/* Controls & cards */}
        <section className="px-6 pb-12 pt-8 sm:px-10 lg:pt-10">
          <div className="mx-auto max-w-[1240px]">
            <div className="mb-8 flex flex-col gap-4">
              <div className="relative w-full lg:max-w-md">
                <Search
                  size={17}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  aria-label="Search courseware portals"
                  placeholder="Search portals, codes, tech..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="field pl-10 pr-16"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md px-1.5 py-1 font-mono text-xs font-semibold text-[var(--accent-red)] hover:underline"
                  >
                    Clear
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter courseware by subject">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={selectedCategory === cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`btn btn-sm ${selectedCategory === cat ? 'btn-primary' : 'btn-line'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2">
              {filteredSites.map((site) => (
                <article key={site.id} className="flat-card flex flex-col p-6">
                  <div>
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="chip font-semibold uppercase tracking-wide">{site.badge}</span>
                      <span className="chip">{site.courseCode}</span>
                    </div>

                    <h2 className="font-heading text-[1.5rem] font-extrabold leading-tight text-[var(--text-title)]">
                      {site.title}
                    </h2>
                    <p className="mt-1.5 font-mono text-sm leading-snug text-[var(--text-muted)]">
                      {site.subtitle}
                    </p>

                    <p className="deck-body mt-3 text-[1rem]">{site.desc}</p>

                    <div className="mt-4 space-y-2 border-t border-[var(--border-main)] pt-4">
                      <div className="mb-1 flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-red)]">
                        <Sparkles size={14} aria-hidden="true" />
                        <span>Interactive Features &amp; Codebase</span>
                      </div>
                      {site.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2 text-base leading-snug text-[var(--text-body)]">
                          <CheckCircle2 size={15} className="mt-1 shrink-0 text-[var(--accent-red)]" aria-hidden="true" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {site.techStack.map((tech, tIdx) => (
                        <span key={tIdx} className="chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="deck-rule mt-auto space-y-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setPreviewSite(site)}
                      className="btn btn-line w-full"
                    >
                      <Monitor size={15} aria-hidden="true" />
                      <span>Interactive Live Preview (In-Page)</span>
                    </button>

                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={site.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary whitespace-nowrap"
                      >
                        <Globe size={14} aria-hidden="true" />
                        <span>Open Live Site</span>
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>

                      <a
                        href={site.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-line whitespace-nowrap"
                      >
                        <Github size={14} aria-hidden="true" />
                        <span>Repository</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setDetailSite(site)}
                        className="btn btn-line whitespace-nowrap"
                        title="View Full Syllabus Details"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-[var(--border-main)] px-6 py-8">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-4 font-mono text-sm text-[var(--text-muted)] sm:flex-row">
          <span>{AUTHOR_INFO.name} — Academic Courseware Directory</span>
          <button
            type="button"
            onClick={handleBackToPortfolio}
            className="btn btn-line btn-sm min-h-11"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Academic Portfolio</span>
          </button>
        </div>
      </footer>

      {/* Modals */}
      <CoursewareIframeModal site={previewSite} onClose={() => setPreviewSite(null)} />
      <CoursewareModal site={detailSite} onClose={() => setDetailSite(null)} />
      <CommandPalette isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </div>
  );
}
