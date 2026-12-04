import React, { useCallback } from 'react';
import { ArrowRight, ArrowUpRight, Instagram } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { STUDIO_MEDIA } from '../data/studioData';
import { Reveal } from './Reveal';
import { StudioImage } from './StudioImage';
import { useLanguage } from '../i18n/LanguageContext';

export const AboutSection: React.FC = React.memo(() => {
  const { t } = useLanguage();

  const scrollToServices = useCallback(() => {
    const el = document.getElementById('services');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <section
      id="about"
      className="cv-section bg-[#FAF9F6] text-[#292720] py-16 sm:py-24 lg:py-36 border-b border-[#292720]/10"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center">
          {/* Left Editorial Composition */}
          <div className="lg:col-span-6 relative min-w-0">
            <Reveal>
              <div className="relative bg-[#E8DFD0]">
                <div data-fx-surface="image" className="aspect-[4/3] lg:aspect-[3/4] overflow-hidden">
                  <div className="w-full h-full scale-[1.04]">
                    <div className="w-full h-full animate-float-media [animation-delay:1.1s] [animation-duration:4.6s]">
                      <StudioImage
                        asset={STUDIO_MEDIA.bedroomMedallionSuite}
                        alt="Primary luxury suite with fluted vertical paneling, glowing cove lines, and circular marble brass medallion"
                        sizes="(min-width: 1024px) 45vw, 100vw"
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Authentic Studio Brand Wall Inset */}
              <div
                data-fx-surface="card"
                className="w-full sm:w-64 md:w-72 bg-[#FAF9F6] p-2.5 border border-[#292720]/12 mt-4 sm:-mt-20 lg:-mt-24 sm:ml-auto sm:mr-6 relative z-10 shadow-md animate-float-card [animation-delay:0.4s]"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#292720]">
                  <StudioImage
                    asset={STUDIO_MEDIA.studioBrandWall}
                    alt="Jiya Interior Design Studio signature metallic brand wall in Gandhinagar"
                    sizes="(min-width: 640px) 288px, 100vw"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <p className="pt-2.5 text-[11px] tracking-[0.16em] uppercase text-[#777268]">
                  {t.about.insetCaption}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Brand Storytelling */}
          <div className="lg:col-span-6 lg:pl-6 min-w-0">
            <Reveal delayMs={80}>
              <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#96836D] mb-4">
                {t.about.eyebrow}
              </p>

              <h2 className="font-serif text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.12] text-[#292720] mb-6 sm:mb-8">
                {t.about.title}
              </h2>

              <div className="w-16 h-px bg-[#C6A875] mb-6 sm:mb-8" />

              <p className="text-base sm:text-lg leading-[1.8] text-[#292720]/90 mb-5 sm:mb-6 font-normal">
                {t.about.p1}
              </p>

              <p className="text-sm sm:text-base leading-[1.8] text-[#777268] mb-8 sm:mb-10">
                {t.about.p2}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-[#292720]/10 mb-8 sm:mb-10">
                <div className="sm:col-span-2 pb-5 border-b border-[#292720]/10 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-1.5">
                      {t.about.founderLabel}
                    </p>
                    <p className="font-serif text-2xl sm:text-[1.65rem] text-[#292720]">
                      {t.about.founderName}
                    </p>
                  </div>
                  <a
                    href={BUSINESS_CONFIG.founderInstagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.about.founderName} — ${t.about.founderInstagramLabel} (${BUSINESS_CONFIG.founderInstagramHandle})`}
                    className="group inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 border border-[#292720]/20 hover:bg-[#292720] hover:border-[#292720] text-xs text-[#292720] hover:text-[#FAF9F6] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Instagram className="w-3.5 h-3.5 text-[#96836D] group-hover:text-[#C6A875] shrink-0 transition-colors" />
                    <span className="preserve-tracking tracking-[0.04em]">
                      {BUSINESS_CONFIG.founderInstagramHandle}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#96836D] group-hover:text-[#C6A875] shrink-0 transition-colors" />
                  </a>
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-1.5">
                    {t.about.practiceLabel}
                  </p>
                  <p className="font-serif text-xl text-[#292720]">
                    {t.about.practiceValue}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-1.5">
                    {t.about.locationLabel}
                  </p>
                  <p className="font-serif text-xl text-[#292720]">
                    {t.about.locationValue}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={scrollToServices}
                className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 bg-[#292720] text-[#FAF9F6] hover:bg-[#96836D] text-xs font-medium tracking-[0.2em] uppercase inline-flex items-center justify-center gap-3 transition-colors duration-200 cursor-pointer"
              >
                <span>{t.about.cta}</span>
                <ArrowRight className="w-4 h-4 text-[#C6A875] shrink-0" />
              </button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
});

AboutSection.displayName = 'AboutSection';
