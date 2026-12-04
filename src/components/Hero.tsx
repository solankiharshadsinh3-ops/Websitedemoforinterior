import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { STUDIO_IMAGES } from '../data/studioData';

export const Hero: React.FC = () => {
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = Math.min(window.scrollY, 800);
          setScrollOffset(y * 0.14);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-end pb-16 sm:pb-24 pt-28 overflow-hidden bg-[#292720]"
    >
      {/* Background Architectural Hero Photograph with Parallax */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translate3d(0, ${scrollOffset}px, 0) scale(1.06)` }}
      >
        <img
          src={STUDIO_IMAGES.heroLiving}
          alt="Contemporary Indian luxury residential living room designed in warm beige, natural teak wood, and curved ivory seating"
          loading="eager"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Measured Contrast Scrim for WCAG AA Legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#292720]/85 via-[#292720]/40 to-[#292720]/50"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#292720]/65 via-[#292720]/20 to-transparent"
      />

      {/* Editorial Hero Foreground */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-[11px] sm:text-xs font-medium tracking-[0.28em] uppercase text-[#E8DFD0] mb-5">
            LUXURY INTERIOR DESIGN STUDIO &nbsp;·&nbsp; GANDHINAGAR, GUJARAT
          </p>

          <h1 className="font-serif font-normal text-[#FAF9F6] text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[1.06] tracking-[-0.015em] mb-6">
            Where Beauty Meets the Art of Living.
          </h1>

          <p className="text-[#E8DFD0]/95 text-base sm:text-lg leading-[1.7] max-w-2xl font-light mb-10">
            Creating timeless interiors that reflect your personality, elevate your lifestyle and
            transform everyday spaces into extraordinary experiences.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection('portfolio')}
              className="min-h-[48px] px-7 py-3.5 bg-[#FAF9F6] text-[#292720] hover:bg-[#E8DFD0] text-xs font-medium tracking-[0.2em] uppercase inline-flex items-center gap-3 transition-colors duration-200 cursor-pointer whitespace-nowrap"
            >
              <span>EXPLORE OUR WORK</span>
              <ArrowRight className="w-4 h-4 text-[#96836D]" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="min-h-[48px] px-7 py-3.5 border border-[#FAF9F6]/50 text-[#FAF9F6] hover:bg-[#FAF9F6]/10 hover:border-[#C6A875] text-xs font-medium tracking-[0.2em] uppercase inline-flex items-center gap-2 transition-colors duration-200 cursor-pointer whitespace-nowrap"
            >
              <span>LET&apos;S DISCUSS YOUR PROJECT</span>
            </button>
          </div>
        </div>
      </div>

      {/* Minimal Scroll Indicator */}
      <button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll to About Studio section"
        className="hidden sm:flex flex-col items-center gap-2 absolute bottom-7 right-8 lg:right-12 z-10 text-[#E8DFD0]/80 hover:text-[#FAF9F6] transition-colors cursor-pointer"
      >
        <span className="text-[10px] tracking-[0.28em] uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </button>
    </section>
  );
};
