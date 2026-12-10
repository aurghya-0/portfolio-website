import React from 'react';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function MobileHeader({ isOpen, toggleMenu, theme, onThemeChange }) {
  return (
    <header className="mobile-bar lg:hidden sticky top-0 z-50 px-4 py-3 flex justify-between items-center gap-3">
      <div className="min-w-0">
        <span className="block font-heading font-bold theme-title text-base leading-none">Aurghyadip Kundu</span>
        <span className="block font-mono text-[9px] theme-muted uppercase tracking-widest mt-1">Academic portfolio</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-28"><ThemeToggle theme={theme} onThemeChange={onThemeChange} /></div>
        <button
          onClick={toggleMenu}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          className="dossier-action px-3"
        >
          {isOpen ? <X size={15} /> : <Menu size={15} />}
          <span className="sr-only">{isOpen ? 'Close' : 'Index'}</span>
        </button>
      </div>
    </header>
  );
}
