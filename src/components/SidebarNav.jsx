import React from 'react';
import { AUTHOR_INFO, SYLLABUS_NAV } from '../data/portfolioData';
import { BookOpen, MapPin, Tv } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function SidebarNav({ activeSection, isOpen, closeMenu, theme, onThemeChange, onOpenPresentation }) {
  const handleNavClick = (id) => {
    closeMenu();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {isOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/60 z-40" onClick={closeMenu} aria-hidden="true" />
      )}

      <aside
        className={`index-rail fixed lg:sticky top-0 left-0 z-50 h-screen w-[280px] lg:w-full p-5 lg:p-6 flex flex-col transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        aria-label="Portfolio navigation"
      >
        <div className="pb-5 border-b border-[var(--border-main)]">
          <div className="flex items-center gap-2 text-[var(--accent-gold)] font-mono text-[10px] uppercase tracking-[.15em]">
            <BookOpen size={13} />
            {AUTHOR_INFO.institution}
          </div>
          <h2 className="mt-3 text-2xl font-bold theme-title leading-none">{AUTHOR_INFO.name}</h2>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-wide theme-muted">Index of academic work</p>
        </div>

        <nav className="mt-4" aria-label="Sections">
          {SYLLABUS_NAV.map((item, index) => {
            const isActive = activeSection === item.id;
            return (
              <a
                href={`#${item.id}`}
                key={item.id}
                onClick={(event) => {
                  event.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`index-link ${isActive ? 'active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="mt-auto pt-5 space-y-4 border-t border-[var(--border-main)]">
          {onOpenPresentation && (
            <button onClick={onOpenPresentation} className="dossier-action w-full">
              <Tv size={14} /> Presentation mode
            </button>
          )}
          <ThemeToggle theme={theme} onThemeChange={onThemeChange} />
          <div className="flex items-center gap-2 font-mono text-[10px] theme-muted">
            <MapPin size={12} className="text-[var(--accent-crimson)]" />
            {AUTHOR_INFO.location}
          </div>
        </div>
      </aside>
    </>
  );
}
