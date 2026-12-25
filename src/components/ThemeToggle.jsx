import React from 'react';
import { Sun, Moon, Laptop, BookOpen } from 'lucide-react';

export default function ThemeToggle({ theme, onThemeChange, stacked = false }) {
  const options = [
    { id: 'dark', label: 'Dark', icon: Moon },
    { id: 'light', label: 'Light', icon: Sun },
    { id: 'sepia', label: 'Sepia', icon: BookOpen },
    { id: 'system', label: 'System', icon: Laptop },
  ];

  return (
    <div
      role="group"
      aria-label="Color theme"
      className={`${stacked ? 'grid grid-cols-2 gap-1' : 'flex'} w-full items-center justify-between p-1 rounded-xl bg-[var(--bg-input)] border border-[var(--border-main)] shadow-sm`}
    >
      {options.map((option) => {
        const Icon = option.icon;
        const isActive = theme === option.id;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onThemeChange(option.id)}
            aria-pressed={isActive}
            title={`Switch to ${option.label} theme`}
            aria-label={`Switch to ${option.label} theme`}
            className={`
              flex-1 min-w-8 min-h-8 px-1.5 py-1.5 rounded-lg text-xs font-mono flex items-center justify-center gap-1 transition-all duration-200 cursor-pointer
              ${isActive 
                ? 'bg-[var(--accent-solid)] text-[var(--accent-solid-ink)] font-semibold shadow-sm' 
                : 'text-[var(--text-muted)] hover:text-[var(--accent-crimson)] hover:bg-[var(--bg-tag)]'}
            `}
          >
            <Icon size={12} className="shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline text-[11px] leading-none whitespace-nowrap">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
