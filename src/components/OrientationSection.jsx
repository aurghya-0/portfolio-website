import React from 'react';
import { RESEARCH_PILLARS, KEY_METRICS } from '../data/portfolioData';
import SlideHeading from './SlideHeading';

export default function OrientationSection() {
  return (
    <section className="slide-inner">
      <SlideHeading index="01">
        Academic Profile
        <br />
        &amp; Research Pillars
      </SlideHeading>

      <div className="grid items-start gap-8 lg:grid-cols-[7fr_5fr] lg:gap-12">
        <div>
          <p className="deck-lead">
            My academic mission sits at the intersection of high-performance computing, open-source
            software engineering, and applied artificial intelligence—bridging theoretical computer
            science with maintainable, real-world systems.
          </p>
          <p className="deck-body mt-4 max-w-2xl">
            Through rigorous course instruction, Outcome-Based Education (OBE) curriculum design, and
            student innovation club advisorship, I focus on building production-grade computational
            skills. My research spans parallel algorithm optimization, financial risk modeling, edge IoT
            telemetry, and open-source academic tools.
          </p>
        </div>

        <div>
          <h3 className="deck-label mb-3">Academic Highlights</h3>
          <div className="flat-card p-4 sm:p-5">
            <dl className="divide-y divide-[var(--border-main)]">
              {KEY_METRICS.map((fact) => (
                <div
                  key={fact.key}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2.5 first:pt-0 last:pb-0"
                >
                  <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    {fact.key}
                  </dt>
                  <dd
                    className={`font-heading text-[1.05rem] font-bold leading-snug ${
                      fact.highlight ? 'text-[var(--accent-red)]' : 'text-[var(--text-title)]'
                    }`}
                  >
                    {fact.val}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="deck-rule mt-8 pt-5">
        <h3 className="deck-label mb-4">Research Pillars</h3>
        <ol className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          {RESEARCH_PILLARS.map((pillar, idx) => (
            <li key={pillar.id} className="border-t-2 border-[var(--border-main)] pt-3">
              <span className="block font-display text-[1.75rem] leading-none text-[var(--accent-red)]">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h4 className="mt-2 font-heading text-[1.2rem] font-extrabold leading-tight text-[var(--text-title)]">
                {pillar.title}
              </h4>
              <p className="mt-1.5 text-[1rem] leading-relaxed text-[var(--text-body)]">{pillar.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
