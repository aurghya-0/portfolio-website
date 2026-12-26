import React from 'react';
import { COURSES } from '../data/portfolioData';
import { ExternalLink } from 'lucide-react';
import SlideHeading from './SlideHeading';

export default function TeachingSection({ onSelectCourse }) {
  return (
    <section className="slide-inner">
      <SlideHeading index="03">
        Course Offerings
        <br />
        &amp; Curriculum Design
      </SlideHeading>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {COURSES.map((course, idx) => (
          <article
            key={idx}
            onClick={() => onSelectCourse && onSelectCourse(course)}
            className="flat-card flex cursor-pointer flex-col p-5"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="chip font-semibold text-[var(--accent-red)]">{course.code}</span>
              <button
                type="button"
                aria-label={`View syllabus for ${course.name}`}
                aria-haspopup="dialog"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectCourse && onSelectCourse(course);
                }}
                className="inline-flex items-center gap-1 rounded-md py-1 font-mono text-sm font-medium text-[var(--accent-blue)] hover:underline"
              >
                <span>Syllabus</span>
                <ExternalLink size={13} aria-hidden="true" />
              </button>
            </div>

            <h3 className="font-heading text-[1.4rem] font-extrabold leading-tight text-[var(--text-title)]">
              {course.name}
            </h3>

            <p className="deck-body mt-2 flex-1 text-[1rem]">{course.desc}</p>

            <div className="deck-rule mt-4 flex flex-wrap gap-1.5 pt-3">
              {course.tags.map((tag, tagIdx) => (
                <span key={tagIdx} className="chip">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
