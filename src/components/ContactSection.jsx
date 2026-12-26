import React, { useEffect, useRef } from 'react';
import { AUTHOR_INFO } from '../data/portfolioData';
import { Mail, MessageSquare, Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon, XIcon, InstagramIcon } from './BrandIcons';
import SlideHeading from './SlideHeading';

export default function ContactSection() {
  const formRef = useRef(null);

  useEffect(() => {
    // Load the Tally embed script only when the contact form approaches the viewport.
    const target = formRef.current;
    if (!target) return;

    let cancelled = false;
    const scriptUrl = 'https://tally.so/widgets/embed.js';

    const loadTally = () => {
      if (cancelled) return;
      const existingScript = document.querySelector(`script[src="${scriptUrl}"]`);
      if (!existingScript) {
        const script = document.createElement('script');
        script.src = scriptUrl;
        script.async = true;
        document.body.appendChild(script);
      } else if (window.Tally) {
        window.Tally.loadEmbeds();
      }
    };

    if (!('IntersectionObserver' in window)) {
      loadTally();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          loadTally();
        }
      },
      { rootMargin: '300px 0px' }
    );

    observer.observe(target);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  const handleDownloadVCard = () => {
    const vcardData = `BEGIN:VCARD
VERSION:3.0
FN:${AUTHOR_INFO.name}
N:Kundu;Aurghyadip;;;
TITLE:${AUTHOR_INFO.role}
ORG:${AUTHOR_INFO.institution}
EMAIL;TYPE=INTERNET,WORK:${AUTHOR_INFO.email}
TEL;TYPE=CELL:${AUTHOR_INFO.phone}
URL:${AUTHOR_INFO.github}
NOTE:Assistant Professor (${AUTHOR_INFO.department}) and Open Source Developer.
END:VCARD`;

    const blob = new Blob([vcardData], { type: 'text/vcard;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${AUTHOR_INFO.name.replace(/\s+/g, '_')}_Academic_Contact.vcf`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const channels = [
    { label: 'Email', value: 'adkundu', href: `mailto:${AUTHOR_INFO.email}`, Icon: Mail, external: false },
    { label: 'LinkedIn', value: 'aurghyadip', href: AUTHOR_INFO.linkedin, Icon: LinkedinIcon, external: true },
    { label: 'GitHub', value: 'aurghya-0', href: AUTHOR_INFO.github, Icon: GithubIcon, external: true },
    { label: 'Twitter', value: 'aurghyadip', href: AUTHOR_INFO.twitter, Icon: XIcon, external: true },
    { label: 'Instagram', value: 'aurghyadip', href: AUTHOR_INFO.instagram, Icon: InstagramIcon, external: true },
  ];

  return (
    <section className="slide-inner">
      <SlideHeading index="09">
        Office Hours &amp;
        <br />
        Academic Inquiries
      </SlideHeading>

      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <p className="deck-body max-w-2xl">
          Open to collaborative research projects, guest lectures, curriculum advisory, and academic
          roles. Students and researchers can get in touch via email, LinkedIn, or the form below.
        </p>
        <button
          type="button"
          onClick={handleDownloadVCard}
          className="btn btn-primary"
          title="Download contact details as .vcf file"
        >
          <Download size={15} aria-hidden="true" />
          <span>Save Contact (.vcf)</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
        {channels.map(({ label, value, href, Icon, external }) => (
          <a
            key={label}
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="flat-card flex items-center gap-2.5 p-3.5"
          >
            <Icon size={17} className="shrink-0 text-[var(--accent-red)]" aria-hidden="true" />
            <span className="min-w-0">
              <span className="block font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                {label}
              </span>
              <span className="block truncate font-heading text-base font-bold text-[var(--text-title)]">
                {value}
              </span>
            </span>
          </a>
        ))}
      </div>

      <div ref={formRef} className="mt-6 rounded-xl bg-white p-4 text-[#0a1744] sm:p-6">
        <h3 className="mb-4 flex items-center gap-2 font-heading text-xl font-extrabold text-[#0a1744]">
          <MessageSquare size={18} className="text-[#c8172c]" aria-hidden="true" />
          <span>Send a Message</span>
        </h3>

        <iframe
          data-tally-src="https://tally.so/embed/vGv75d?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
          src="https://tally.so/embed/vGv75d?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
          loading="lazy"
          width="100%"
          height="320"
          className="w-full rounded-lg border-0"
          title="Academic Contact Form"
        ></iframe>
      </div>

      <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t-2 border-[var(--border-main)] pt-4 font-mono text-xs text-[var(--text-muted)]">
        <span>© 2026 {AUTHOR_INFO.name}. Built with React, Vite &amp; Tailwind CSS.</span>
        <span>Designed for academic presentation &amp; GitHub Pages.</span>
      </footer>
    </section>
  );
}
