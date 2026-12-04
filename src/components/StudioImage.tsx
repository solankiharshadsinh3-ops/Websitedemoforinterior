import React, { useState } from 'react';
import type { MediaAsset } from '../data/studioData';

interface StudioImageProps {
  asset: MediaAsset;
  alt: string;
  className?: string;
  priority?: boolean;
  draggable?: boolean;
  sizes?: string;
}

export const StudioImage: React.FC<StudioImageProps> = React.memo(
  ({
    asset,
    alt,
    className = '',
    priority = false,
    draggable = true,
    sizes,
  }) => {
    const [failed, setFailed] = useState(false);

    if (failed) {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`w-full h-full bg-gradient-to-br from-[#E8DFD0] via-[#D8CCB8] to-[#C6A875]/40 flex items-center justify-center p-6 text-center ${className}`}
        >
          <span className="font-serif text-lg text-[#292720]/70">{alt}</span>
        </div>
      );
    }

    const base = asset.basePath;

    return (
      <picture className="block w-full h-full">
        <source srcSet={`${base}.avif`} type="image/avif" sizes={sizes} />
        <source srcSet={`${base}.webp`} type="image/webp" sizes={sizes} />
        <img
          src={`${base}.jpg`}
          alt={alt}
          width={asset.width}
          height={asset.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          draggable={draggable}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={className}
        />
      </picture>
    );
  }
);

StudioImage.displayName = 'StudioImage';
