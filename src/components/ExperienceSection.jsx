import React from 'react';
import { EXPERIENCE } from '../data/portfolioData';
import { Briefcase, Building } from 'lucide-react';
import SlideHeading from './SlideHeading';

export default function ExperienceSection() {
  return (
    <section className="slide-inner">
      <SlideHeading index="05">
        Academic Appointments
        <br />
        &amp; Industry Experience
      </SlideHeading>

      <ol className="grid gap-x-12 gap-y-7 md:grid-cols-2">
        {EXPERIENCE.map((exp, idx) => (
          <li key={idx} className="border-t-2 border-[var(--border-main)] pt-4">
            <div className="mb-1 flex items-center gap-1.5 font-mono text-sm font-medium text-[var(--accent-red)]">
              <Briefcase size={14} aria-hidden="true" />
              <span>{exp.period}</span>
            </div>

            <h3 className="font-heading text-[1.45rem] font-extrabold leading-tight text-[var(--text-title)]">
              {exp.role}
            </h3>

            <div className="mt-1.5 flex items-center gap-1.5 text-base font-medium text-[var(--accent-blue)]">
              <Building size={15} className="shrink-0" aria-hidden="true" />
              <span>{exp.institution}</span>
            </div>

            <ul className="mt-3 space-y-1.5">
              {exp.bullets.map((bullet, bulletIdx) => (
                <li key={bulletIdx} className="flex items-start gap-2.5 text-base leading-relaxed text-[var(--text-body)]">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-sm bg-[var(--accent-red)]" aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
