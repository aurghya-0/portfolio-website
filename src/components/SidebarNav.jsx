import React, { useEffect, useRef } from 'react';
import { AUTHOR_INFO, SYLLABUS_NAV } from '../data/portfolioData';
import { BookOpen, MapPin, Award, Tv } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { scrollBehavior } from '../utils/motion';

export default function SidebarNav({ activeSection, isOpen, closeMenu, theme, onThemeChange, onOpenPresentation }) {
  const firstLinkRef = useRef(null);
  const wasOpen = useRef(false);
  const restoreFocus = useRef(true);
  const closeMenuRef = useRef(closeMenu);
  closeMenuRef.current = closeMenu;

  const handleNavClick = (id) => {
    restoreFocus.current = false;
    closeMenu();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: scrollBehavior() });
    }
  };

  useEffect(() => {
    if (!isOpen) {
      if (wasOpen.current && restoreFocus.current) {
        const toggle = document.querySelector('[aria-controls="academic-sidebar"]');
        if (toggle instanceof HTMLElement) toggle.focus();
      }
      wasOpen.current = false;
      restoreFocus.current = true;
      return;
    }

    wasOpen.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Wait for the drawer's visibility class to settle before moving focus into it.
    const focusTimer = setTimeout(() => firstLinkRef.current?.focus(), 50);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeMenuRef.current?.();
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      {/* Overlay backdrop for mobile */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity" 
          onClick={closeMenu} 
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside 
        id="academic-sidebar"
        className={`
          fixed lg:sticky top-0 left-0 z-50 h-screen w-70 lg:w-full 
          bg-[var(--bg-sidebar)] backdrop-blur-xl border-r border-[var(--border-main)]
          p-6 lg:p-7 flex flex-col justify-between
          transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0 visible' : '-translate-x-full invisible lg:translate-x-0 lg:visible'}
        `}
        aria-label="Academic Index Navigation"
      >
        <div>
          {/* Header Branding */}
          <div className="mb-6 pb-4 border-b border-[var(--border-main)] flex items-center justify-between gap-2">
            <div>
              <span className="block font-mono text-xs tracking-widest uppercase theme-gold font-semibold mb-1 flex items-center gap-1.5">
                <BookOpen size={13} className="text-[var(--accent-crimson)]" aria-hidden="true" />
                {AUTHOR_INFO.department}
              </span>
              <div className="font-['Cinzel'] text-xl font-bold theme-title tracking-tight">
                {AUTHOR_INFO.name}
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Portfolio sections">
            <ul className="space-y-1">
              {SYLLABUS_NAV.map((item, index) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      ref={index === 0 ? firstLinkRef : undefined}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      aria-current={isActive ? 'location' : undefined}
                      className={`
                        group flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-all duration-200
                        ${isActive 
                          ? 'bg-[var(--bg-tag)] border-[var(--accent-crimson)] text-[var(--accent-crimson)] font-semibold shadow-sm' 
                          : 'border-transparent theme-muted hover:text-[var(--accent-crimson)] hover:bg-[var(--bg-tag)]'}
                      `}
                    >
                      <span className="truncate font-medium">{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Sidebar Footer with Theme Switcher */}
        <div className="pt-4 border-t border-[var(--border-main)] font-mono text-xs theme-muted space-y-3">
          {onOpenPresentation && (
            <button
              type="button"
              onClick={onOpenPresentation}
              className="w-full py-2 px-3 rounded-lg bg-[var(--bg-tag)] border border-[var(--border-main)] hover:border-[var(--accent-crimson)] theme-crimson font-mono text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-sm cursor-pointer group"
              title="Open Keynote Presentation Mode"
            >
              <Tv size={13} className="group-hover:scale-110 transition-transform" aria-hidden="true" />
              <span>Presentation Mode</span>
            </button>
          )}
          
          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] uppercase tracking-wider theme-muted font-semibold">Theme</span>
            <ThemeToggle theme={theme} onThemeChange={onThemeChange} stacked />
          </div>

          <div className="space-y-1 pt-1">
            <div className="flex items-center gap-1.5 theme-body">
              <MapPin size={12} className="text-[var(--accent-gold)]" aria-hidden="true" />
              <span>{AUTHOR_INFO.location}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[var(--accent-crimson)] font-semibold pt-0.5">
              <Award size={12} aria-hidden="true" />
              <span>Faculty Portfolio 2026</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
