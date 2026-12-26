import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-20 right-4 z-[90] flex items-center gap-2 rounded-xl border-2 border-[var(--border-main)] bg-[var(--accent-solid)] px-4 py-3 font-mono text-sm font-semibold text-[var(--accent-solid-ink)] sm:bottom-6 sm:right-6"
    >
      <CheckCircle2 size={16} aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
