import React from 'react';
import { prefersReducedMotion } from '../utils/motion';

export default function PageTransitionCurtain({ isTransitioning, message = 'Loading Page...' }) {
  if (!isTransitioning) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[95] flex flex-col items-center justify-center bg-[#1446d8] p-6 text-center text-white"
    >
      <p className="font-display text-[clamp(2.25rem,6vw,4.5rem)] uppercase leading-none tracking-[-0.02em]">
        {message}
      </p>
      <p className="mt-4 font-mono text-sm uppercase tracking-[0.18em] text-[#ffd9dd]">
        Aurghyadip Kundu · Academic Portfolio
      </p>
    </div>
  );
}

/**
 * Utility function to handle animated page transitions
 * Supports View Transitions API with graceful fallback curtain overlay
 */
export function navigateWithTransition(targetUrl, setTransitionState, customMessage) {
  const reduced = prefersReducedMotion();
  if (setTransitionState) {
    setTransitionState({ active: true, message: customMessage || 'Navigating...' });
  }

  if (document.startViewTransition && !reduced) {
    document.startViewTransition(() => {
      setTimeout(() => {
        window.location.href = targetUrl;
      }, 300);
    });
  } else {
    setTimeout(() => {
      window.location.href = targetUrl;
    }, reduced ? 0 : 350);
  }
}
