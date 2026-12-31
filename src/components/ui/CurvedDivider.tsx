import React from 'react';

interface CurvedDividerProps {
  fill?: string;
  flip?: boolean;
  className?: string;
}

export const CurvedDivider: React.FC<CurvedDividerProps> = ({
  fill = '#FFFFFF',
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
        viewBox="0 0 1440 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-10 sm:h-16 md:h-20 preserve-3d"
        preserveAspectRatio="none"
      >
        <path
          d="M0 32C260 88 520 88 760 44C1000 0 1240 8 1440 48V84H0V32Z"
          fill={fill}
        />
      </svg>
    </div>
  );
};
