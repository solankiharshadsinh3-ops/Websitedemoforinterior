import React from 'react';
import {
  SIGNATURE_DETAILS,
  STUDIO_MEDIA,
  WHY_JIYA_POINTS,
} from '../data/studioData';
import { Reveal } from './Reveal';
import { StudioImage } from './StudioImage';
import { useLanguage } from '../i18n/LanguageContext';

const ArchitecturalMotif: React.FC<{ index: number }> = ({ index }) => {
  const motifs = [
    <svg key="m0" viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
      <rect x="4" y="4" width="28" height="28" stroke="#96836D" strokeWidth="1.2" />
      <rect x="11" y="11" width="14" height="14" stroke="#C6A875" strokeWidth="1.2" />
    </svg>,
    <svg key="m1" viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
      <path d="M4 18H32M18 4V32" stroke="#96836D" strokeWidth="1.2" />
      <circle cx="18" cy="18" r="7" stroke="#C6A875" strokeWidth="1.2" />
    </svg>,
    <svg key="m2" viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
      <path d="M7 29V7H29" stroke="#96836D" strokeWidth="1.2" />
      <path d="M13 29V13H29" stroke="#C6A875" strokeWidth="1.2" />
      <path d="M19 29V19H29" stroke="#96836D" strokeWidth="1.2" />
    </svg>,
    <svg key="m3" viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
      <path d="M8 30V18C8 12.477 12.477 8 18 8C23.523 8 28 12.477 28 18V30" stroke="#96836D" strokeWidth="1.2" />
      <path d="M5 30H31" stroke="#C6A875" strokeWidth="1.2" />
    </svg>,
    <svg key="m4" viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
      <rect x="6" y="22" width="24" height="8" stroke="#96836D" strokeWidth="1.2" />
      <rect x="11" y="13" width="14" height="9" stroke="#C6A875" strokeWidth="1.2" />
      <line x1="18" y1="6" x2="18" y2="13" stroke="#96836D" strokeWidth="1.2" />
    </svg>,
    <svg key="m5" viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
      <circle cx="18" cy="18" r="12" stroke="#96836D" strokeWidth="1.2" />
      <line x1="6" y1="18" x2="30" y2="18" stroke="#C6A875" strokeWidth="1.2" />
    </svg>,
  ];

  return motifs[index % motifs.length];
};

export const PhilosophyAndWhySection: React.FC = React.memo(() => {
  const { t } = useLanguage();

  return (
    <>
      {/* SECTION 10: DESIGN PHILOSOPHY & SIGNATURE DETAILS */}
      <section className="cv-section bg-[#FAF9F6] text-[#292720] py-16 sm:py-24 lg:py-36 border-b border-[#292720]/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end mb-12 sm:mb-16">
              <div className="lg:col-span-7 min-w-0">
                <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#96836D] mb-4">
                  {t.philosophy.eyebrow}
                </p>
                <h2 className="font-serif text-[clamp(2rem,4vw,3.6rem)] leading-[1.1] text-[#292720]">
                  {t.philosophy.title}
                </h2>
              </div>
              <div className="lg:col-span-5 min-w-0">
                <p className="text-sm sm:text-base text-[#777268] leading-relaxed">
                  {t.philosophy.intro}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Editorial Material Showcase + Cropped Detail Studies */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <Reveal delayMs={60} className="lg:col-span-5 min-w-0 grid grid-cols-2 gap-3 sm:gap-4">
              <div data-fx-surface="image" className="col-span-2 aspect-[16/9] overflow-hidden bg-[#E8DFD0]">
                <div className="w-full h-full scale-[1.04]">
                  <div className="w-full h-full animate-float-media [animation-delay:1.8s] [animation-duration:4.8s]">
                    <StudioImage
                      asset={STUDIO_MEDIA.materialMarbleSlabs}
                      alt="Curated natural veined marble slab selections"
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
              <div data-fx-surface="image" className="aspect-square overflow-hidden bg-[#E8DFD0]">
                <StudioImage
                  asset={STUDIO_MEDIA.wallGeometricTexture}
                  alt="Geometric metallic linework textured accent wall behind beige sofa"
                  sizes="(min-width: 1024px) 20vw, 50vw"
                  className="w-full h-full object-cover"
                />
              </div>
              <div data-fx-surface="image" className="aspect-square overflow-hidden bg-[#E8DFD0]">
                <StudioImage
                  asset={STUDIO_MEDIA.traditionalMarbleMandir}
                  alt="Backlit white marble arch Mandir sanctuary with brass oil lamps"
                  sizes="(min-width: 1024px) 20vw, 50vw"
                  className="w-full h-full object-cover"
                />
              </div>
              <div data-fx-surface="image" className="aspect-square overflow-hidden bg-[#E8DFD0]">
                <StudioImage
                  asset={STUDIO_MEDIA.wallMouldingFrames}
                  alt="Architectural wall moulding panels with framed monochrome art"
                  sizes="(min-width: 1024px) 20vw, 50vw"
                  className="w-full h-full object-cover"
                />
              </div>
              <div data-fx-surface="image" className="aspect-square overflow-hidden bg-[#E8DFD0]">
                <StudioImage
                  asset={STUDIO_MEDIA.traditionalWoodMandir}
                  alt="Carved timber Mandir panel with traditional brass lamps"
                  sizes="(min-width: 1024px) 20vw, 50vw"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>

            {/* Six Signature Craft & Material Studies */}
            <div className="lg:col-span-7 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              {SIGNATURE_DETAILS.map((item, idx) => {
                const copy = t.philosophy.details[item.id];
                return (
                  <Reveal key={item.id} delayMs={idx * 35}>
                    <article
                      data-fx-surface="card"
                      className="h-full border border-[#292720]/10 hover:border-[#C6A875]/70 bg-[#F1ECE3]/60 hover:bg-[#F1ECE3] p-5 sm:p-6 flex flex-col justify-between transition-colors duration-200"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-4 mb-5">
                          <span className="text-xs font-medium tracking-[0.22em] text-[#96836D] tabular-nums">
                            {item.number}
                          </span>
                          <div
                            aria-hidden="true"
                            className={`w-16 h-6 bg-gradient-to-r ${item.swatchGradient} border border-[#292720]/10`}
                          />
                        </div>

                        <h3 className="font-serif text-2xl text-[#292720] mb-2">
                          {copy?.title ?? item.title}
                        </h3>
                        <p className="text-[11px] tracking-[0.16em] uppercase text-[#96836D] mb-3">
                          {copy?.materialNote ?? item.materialNote}
                        </p>
                        <p className="text-sm text-[#777268] leading-relaxed">
                          {copy?.description ?? item.description}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: WHY JIYA INTERIOR STUDIO */}
      <section className="cv-section bg-[#292720] text-[#FAF9F6] py-16 sm:py-24 lg:py-36">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16 pb-8 border-b border-[#FAF9F6]/15">
              <div>
                <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#C6A875] mb-4">
                  {t.philosophy.ethosEyebrow}
                </p>
                <h2 className="font-serif text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.12] text-[#FAF9F6]">
                  {t.philosophy.ethosTitle}
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#E8DFD0]/75 max-w-md leading-relaxed">
                {t.philosophy.ethosSubtitle}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#FAF9F6]/12 border border-[#FAF9F6]/12">
            {WHY_JIYA_POINTS.map((point, index) => {
              const copy = t.philosophy.whyPoints[point.number];
              return (
                <div
                  key={point.number}
                  data-fx-surface="card"
                  className="bg-[#292720] p-7 sm:p-9 hover:bg-[#312F27] transition-colors duration-200"
                >
                  <Reveal delayMs={(index % 3) * 65} className="h-full flex flex-col justify-between gap-6">
                    <div className="flex items-start justify-between gap-4">
                      <ArchitecturalMotif index={index} />
                      <span className="text-xs tracking-[0.22em] text-[#C6A875] tabular-nums">
                        {point.number}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif text-2xl text-[#FAF9F6] mb-3">
                        {copy?.title ?? point.title}
                      </h3>
                      <p className="text-sm text-[#E8DFD0]/80 leading-relaxed">
                        {copy?.description ?? point.description}
                      </p>
                    </div>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
});

PhilosophyAndWhySection.displayName = 'PhilosophyAndWhySection';
