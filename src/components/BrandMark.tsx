import React from 'react';

interface BrandMarkProps {
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  tone = 'dark',
  size = 'md',
  className = '',
}) => {
  const primaryText = tone === 'light' ? 'text-[#FAF9F6]' : 'text-[#292720]';
  const secondaryText = tone === 'light' ? 'text-[#E8DFD0]/85' : 'text-[#777268]';
  const strokePrimary = tone === 'light' ? '#FAF9F6' : '#292720';
  const strokeAccent = '#C6A875';

  const iconSize = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const titleSize =
    size === 'sm'
      ? 'text-base tracking-[0.26em]'
      : size === 'lg'
        ? 'text-2xl tracking-[0.3em]'
        : 'text-lg sm:text-xl tracking-[0.28em]';
  const subSize =
    size === 'sm'
      ? 'text-[8px] tracking-[0.34em]'
      : size === 'lg'
        ? 'text-[10px] tracking-[0.38em]'
        : 'text-[9px] tracking-[0.35em]';

  return (
    <span className={`inline-flex items-center gap-3 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSize} shrink-0`}
        aria-hidden="true"
      >
        <rect
          x="5"
          y="5"
          width="38"
          height="38"
          stroke={strokeAccent}
          strokeWidth="1.35"
        />
        <path
          d="M19 14V29C19 32.3137 16.3137 35 13 35"
          stroke={strokePrimary}
          strokeWidth="1.7"
          strokeLinecap="square"
        />
        <path
          d="M27 14V34"
          stroke={strokePrimary}
          strokeWidth="1.7"
          strokeLinecap="square"
        />
        <path
          d="M27 24H35"
          stroke={strokeAccent}
          strokeWidth="1.4"
          strokeLinecap="square"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-medium uppercase ${titleSize} ${primaryText}`}
        >
          JIYA
        </span>
        <span
          className={`mt-1 font-sans font-medium uppercase ${subSize} ${secondaryText}`}
        >
          INTERIOR STUDIO
        </span>
      </span>
    </span>
  );
};
