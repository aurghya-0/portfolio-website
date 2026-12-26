import React from 'react';
import { OPEN_SOURCE, PROJECTS } from '../data/portfolioData';
import { ExternalLink, Package, FolderGit2 } from 'lucide-react';
import SlideHeading from './SlideHeading';

export default function OpenSourceSection() {
  return (
    <section className="slide-inner">
      <SlideHeading index="07">
        Open Source
        <br />
        &amp; Personal Projects
      </SlideHeading>

      <div>
        <h3 className="mb-3 flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent-red)]">
          <Package size={16} aria-hidden="true" />
          <span>Open Source Contributions</span>
        </h3>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {OPEN_SOURCE.map((item, idx) => (
            <a
              key={idx}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flat-card flex flex-col gap-1 p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  {item.platform} · {item.year}
                </span>
                <ExternalLink size={14} className="mt-0.5 shrink-0 text-[var(--accent-blue)]" aria-hidden="true" />
              </div>
              <h4 className="font-heading text-[1.2rem] font-extrabold leading-tight text-[var(--text-title)]">
                {item.name}
              </h4>
              <p className="font-mono text-xs text-[var(--accent-blue)]">{item.role}</p>
              <p className="mt-1 text-[0.95rem] leading-relaxed text-[var(--text-body)]">{item.desc}</p>
            </a>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <h3 className="mb-3 flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent-red)]">
          <FolderGit2 size={16} aria-hidden="true" />
          <span>Projects</span>
        </h3>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {PROJECTS.map((project, idx) => {
            const CardWrapper = project.url ? 'a' : 'div';
            const isInternal = project.url?.startsWith('/');
            const linkProps = project.url
              ? isInternal
                ? { href: project.url }
                : { href: project.url, target: '_blank', rel: 'noopener noreferrer' }
              : {};

            return (
              <CardWrapper key={idx} {...linkProps} className="flat-card flex flex-col gap-1 p-4">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    {project.period}
                  </span>
                  {project.url && (
                    <ExternalLink size={14} className="mt-0.5 shrink-0 text-[var(--accent-blue)]" aria-hidden="true" />
                  )}
                </div>
                <h4 className="font-heading text-[1.2rem] font-extrabold leading-tight text-[var(--text-title)]">
                  {project.name}
                </h4>
                <p className="font-mono text-xs text-[var(--accent-blue)]">{project.type}</p>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-[var(--text-body)]">{project.desc}</p>
              </CardWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
