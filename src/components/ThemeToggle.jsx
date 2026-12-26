import React from 'react';
import { Sun, Moon, Laptop } from 'lucide-react';

const OPTIONS = [
  { id: 'light', label: 'Light', Icon: Sun },
  { id: 'dark', label: 'Dark', Icon: Moon },
  { id: 'system', label: 'System', Icon: Laptop },
];

export default function ThemeToggle({ theme, onThemeChange, className = '' }) {
  return (
    <div
      role="group"
      aria-label="Color theme"
      className={`inline-flex items-center gap-0.5 p-0.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-main)] ${className}`}
    >
      {OPTIONS.map(({ id, label, Icon }) => {
        const isActive = theme === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onThemeChange(id)}
            aria-pressed={isActive}
            title={`Switch to ${label} theme`}
            aria-label={`Switch to ${label} theme`}
            className={`min-w-9 min-h-9 px-2 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
              isActive
                ? 'bg-[var(--accent-solid)] text-[var(--accent-solid-ink)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-title)] hover:bg-[var(--bg-input)]'
            }`}
          >
            <Icon size={15} aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
