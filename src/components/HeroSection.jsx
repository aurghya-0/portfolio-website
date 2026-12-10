import React from 'react';
import { AUTHOR_INFO, QUICK_STATS } from '../data/portfolioData';
import { ArrowDownRight, Mail, Search, Tv } from 'lucide-react';

export default function HeroSection({ onOpenSearch, onOpenPresentation }) {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="hero-sheet" id="orientation">
      <div className="hero-register">
        <span>Academic dossier / 2026</span>
        <span>{AUTHOR_INFO.location} · Open to collaboration</span>
      </div>

      <div className="hero-cover">
        <div>
          <div className="sheet-number">Faculty portfolio</div>
          <h1 className="hero-name mt-6">
            {AUTHOR_INFO.name}
          </h1>
          <p className="hero-role">
            {AUTHOR_INFO.role} · {AUTHOR_INFO.department}, {AUTHOR_INFO.institution}
          </p>
          <p className="hero-bio">{AUTHOR_INFO.bio}</p>

          <div className="hero-actions">
            <button onClick={() => scrollTo('publications')} className="dossier-action primary">
              Review publications <ArrowDownRight size={15} />
            </button>
            <button onClick={() => scrollTo('contact')} className="dossier-action">
              Contact & inquiries <Mail size={15} />
            </button>
            {onOpenPresentation && (
              <button onClick={onOpenPresentation} className="dossier-action" title="Open presentation mode">
                <Tv size={15} /> Presentation
              </button>
            )}
            {onOpenSearch && (
              <button onClick={onOpenSearch} className="dossier-action" title="Search portfolio (Ctrl or Command + K)">
                <Search size={15} /> Search
              </button>
            )}
          </div>
        </div>

        <figure className="portrait-sheet">
          <img
            src={AUTHOR_INFO.avatarUrl}
            alt={`Portrait of ${AUTHOR_INFO.name}`}
            onError={(event) => {
              event.currentTarget.src = "/profile.jpg";
            }}
          />
          <figcaption className="portrait-caption">
            <span>Profile / Faculty</span>
            <span>{AUTHOR_INFO.degree}</span>
          </figcaption>
        </figure>
      </div>

      <div className="hero-stats" aria-label="Portfolio highlights">
        {QUICK_STATS.map((stat) => (
          <div className="hero-stat" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </header>
  );
}
