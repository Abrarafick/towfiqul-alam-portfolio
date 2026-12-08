import React from 'react';

export const CompassStarMark: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M16 2L18.6 13.4L30 16L18.6 18.6L16 30L13.4 18.6L2 16L13.4 13.4L16 2Z"
      stroke="currentColor"
      strokeWidth="1.35"
    />
    <circle cx="16" cy="16" r="2.2" fill="currentColor" />
  </svg>
);

/**
 * Soft rounded inset frame hairline that gently illuminates with low-opacity theme tint on hover.
 */
export const CornerTicks: React.FC<{ tone?: 'gold' | 'navy' }> = ({ tone = 'gold' }) => {
  const ringClass =
    tone === 'gold'
      ? 'border-gold/[0.09] group-hover:border-gold/[0.28]'
      : 'border-midnight/[0.06] group-hover:border-gold/[0.35]';
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-1.5 rounded-[11px] border transition-colors duration-500 ${ringClass}`}
    />
  );
};
