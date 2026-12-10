import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 bg-[var(--accent-crimson)] text-white font-mono text-xs font-bold px-4 py-3 rounded-sm shadow-xl flex items-center gap-2 border border-white/20">
      <CheckCircle2 size={16} className="text-white" />
      <span>{message}</span>
    </div>
  );
}
