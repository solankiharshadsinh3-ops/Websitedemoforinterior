import React from 'react';
import { StudioImage } from './StudioImage';
import { STUDIO_MEDIA } from '../data/studioData';

interface BrandMarkProps {
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = React.memo(
  ({ tone = 'dark', size = 'md', className = '' }) => {
    const primaryText = tone === 'light' ? 'text-[#FAF9F6]' : 'text-[#292720]';
    const secondaryText = tone === 'light' ? 'text-[#E8DFD0]/85' : 'text-[#777268]';
    const frameBorder =
      tone === 'light'
        ? 'border-[#C6A875]/55 shadow-[0_2px_12px_rgba(0,0,0,0.28)]'
        : 'border-[#C6A875]/65 shadow-[0_2px_10px_rgba(41,39,32,0.12)]';

    const iconSize =
      size === 'sm'
        ? 'w-8 h-8 sm:w-10 sm:h-10'
        : size === 'lg'
          ? 'w-20 h-20 sm:w-24 sm:h-24'
          : 'w-11 h-11 sm:w-12 sm:h-12';

    const titleSize =
      size === 'sm'
        ? 'text-[13px] tracking-[0.14em] sm:text-base sm:tracking-[0.22em]'
        : size === 'lg'
          ? 'text-2xl sm:text-3xl tracking-[0.26em]'
          : 'text-base sm:text-xl tracking-[0.2em] sm:tracking-[0.24em]';

    const subSize =
      size === 'sm'
        ? 'text-[7.5px] tracking-[0.24em] sm:text-[9px] sm:tracking-[0.34em]'
        : size === 'lg'
          ? 'text-[10px] sm:text-[11px] tracking-[0.38em]'
          : 'text-[8.5px] sm:text-[9px] tracking-[0.32em] sm:tracking-[0.36em]';

    const isStacked = size === 'lg';

    return (
      <span
        data-fx-ignore
        className={`inline-flex max-w-full ${
          isStacked
            ? 'flex-col items-center gap-4 text-center'
            : 'items-center gap-2.5 sm:gap-3.5'
        } select-none whitespace-nowrap shrink-0 ${className}`}
      >
        <span
          className={`${iconSize} shrink-0 overflow-hidden rounded-[2px] border bg-[#E8DFD0] ${frameBorder}`}
        >
          <StudioImage
            asset={STUDIO_MEDIA.studioLogoMark}
            alt="Jiya Interior Design Studio Logo"
            priority
            draggable={false}
            sizes={size === 'lg' ? '96px' : size === 'md' ? '48px' : '40px'}
            className="w-full h-full object-cover"
          />
        </span>

        <span className={`flex flex-col leading-none min-w-0 ${isStacked ? 'items-center' : ''}`}>
          <span
            className={`preserve-tracking font-serif font-medium uppercase ${titleSize} ${primaryText}`}
          >
            JIYA INTERIOR
          </span>
          <span
            className={`preserve-tracking mt-1 font-sans font-medium uppercase ${subSize} ${secondaryText}`}
          >
            DESIGN STUDIO
          </span>
        </span>
      </span>
    );
  }
);

BrandMark.displayName = 'BrandMark';
