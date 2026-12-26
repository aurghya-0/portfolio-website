import React from 'react';
import { AUTHOR_INFO, QUICK_STATS } from '../data/portfolioData';
import { Scroll, Mail, ExternalLink, Search, BookOpen, Tv } from 'lucide-react';
import { GithubIcon, LinkedinIcon, XIcon, InstagramIcon } from './BrandIcons';
import { scrollBehavior } from '../utils/motion';

export default function HeroSection({ onOpenSearch, onOpenPresentation, onOpenCv }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: scrollBehavior() });
  };

  const socials = [
    { label: 'GitHub', href: AUTHOR_INFO.github, Icon: GithubIcon },
    { label: 'LinkedIn', href: AUTHOR_INFO.linkedin, Icon: LinkedinIcon },
    { label: 'Twitter', href: AUTHOR_INFO.twitter, Icon: XIcon },
    { label: 'Instagram', href: AUTHOR_INFO.instagram, Icon: InstagramIcon },
  ];

  return (
    <section className="slide-inner">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_360px] lg:gap-14">
        <div>
          <h1 className="deck-hero">{AUTHOR_INFO.name}</h1>

          <p className="mt-3 font-mono text-sm uppercase tracking-[0.14em] text-[var(--text-muted)] sm:text-base">
            {AUTHOR_INFO.role} · {AUTHOR_INFO.institution}
          </p>

          <p className="mt-3 font-heading text-[clamp(1.25rem,2.4vw,2rem)] font-bold leading-tight text-[var(--accent-red)]">
            {AUTHOR_INFO.tagline}
          </p>

          <p className="deck-body mt-5 max-w-2xl">{AUTHOR_INFO.bio}</p>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollTo('publications')}
              className="btn btn-primary min-h-12 text-sm"
            >
              <Scroll size={16} aria-hidden="true" />
              <span>Research Publications</span>
            </button>

            {onOpenCv && (
              <button type="button" onClick={onOpenCv} className="btn btn-line min-h-12 text-sm">
                <BookOpen size={16} aria-hidden="true" />
                <span>Curriculum Vitae</span>
              </button>
            )}

            {onOpenPresentation && (
              <button type="button" onClick={onOpenPresentation} className="btn btn-line min-h-12 text-sm">
                <Tv size={16} aria-hidden="true" />
                <span>Presentation Mode</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="btn btn-line min-h-12 text-sm"
            >
              <Mail size={16} aria-hidden="true" />
              <span>Office Hours</span>
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-line btn-sm"
              >
                <Icon size={13} aria-hidden="true" />
                <span>{label}</span>
                <ExternalLink size={11} aria-hidden="true" />
              </a>
            ))}

            {onOpenSearch && (
              <button type="button" onClick={onOpenSearch} className="btn btn-line btn-sm" title="Search portfolio (Cmd + K)">
                <Search size={13} aria-hidden="true" />
                <span>Search</span>
                <kbd className="font-mono text-[11px] text-[var(--text-muted)]">⌘K</kbd>
              </button>
            )}
          </div>
        </div>

        <figure className="mx-auto w-full max-w-[280px] justify-self-center rounded-2xl border-[6px] border-white bg-white sm:max-w-[300px] lg:max-w-[360px] lg:justify-self-end">
          <img
            src={AUTHOR_INFO.avatarUrl}
            alt={`Portrait of ${AUTHOR_INFO.name}`}
            className="aspect-[4/5] w-full rounded-md object-cover"
            onError={(e) => { e.currentTarget.src = '/profile.jpg'; }}
          />
          <figcaption className="mt-1 rounded-md bg-[#c8172c] px-2 py-2 text-center font-mono text-xs uppercase tracking-wider text-white">
            {AUTHOR_INFO.department}
          </figcaption>
        </figure>
      </div>

      <div className="deck-rule mt-10 grid grid-cols-2 gap-x-6 gap-y-6 pt-6 lg:mt-12 lg:grid-cols-4">
        {QUICK_STATS.map((stat) => (
          <div key={stat.label}>
            <div className="font-display text-[clamp(2.75rem,5vw,4.25rem)] leading-none text-[var(--text-title)]">
              {stat.value}
            </div>
            <div className="mt-2 max-w-[24ch] font-mono text-xs leading-snug text-[var(--text-muted)]">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
