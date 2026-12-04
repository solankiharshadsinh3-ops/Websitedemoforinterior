import React, { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';

export const LoadingSequence: React.FC = React.memo(() => {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'visible';
  });

  useEffect(() => {
    if (phase === 'done') return;

    const fadeTimer = window.setTimeout(() => {
      setPhase('fading');
    }, 260);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 560);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#292720] transition-opacity duration-300 ease-out pointer-events-none ${
        phase === 'fading' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-6 px-6 text-center">
        <BrandMark tone="light" size="lg" />
        <div className="w-40 h-px bg-[#FAF9F6]/15 overflow-hidden">
          <div className="h-full w-full bg-[#C6A875] origin-left animate-[scaleX_0.28s_ease-out_forwards]" />
        </div>
      </div>
    </div>
  );
});

LoadingSequence.displayName = 'LoadingSequence';
