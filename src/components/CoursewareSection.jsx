import React, { useState } from 'react';
import { COURSEWARE_SITES } from '../data/portfolioData';
import { ExternalLink, Github, Globe, ChevronRight } from 'lucide-react';
import { navigateWithTransition } from './PageTransitionCurtain';
import SlideHeading from './SlideHeading';

export default function CoursewareSection({ onSelectSite, onTransition }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    'Operating Systems',
    'Python & Data Science',
    'Python & Data Mining',
    'C & Systems Programming',
    'Java & OOP',
  ];

  const filteredSites =
    selectedCategory === 'All'
      ? COURSEWARE_SITES
      : COURSEWARE_SITES.filter((site) => site.category === selectedCategory);

  const handleOpenShowcase = (e) => {
    e.preventDefault();
    navigateWithTransition('/courseware/', onTransition, 'Opening Courseware Showcase...');
  };

  return (
    <section className="slide-inner">
      <SlideHeading index="04">
        Coursework
        <br />
        Mini-Websites &amp; Labs
      </SlideHeading>

      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <p className="deck-body max-w-2xl">
          Bespoke academic mini-websites, interactive laboratory visualizers, courseware documentation
          portals, and open-source codebases authored to support undergraduate CSE &amp; IT instruction
          under the MAKAUT curriculum.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip">{COURSEWARE_SITES.length} Dedicated Mini-Websites</span>
          <button type="button" onClick={handleOpenShowcase} className="btn btn-primary">
            <span>Open Standalone Showcase</span>
            <ExternalLink size={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="Filter courseware by subject">
        {categories.map((cat) => (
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

      <ul>
        {filteredSites.map((site) => (
          <li
            key={site.id}
            className="grid gap-x-8 gap-y-3 border-t-2 border-[var(--border-main)] py-4 last:border-b-2 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)_auto] lg:items-start"
          >
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="chip font-semibold uppercase tracking-wide">{site.badge}</span>
                <span className="chip">{site.courseCode}</span>
              </div>
              <h3 className="font-heading text-[1.4rem] font-extrabold leading-tight text-[var(--text-title)]">
                {site.title}
              </h3>
              <p className="mt-1 font-mono text-sm leading-snug text-[var(--text-muted)]">{site.subtitle}</p>
            </div>

            <div>
              <p className="deck-body text-[1rem]">{site.desc}</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {site.techStack.map((tech, tIdx) => (
                  <span key={tIdx} className="chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 lg:flex-col lg:items-stretch lg:pt-1">
              <a
                href={site.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm whitespace-nowrap"
              >
                <Globe size={14} aria-hidden="true" />
                <span>Visit Site</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>

              <a
                href={site.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-line btn-sm whitespace-nowrap"
                title="View GitHub Repository"
              >
                <Github size={14} aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <button type="button" onClick={() => onSelectSite(site)} className="btn btn-line btn-sm">
                <span>Details</span>
                <ChevronRight size={14} aria-hidden="true" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
