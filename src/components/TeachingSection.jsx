import React from 'react';
import { COURSES } from '../data/portfolioData';
import { BookOpenCheck, ExternalLink } from 'lucide-react';

export default function TeachingSection({ onSelectCourse }) {
  return (
    <section id="teaching" className="portfolio-section">
      <div className="section-head">
        <h2>Teaching & curriculum design</h2>
        <p className="section-note">Course offerings built around applied foundations, structured outcomes, and production-grade practice.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {COURSES.map((course, idx) => (
          <div 
            key={idx}
            onClick={() => onSelectCourse && onSelectCourse(course)}
            className="glass-card p-5 rounded-xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-[10px] font-bold text-[var(--accent-gold)] bg-[var(--bg-tag)] border border-[var(--border-main)] px-2 py-0.5 rounded">
                  {course.code}
                </span>
                <span className="font-mono text-[11px] theme-crimson group-hover:underline flex items-center gap-1 font-medium">
                  <span>View Syllabus</span>
                  <ExternalLink size={12} />
                </span>
              </div>

              <h3 className="font-['Newsreader'] text-lg sm:text-xl font-semibold theme-title mb-2.5 group-hover:text-[var(--accent-crimson)] transition-colors flex items-center justify-between">
                <span>{course.name}</span>
              </h3>

              <p className="text-xs theme-body leading-relaxed mb-5">
                {course.desc}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-main)] mt-auto">
              <div className="flex flex-wrap gap-1.5">
                {course.tags.map((tag, tagIdx) => (
                  <span 
                    key={tagIdx}
                    className="font-mono text-[10px] sm:text-[11px] bg-[var(--bg-input)] theme-body px-2 py-0.5 rounded border border-[var(--border-main)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
