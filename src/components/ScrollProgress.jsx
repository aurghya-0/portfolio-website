import React, { useState, useEffect, useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import { scrollBehavior } from '../utils/motion';

export default function ScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const metricsRef = useRef({ totalHeight: 0 });
  const frameRef = useRef(null);

  useEffect(() => {
    const measure = () => {
      metricsRef.current.totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    };

    const update = () => {
      const { totalHeight } = metricsRef.current;
      if (totalHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100)));
      }
      setShowTopBtn(window.scrollY > 350);
    };

    const handleScroll = () => {
      if (frameRef.current !== null) return;
      frameRef.current = requestAnimationFrame(() => {
        frameRef.current = null;
        update();
      });
    };

    const handleResize = () => {
      measure();
      update();
    };

    measure();
    update();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  };

  return (
    <>
      {/* Top Reading Progress Bar */}
      <div 
        className="fixed top-0 left-0 right-0 h-1 z-50 bg-gradient-to-r from-[var(--accent-solid)] via-[var(--accent-solid-end)] to-[var(--accent-gold)] transition-transform duration-150 origin-left"
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
        aria-hidden="true"
      />

      {/* Floating Back to Top Button */}
      {showTopBtn && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Scroll to top of page"
          className="fixed bottom-6 left-6 z-40 p-3 min-w-11 min-h-11 rounded-full bg-[var(--bg-card)] border border-[var(--border-main)] text-[var(--accent-crimson)] shadow-xl backdrop-blur-md hover:border-[var(--accent-crimson)] hover:scale-110 active:scale-95 transition-all duration-200 group cursor-pointer flex items-center justify-center"
        >
          <ArrowUp size={18} className="group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
        </button>
      )}
    </>
  );
}
