import React, { useState } from 'react';
import { EDUCATION, SKILL_GROUPS, INTERESTS } from '../data/portfolioData';
import { GraduationCap, Wrench, Award, Heart } from 'lucide-react';
import SlideHeading from './SlideHeading';

export default function ToolkitSection() {
  const [selectedGroup, setSelectedGroup] = useState('all');

  const categories = [
    { id: 'all', label: 'All Stack' },
    ...SKILL_GROUPS.map((group) => ({ id: group.title, label: group.title })),
  ];

  const filteredGroups = SKILL_GROUPS.filter(
    (group) => selectedGroup === 'all' || group.title === selectedGroup
  );

  return (
    <section className="slide-inner">
      <SlideHeading index="08">
        Academic Degrees
        <br />
        &amp; Technical Stack
      </SlideHeading>

      <div>
        <h3 className="mb-3 flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent-red)]">
          <GraduationCap size={16} aria-hidden="true" />
          <span>Degrees &amp; Academic Credentials</span>
        </h3>

        <div className="grid gap-4 md:grid-cols-2">
          {EDUCATION.map((edu, idx) => (
            <article key={idx} className="flat-card p-5">
              <h4 className="font-heading text-[1.35rem] font-extrabold leading-tight text-[var(--text-title)]">
                {edu.degree}
              </h4>
              <p className="mt-1.5 flex items-center gap-1.5 text-base font-medium text-[var(--accent-blue)]">
                <Award size={15} className="shrink-0" aria-hidden="true" />
                <span>{edu.institution}</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="chip">{edu.period}</span>
                <span className="chip font-semibold">{edu.gpa}</span>
              </div>
              <p className="deck-rule mt-3 pt-3 text-base leading-relaxed text-[var(--text-body)]">
                <span className="font-semibold text-[var(--text-title)]">Relevant Coursework:</span>{' '}
                {edu.courses}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-7">
        <h3 className="mb-3 flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent-red)]">
          <Wrench size={16} aria-hidden="true" />
          <span>Technical &amp; Research Stack</span>
        </h3>

        <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Filter skills by group">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={selectedGroup === cat.id}
              onClick={() => setSelectedGroup(cat.id)}
              className={`btn btn-sm ${selectedGroup === cat.id ? 'btn-primary' : 'btn-line'}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {filteredGroups.map((group, idx) => (
            <article key={idx} className="flat-card p-4">
              <div className="mb-3 flex items-center justify-between gap-2 border-b border-[var(--border-main)] pb-2">
                <h4 className="font-heading text-[1.1rem] font-extrabold text-[var(--text-title)]">
                  {group.title}
                </h4>
                <span className="font-mono text-xs text-[var(--text-muted)]">{group.skills.length} skills</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, skillIdx) => (
                  <span
                    key={skillIdx}
                    className={`rounded-lg border px-2.5 py-1 font-mono text-sm leading-snug ${
                      skill.highlight
                        ? 'border-[var(--accent-solid)] bg-[var(--accent-solid)] font-medium text-[var(--accent-solid-ink)]'
                        : 'border-[var(--border-main)] bg-[var(--bg-tag)] text-[var(--text-title)]'
                    }`}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <h3 className="mb-3 flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent-red)]">
          <Heart size={16} aria-hidden="true" />
          <span>Academic &amp; Personal Interests</span>
        </h3>
        <div className="flex flex-wrap gap-2">
          {INTERESTS.map((interest, idx) => (
            <span key={idx} className="chip">
              {interest}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
