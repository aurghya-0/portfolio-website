import React from 'react';
import { ArrowDown, ArrowUp, Menu, Search, Tv } from 'lucide-react';
import { DECK_SLIDES } from '../data/portfolioData';
import ThemeToggle from './ThemeToggle';

export default function TopBar({
  activeSection,
  onNavigate,
  onOpenSearch,
  onOpenPresentation,
  onOpenMenu,
  menuOpen,
  theme,
  onThemeChange,
}) {
  const navSlides = DECK_SLIDES.filter((slide) => slide.id !== 'cover');
  const found = DECK_SLIDES.findIndex((slide) => slide.id === activeSection);
  const currentIndex = found >= 0 ? found : 0;
  const current = DECK_SLIDES[currentIndex];
  const previous = DECK_SLIDES[currentIndex - 1];
  const next = DECK_SLIDES[currentIndex + 1];
  const lastIndex = DECK_SLIDES[DECK_SLIDES.length - 1].index;

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 border-b-2 border-[var(--border-main)] bg-[var(--bg-page)]">
      <div className="mx-auto flex h-full max-w-[1400px] items-center gap-2 px-4 sm:gap-3 sm:px-6">
        <a
          href="#cover"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('cover');
          }}
          className="flex shrink-0 items-center gap-2.5 rounded-lg"
          aria-label="Aurghyadip Kundu — cover"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#c8172c] pt-0.5 font-display text-xl leading-none text-white">
            AK
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block font-heading text-[15px] font-extrabold tracking-tight text-[var(--text-title)]">
              Aurghyadip Kundu
            </span>
            <span className="block font-mono text-[11px] text-[var(--text-muted)]">
              Assistant Professor · VIT Pune
            </span>
          </span>
        </a>

        <nav aria-label="Slides" className="mx-auto hidden items-center gap-0.5 min-[1360px]:flex">
          {navSlides.map((slide) => {
            const isActive = activeSection === slide.id;
            return (
              <a
                key={slide.id}
                href={`#${slide.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(slide.id);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`px-2 py-2 rounded-lg font-mono text-[11px] uppercase tracking-wide whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-[var(--accent-solid)] text-[var(--accent-solid-ink)] font-semibold'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-title)] hover:bg-[var(--bg-surface)]'
                }`}
              >
                {slide.short}
              </a>
            );
          })}
        </nav>

        <div className="ml-auto flex min-[1360px]:ml-0 items-center gap-1.5 sm:gap-2">
          <div className="hidden md:flex items-center gap-1" role="group" aria-label="Slide navigation">
            <span className="chip min-w-[4.4rem] justify-center" aria-hidden="true">
              {current.index} / {lastIndex}
            </span>
            <button
              type="button"
              disabled={!previous}
              onClick={() => previous && onNavigate(previous.id)}
              className="btn btn-line min-w-9 min-h-9 px-0 disabled:opacity-40 disabled:cursor-default"
              aria-label={previous ? `Previous slide: ${previous.label}` : 'Previous slide'}
              title={previous ? `Previous: ${previous.label}` : 'Previous slide'}
            >
              <ArrowUp size={15} aria-hidden="true" />
            </button>
            <button
              type="button"
              disabled={!next}
              onClick={() => next && onNavigate(next.id)}
              className="btn btn-line min-w-9 min-h-9 px-0 disabled:opacity-40 disabled:cursor-default"
              aria-label={next ? `Next slide: ${next.label}` : 'Next slide'}
              title={next ? `Next: ${next.label}` : 'Next slide'}
            >
              <ArrowDown size={15} aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            className="btn btn-line min-h-10 min-w-10 px-2.5 sm:px-3"
            aria-label="Open portfolio search"
            title="Search portfolio (Cmd/Ctrl + K)"
          >
            <Search size={15} aria-hidden="true" />
            <span className="hidden min-[1480px]:inline">Search</span>
            <kbd className="hidden min-[1480px]:inline font-mono text-[11px] text-[var(--text-muted)]">⌘K</kbd>
          </button>

          <button
            type="button"
            onClick={onOpenPresentation}
            className="btn btn-line min-w-10 min-h-10 px-2"
            aria-label="Open presentation mode"
            title="Presentation mode (Cmd/Ctrl + Shift + P)"
          >
            <Tv size={16} aria-hidden="true" />
          </button>

          <ThemeToggle theme={theme} onThemeChange={onThemeChange} />

          <button
            type="button"
            onClick={onOpenMenu}
            aria-expanded={menuOpen}
            aria-controls="slide-index-menu"
            aria-label="Open slide index"
            className="btn btn-primary min-h-10 min-[1360px]:hidden"
          >
            <Menu size={16} aria-hidden="true" />
            <span className="hidden sm:inline">Index</span>
          </button>
        </div>
      </div>
    </header>
  );
}
