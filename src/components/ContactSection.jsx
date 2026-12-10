import React, { useEffect } from 'react';
import { AUTHOR_INFO } from '../data/portfolioData';
import { Mail, MessageSquare } from 'lucide-react';

export default function ContactSection() {
  useEffect(() => {
    // Dynamically load Tally embed script for auto-height scaling
    const scriptUrl = "https://tally.so/widgets/embed.js";
    const existingScript = document.querySelector(`script[src="${scriptUrl}"]`);

    if (!existingScript) {
      const script = document.createElement("script");
      script.src = scriptUrl;
      script.async = true;
      document.body.appendChild(script);
    } else if (window.Tally) {
      window.Tally.loadEmbeds();
    }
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

  return (
    <section id="contact" className="portfolio-section border-none">
      <div className="section-head">
        <h2>Start a conversation</h2>
        <div className="flex flex-col items-start gap-3">
          <p className="section-note">For academic collaborations, curriculum advisory, guest lectures, roles, and student inquiries.</p>
          <button onClick={handleDownloadVCard} className="dossier-action" title="Download contact details as .vcf file">
            <Mail size={12} />
            Save contact
          </button>
        </div>
      </div>

      <div className="relative rounded-sm p-6 sm:p-10 bg-[var(--bg-surface)] border border-[var(--border-main)] shadow-lg overflow-hidden">

        <h3 className="text-3xl sm:text-4xl font-bold theme-title mb-3 tracking-tight">
          Office Hours & Academic Inquiries
        </h3>
        <p className="text-xs sm:text-sm theme-body max-w-2xl mb-6 leading-relaxed">
          Open to collaborative research projects, guest lectures, curriculum advisory, and academic roles. Students and researchers can get in touch via email, LinkedIn, or the form below.
        </p>

        {/* Contact Links Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 mb-8">
          <a 
            href={`mailto:${AUTHOR_INFO.email}`} 
            className="glass-card p-3 rounded-xl flex items-center gap-2.5 hover:border-[var(--accent-crimson)] transition-all duration-200 group"
          >
            <Mail className="w-4 h-4 text-[var(--accent-crimson)] shrink-0 group-hover:scale-110 transition-transform" />
            <div className="min-w-0">
              <span className="block font-mono text-[9px] uppercase theme-muted tracking-wider">Email</span>
              <span className="text-xs font-medium theme-title truncate block group-hover:text-[var(--accent-crimson)]">adkundu</span>
            </div>
          </a>

          <a 
            href={AUTHOR_INFO.linkedin} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="glass-card p-3 rounded-xl flex items-center gap-2.5 hover:border-[var(--accent-crimson)] transition-all duration-200 group"
          >
            <i className="fa-brands fa-linkedin text-base text-[var(--accent-gold)] shrink-0 group-hover:scale-110 transition-transform"></i>
            <div className="min-w-0">
              <span className="block font-mono text-[9px] uppercase theme-muted tracking-wider">LinkedIn</span>
              <span className="text-xs font-medium theme-title truncate block group-hover:text-[var(--accent-crimson)]">aurghyadip</span>
            </div>
          </a>

          <a 
            href={AUTHOR_INFO.github} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="glass-card p-3 rounded-xl flex items-center gap-2.5 hover:border-[var(--accent-crimson)] transition-all duration-200 group"
          >
            <i className="fa-brands fa-github text-base text-[var(--accent-gold)] shrink-0 group-hover:scale-110 transition-transform"></i>
            <div className="min-w-0">
              <span className="block font-mono text-[9px] uppercase theme-muted tracking-wider">GitHub</span>
              <span className="text-xs font-medium theme-title truncate block group-hover:text-[var(--accent-crimson)]">aurghya-0</span>
            </div>
          </a>

          <a 
            href={AUTHOR_INFO.twitter} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="glass-card p-3 rounded-xl flex items-center gap-2.5 hover:border-[var(--accent-crimson)] transition-all duration-200 group"
          >
            <i className="fa-brands fa-x-twitter text-base text-[var(--accent-gold)] shrink-0 group-hover:scale-110 transition-transform"></i>
            <div className="min-w-0">
              <span className="block font-mono text-[9px] uppercase theme-muted tracking-wider">Twitter</span>
              <span className="text-xs font-medium theme-title truncate block group-hover:text-[var(--accent-crimson)]">aurghyadip</span>
            </div>
          </a>

          <a 
            href={AUTHOR_INFO.instagram} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="glass-card p-3 rounded-xl flex items-center gap-2.5 hover:border-[var(--accent-crimson)] transition-all duration-200 group"
          >
            <i className="fa-brands fa-instagram text-base text-[var(--accent-crimson)] shrink-0 group-hover:scale-110 transition-transform"></i>
            <div className="min-w-0">
              <span className="block font-mono text-[9px] uppercase theme-muted tracking-wider">Instagram</span>
              <span className="text-xs font-medium theme-title truncate block group-hover:text-[var(--accent-crimson)]">aurghyadip</span>
            </div>
          </a>
        </div>

        {/* Tally Embedded Form Container */}
        <div className="bg-[var(--bg-card)] p-4 sm:p-6 rounded-xl border border-[var(--border-main)] mb-6 overflow-hidden shadow-sm">
          <h3 className="font-['Cinzel'] text-base font-semibold theme-title mb-4 flex items-center gap-2">
            <MessageSquare size={15} className="text-[var(--accent-crimson)]" />
            <span>Send a Message</span>
          </h3>

          <iframe
            data-tally-src="https://tally.so/embed/vGv75d?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
            src="https://tally.so/embed/vGv75d?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
            loading="lazy"
            width="100%"
            height="320"
            className="w-full border-0 rounded-xl"
            title="Academic Contact Form"
          ></iframe>
        </div>

        {/* Footer Copy */}
        <div className="pt-5 border-t border-[var(--border-main)] font-mono text-[10px] sm:text-[11px] theme-muted text-center">
          © 2026 {AUTHOR_INFO.name}. Built with React, Vite & Tailwind CSS. Designed for academic presentation & GitHub Pages.
        </div>
      </div>
    </section>
  );
}
