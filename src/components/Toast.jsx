import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-[var(--accent-solid)] to-[var(--accent-solid-end)] text-[var(--accent-solid-ink)] font-mono text-xs font-bold px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2 border border-[var(--border-main)]"
    >
      <CheckCircle2 size={16} className="text-[var(--accent-solid-ink)]" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
