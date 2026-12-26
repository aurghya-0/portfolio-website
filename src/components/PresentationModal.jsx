import React from 'react';
import { X, Cpu, Package, Award, GraduationCap } from 'lucide-react';
import { AUTHOR_INFO } from '../data/portfolioData';
import useDialogA11y from '../hooks/useDialogA11y';
import ThemeToggle from './ThemeToggle';

export default function PresentationModal({ isOpen, onClose, theme, onThemeChange }) {
  const dialogRef = useDialogA11y({
    open: isOpen,
    onClose,
    initialFocusSelector: '[data-autofocus]',
  });

  if (!isOpen) return null;

  const pillars = [
    {
      title: 'Academic Profile',
      Icon: GraduationCap,
      text:
        'Assistant Professor with 4+ years of academic instruction across CSE, IT & Engineering, Science and Humanities. Specializes in Python, DSA/DAA, Software Engineering, C Programming, and OBE curriculum design.',
    },
    {
      title: 'Research Vision',
      Icon: Cpu,
      text:
        'Scholarly focus at the intersection of High-Performance Computing, Parallel Algorithm Optimization, Applied AI in Financial Risk, and Edge IoT Telemetry.',
    },
    {
      title: 'Open Source Tooling',
      Icon: Package,
      text:
        'Creator and maintainer of official packages on CTAN (LaTeX) and Typst Universe (modernclassnotes, modern-class-presentation).',
    },
    {
      title: 'Institutional Service',
      Icon: Award,
      text:
        'Active member in IQAC and NAAC Criteria 2 accreditation committees, NVIDIA Jetson AI Lab facilitator, and faculty advisor for student developer communities.',
    },
  ];

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Presentation mode"
      tabIndex={-1}
      className="fixed inset-0 z-[85] flex select-none flex-col overflow-y-auto bg-[var(--bg-page)] p-5 text-[var(--text-body)] sm:p-8 lg:p-12"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-red)]">
          Keynote view · Academic record
        </span>
        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onThemeChange={onThemeChange} />
          <button type="button" data-autofocus onClick={onClose} className="btn btn-primary">
            <X size={16} aria-hidden="true" />
            <span>Exit Presentation</span>
          </button>
        </div>
      </div>

      <div className="mx-auto my-auto w-full max-w-[1160px] space-y-8 py-10">
        <div className="flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="deck-hero">{AUTHOR_INFO.name}</h2>
            <p className="mt-3 font-mono text-base font-medium text-[var(--accent-red)] sm:text-lg">
              {AUTHOR_INFO.role} · {AUTHOR_INFO.institution}
            </p>
          </div>
          <img
            src={AUTHOR_INFO.avatarUrl}
            alt={`Portrait of ${AUTHOR_INFO.name}`}
            className="h-40 w-32 shrink-0 rounded-xl border-4 border-[var(--border-main)] object-cover sm:h-48 sm:w-38"
            onError={(e) => { e.currentTarget.src = '/profile.jpg'; }}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {pillars.map(({ title, Icon, text }) => (
            <article key={title} className="flat-card p-5">
              <h3 className="mb-2 flex items-center gap-2 font-heading text-xl font-extrabold text-[var(--text-title)]">
                <Icon size={18} className="shrink-0 text-[var(--accent-red)]" aria-hidden="true" />
                <span>{title}</span>
              </h3>
              <p className="text-base leading-relaxed text-[var(--text-body)]">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
