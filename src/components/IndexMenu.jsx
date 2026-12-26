import React from 'react';
import { X, Tv } from 'lucide-react';
import { DECK_SLIDES } from '../data/portfolioData';
import useDialogA11y from '../hooks/useDialogA11y';
import ThemeToggle from './ThemeToggle';

export default function IndexMenu({
  isOpen,
  onClose,
  onNavigate,
  onOpenPresentation,
  activeSection,
  theme,
  onThemeChange,
}) {
  const dialogRef = useDialogA11y({
    open: isOpen,
    onClose,
    initialFocusSelector: '[data-autofocus]',
  });

  if (!isOpen) return null;

  return (
    <div
      ref={dialogRef}
      id="slide-index-menu"
      role="dialog"
      aria-modal="true"
      aria-labelledby="slide-index-title"
      tabIndex={-1}
      className="tone-blue fixed inset-0 z-[80] overflow-y-auto"
    >
      <div className="mx-auto flex min-h-full w-full max-w-[1240px] flex-col p-5 sm:p-8 lg:p-10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
              Aurghyadip Kundu · Academic Portfolio
            </p>
            <h2 id="slide-index-title" className="deck-title mt-2 text-[clamp(2.25rem,5vw,4.25rem)]">
              Slide Index
            </h2>
          </div>
          <button
            type="button"
            data-autofocus
            onClick={onClose}
            className="btn btn-primary min-h-11 shrink-0"
            aria-label="Close slide index"
          >
            <X size={18} aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        <nav aria-label="All slides" className="mt-8 flex-1">
          <ol className="grid gap-x-10 sm:grid-cols-2">
            {DECK_SLIDES.map((slide) => {
              const isActive = activeSection === slide.id;
              return (
                <li key={slide.id} className="border-b-2 border-[var(--border-main)]">
                  <a
                    href={`#${slide.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(slide.id);
                    }}
                    aria-current={isActive ? 'location' : undefined}
                    className="group flex items-baseline gap-4 py-3 sm:py-4"
                  >
                    <span className="w-8 shrink-0 font-mono text-base text-[var(--accent-red)]">
                      {slide.index}
                    </span>
                    <span
                      className={`font-display uppercase leading-none text-[clamp(1.75rem,3.4vw,2.75rem)] transition-colors ${
                        isActive ? 'text-[var(--accent-red)]' : 'text-white group-hover:text-[var(--accent-red)]'
                      }`}
                    >
                      {slide.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[var(--border-main)] pt-5">
          <ThemeToggle theme={theme} onThemeChange={onThemeChange} />
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenPresentation();
            }}
            className="btn btn-line"
          >
            <Tv size={15} aria-hidden="true" />
            <span>Presentation Mode</span>
          </button>
        </div>
      </div>
    </div>
  );
}
