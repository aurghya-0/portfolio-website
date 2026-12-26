import React, { useState } from 'react';
import { AlignLeft, Quote, Copy, Check, Calendar, Bookmark } from 'lucide-react';

export default function PublicationCard({ pub, onCopyBibtex }) {
  const [showAbstract, setShowAbstract] = useState(false);
  const [showBibtex, setShowBibtex] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const finish = (ok) => {
      if (ok) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        if (onCopyBibtex) onCopyBibtex('BibTeX citation copied to clipboard');
      } else {
        if (onCopyBibtex) onCopyBibtex('Could not copy — select the BibTeX text manually');
      }
    };

    if (!navigator.clipboard?.writeText) {
      finish(false);
      return;
    }

    navigator.clipboard
      .writeText(pub.bibtex)
      .then(() => finish(true))
      .catch(() => finish(false));
  };

  return (
    <article className="flat-card flex flex-col p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="chip font-semibold">
          <Calendar size={12} aria-hidden="true" />
          {pub.year}
        </span>
        <span className="chip">
          <Bookmark size={12} aria-hidden="true" />
          {pub.venueTag}
        </span>
      </div>

      <h3 className="font-heading text-[1.35rem] font-extrabold leading-tight text-[var(--text-title)]">
        {pub.title}
      </h3>

      <p className="mt-2 font-mono text-sm leading-snug text-[var(--text-muted)]">{pub.journal}</p>

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
        <button
          type="button"
          aria-expanded={showAbstract}
          aria-controls={`pub-abstract-${pub.id}`}
          onClick={() => setShowAbstract((v) => !v)}
          className={`btn btn-sm ${showAbstract ? 'btn-primary' : 'btn-line'}`}
        >
          <AlignLeft size={14} aria-hidden="true" />
          <span>Abstract</span>
        </button>

        <button
          type="button"
          aria-expanded={showBibtex}
          aria-controls={`pub-bibtex-${pub.id}`}
          onClick={() => setShowBibtex((v) => !v)}
          className={`btn btn-sm ${showBibtex ? 'btn-primary' : 'btn-line'}`}
        >
          <Quote size={14} aria-hidden="true" />
          <span>BibTeX</span>
        </button>

        <button type="button" onClick={handleCopy} className="btn btn-line btn-sm">
          {copied ? <Check size={14} className="text-[var(--accent-red)]" aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          <span>{copied ? 'Copied' : 'Copy Citation'}</span>
        </button>
      </div>

      {showAbstract && (
        <div
          id={`pub-abstract-${pub.id}`}
          className="deck-rule mt-4 pt-4 text-base leading-relaxed text-[var(--text-body)]"
        >
          {pub.abstract}
        </div>
      )}

      {showBibtex && (
        <pre
          id={`pub-bibtex-${pub.id}`}
          className="code-block mt-4 whitespace-pre-wrap p-4"
        >
          <code>{pub.bibtex}</code>
        </pre>
      )}
    </article>
  );
}
