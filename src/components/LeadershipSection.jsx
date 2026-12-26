import React, { useState } from 'react';
import { LEADERSHIP } from '../data/portfolioData';
import { Award, FileCheck, ShieldCheck, Cpu, Users, Code, Building2 } from 'lucide-react';
import { GoogleIcon } from './BrandIcons';
import SlideHeading from './SlideHeading';

export default function LeadershipSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'Accreditation & Quality Assurance', label: 'Accreditation & IQAC/NAAC' },
    { id: 'Research & Lab Facilities', label: 'Research & Labs' },
    { id: 'Student Innovation & Coding Clubs', label: 'Student Clubs' },
  ];

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'award': return <Award size={15} />;
      case 'file-check': return <FileCheck size={15} />;
      case 'shield-check': return <ShieldCheck size={15} />;
      case 'cpu': return <Cpu size={15} />;
      case 'users': return <Users size={15} />;
      case 'code': return <Code size={15} />;
      case 'google': return <GoogleIcon size={14} />;
      default: return <Award size={15} />;
    }
  };

  const filteredItems = LEADERSHIP.filter(
    (item) => selectedCategory === 'all' || item.category === selectedCategory
  );

  return (
    <section className="slide-inner">
      <SlideHeading index="06">
        Academic Committees
        <br />
        &amp; Service Leadership
      </SlideHeading>

      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter service roles by category">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            aria-pressed={selectedCategory === cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`btn btn-sm ${selectedCategory === cat.id ? 'btn-primary' : 'btn-line'}`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {filteredItems.map((item, idx) => (
          <article key={idx} className="flat-card flex flex-col p-5">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-red)]">
                {getIcon(item.icon)}
                <span>{item.type}</span>
              </span>
              <span className="chip ml-auto">{item.category.split('&')[0].trim()}</span>
            </div>

            <h3 className="font-heading text-[1.35rem] font-extrabold leading-tight text-[var(--text-title)]">
              {item.title}
            </h3>

            <div className="mt-1.5 flex items-center gap-1.5 text-base font-medium text-[var(--accent-blue)]">
              <Building2 size={14} className="shrink-0" aria-hidden="true" />
              <span>{item.institution}</span>
            </div>

            <p className="deck-body mt-2 text-[1rem]">{item.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
