import React, { useState } from 'react';
import { PUBLICATIONS } from '../data/portfolioData';
import PublicationCard from './PublicationCard';
import SlideHeading from './SlideHeading';
import { Search, X, FileText } from 'lucide-react';

export default function PublicationsSection({ onCopyBibtex }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'All Papers' },
    { id: 'ai', label: 'AI & Risk Optimisation' },
    { id: 'healthcare', label: 'IoT & Healthcare' },
    { id: 'se', label: 'Software Engineering' },
  ];

  const filteredPubs = PUBLICATIONS.filter((pub) => {
    const matchesCategory = selectedCategory === 'all' || pub.category === selectedCategory;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      pub.title.toLowerCase().includes(query) ||
      pub.journal.toLowerCase().includes(query) ||
      pub.venueTag.toLowerCase().includes(query) ||
      pub.abstract.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="slide-inner">
      <SlideHeading index="02">
        Research Publications
        <br />
        &amp; Preprints
      </SlideHeading>

      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="relative w-full lg:max-w-md">
          <Search
            size={17}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search publications"
            className="field pl-10 pr-10"
            placeholder="Search papers by title, venue or keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Clear publication search"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[var(--text-muted)] hover:text-[var(--text-title)]"
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2 lg:ml-auto" role="group" aria-label="Filter publications by topic">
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
      </div>

      {filteredPubs.length > 0 ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {filteredPubs.map((pub) => (
            <PublicationCard key={pub.id} pub={pub} onCopyBibtex={onCopyBibtex} />
          ))}
        </div>
      ) : (
        <div className="flat-card flex flex-col items-center gap-2 p-10 text-center">
          <FileText size={28} aria-hidden="true" />
          <p className="deck-body">No publication records found matching "{searchQuery}".</p>
        </div>
      )}
    </section>
  );
}
