import React from 'react';

interface WaveDividerProps {
  /** Wave color — defaults to the footer's deepest navy. */
  fill?: string;
  /** Rotate 180° so the wave rises from the bottom instead of hanging down. */
  flip?: boolean;
  className?: string;
}

/**
 * Section separator using the exact wave shape from the site footer, so every
 * section break on the website matches the footer's transition language.
 */
export const WaveDivider: React.FC<WaveDividerProps> = ({
  fill = '#07182E',
  flip = false,
  className = '',
}) => {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 74"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-10 sm:h-14 md:h-16"
        preserveAspectRatio="none"
      >
        <path d="M0 0H1440V32C1200 74 960 74 720 38C480 2 240 2 0 42V0Z" fill={fill} />
      </svg>
    </div>
  );
};