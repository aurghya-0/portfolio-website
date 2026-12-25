import React from 'react';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function MobileHeader({ isOpen, toggleMenu, theme, onThemeChange }) {
  return (
    <header className="lg:hidden sticky top-0 z-50 bg-[var(--bg-header)] backdrop-blur-md border-b border-[var(--border-main)] px-3 sm:px-4 py-3 flex justify-between items-center gap-2 shadow-md">
      <div className="flex items-center gap-1 min-w-0">
        <div className="w-2 h-2 rounded-full bg-[var(--accent-crimson)] shadow-[0_0_8px_var(--accent-crimson)] shrink-0" aria-hidden="true"></div>
        <span className="font-['Cinzel'] font-bold theme-title text-sm sm:text-base tracking-wide leading-tight">
          Aurghyadip Kundu
        </span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <ThemeToggle theme={theme} onThemeChange={onThemeChange} />
        
        <button 
          type="button"
          onClick={toggleMenu} 
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="academic-sidebar"
          className="bg-[var(--bg-card)] border border-[var(--border-main)] text-[var(--accent-crimson)] px-3 py-2 min-h-10 rounded-lg flex items-center justify-center gap-1.5 text-xs font-mono transition-all duration-200 active:scale-95 cursor-pointer shadow-sm"
        >
          {isOpen ? <X size={14} aria-hidden="true" /> : <Menu size={14} aria-hidden="true" />}
          <span className="hidden min-[380px]:inline">{isOpen ? 'Close' : 'Syllabus'}</span>
        </button>
      </div>
    </header>
  );
}
