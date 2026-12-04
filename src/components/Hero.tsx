import React, { useCallback, useEffect, useRef } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { STUDIO_MEDIA } from '../data/studioData';
import { StudioImage } from './StudioImage';
import { useLanguage } from '../i18n/LanguageContext';

export const Hero: React.FC = React.memo(() => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const parallaxEl = parallaxRef.current;
    if (!section || !parallaxEl) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    let active = true;

    const updateTransform = () => {
      rafId = 0;
      if (!active || !parallaxRef.current) return;
      const y = Math.min(window.scrollY, 800) * 0.14;
      parallaxRef.current.style.transform = `translate3d(0, ${y}px, 0) scale(1.06)`;
    };

    const onScroll = () => {
      if (!active || rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateTransform);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        active = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0 }
    );

    observer.observe(section);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[100svh] flex items-end pb-24 lg:pb-28 pt-28 sm:pt-32 overflow-hidden bg-[#292720]"
    >
      {/* Background Architectural Hero Photograph with Zero-Re-Render GPU Parallax */}
      <div
        ref={parallaxRef}
        data-fx-ignore
        className="absolute inset-0 will-change-transform"
        style={{ transform: 'translate3d(0, 0px, 0) scale(1.06)' }}
      >
        <div className="w-full h-full animate-float-hero">
          <StudioImage
            asset={STUDIO_MEDIA.residenceLivingWide}
            alt="Luxury residential living and dining interior visualization designed by Jiya Interior Design Studio"
            priority
            sizes="100vw"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>

      {/* Measured Contrast Scrim for WCAG AA Legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#292720]/90 via-[#292720]/45 to-[#292720]/55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#292720]/75 via-[#292720]/25 to-transparent"
      />

      {/* Editorial Hero Foreground */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="animate-fade-up [animation-delay:120ms] text-[10px] sm:text-xs font-medium tracking-[0.2em] sm:tracking-[0.28em] uppercase text-[#E8DFD0] mb-4 sm:mb-5">
            {t.hero.eyebrow}
          </p>

          <h1 className="animate-fade-up [animation-delay:210ms] font-serif font-normal text-[#FAF9F6] text-[clamp(2.15rem,5.4vw,4.75rem)] leading-[1.08] tracking-[-0.015em] mb-5 sm:mb-6">
            {t.hero.title}
          </h1>

          <p className="animate-fade-up [animation-delay:300ms] text-[#E8DFD0]/95 text-sm sm:text-lg leading-[1.7] max-w-2xl font-light mb-8 sm:mb-10">
            {t.hero.subtitle}
          </p>

          <div className="animate-fade-up [animation-delay:390ms] flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => scrollToSection('portfolio')}
              className="w-full sm:w-auto min-h-[48px] px-6 sm:px-7 py-3.5 bg-[#FAF9F6] text-[#292720] hover:bg-[#C6A875] hover:text-[#292720] active:bg-[#96836D] active:text-[#FAF9F6] text-[11px] sm:text-xs font-medium tracking-[0.16em] sm:tracking-[0.2em] uppercase inline-flex items-center justify-center gap-3 transition-colors duration-200 cursor-pointer group"
            >
              <span>{t.hero.exploreCta}</span>
              <ArrowRight className="w-4 h-4 text-[#96836D] group-hover:text-[#292720] group-active:text-[#FAF9F6] shrink-0 transition-colors" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto min-h-[48px] px-6 sm:px-7 py-3.5 border border-[#FAF9F6]/50 text-[#FAF9F6] hover:bg-[#C6A875] hover:border-[#C6A875] hover:text-[#292720] active:bg-[#96836D] active:border-[#96836D] active:text-[#FAF9F6] text-[11px] sm:text-xs font-medium tracking-[0.16em] sm:tracking-[0.2em] uppercase inline-flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer text-center"
            >
              <span>{t.hero.discussCta}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Minimal Scroll Indicator */}
      <button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label={t.hero.scrollAria}
        className="hidden sm:flex flex-col items-center gap-2 absolute bottom-7 right-8 lg:right-12 z-10 text-[#E8DFD0]/80 hover:text-[#FAF9F6] transition-colors cursor-pointer"
      >
        <span className="text-[10px] tracking-[0.28em] uppercase">{t.hero.scrollLabel}</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </button>
    </section>
  );
});

Hero.displayName = 'Hero';
