import React from 'react';
import {
  SIGNATURE_DETAILS,
  STUDIO_IMAGES,
  WHY_JIYA_POINTS,
} from '../data/studioData';
import { Reveal } from './Reveal';

const ArchitecturalMotif: React.FC<{ index: number }> = ({ index }) => {
  const motifs = [
    // Concentric Golden Ratio Square
    <svg key="m0" viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
      <rect x="4" y="4" width="28" height="28" stroke="#96836D" strokeWidth="1.2" />
      <rect x="11" y="11" width="14" height="14" stroke="#C6A875" strokeWidth="1.2" />
    </svg>,
    // Spatial Grid Axis
    <svg key="m1" viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
      <path d="M4 18H32M18 4V32" stroke="#96836D" strokeWidth="1.2" />
      <circle cx="18" cy="18" r="7" stroke="#C6A875" strokeWidth="1.2" />
    </svg>,
    // Precision Caliper Corner
    <svg key="m2" viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
      <path d="M7 29V7H29" stroke="#96836D" strokeWidth="1.2" />
      <path d="M13 29V13H29" stroke="#C6A875" strokeWidth="1.2" />
      <path d="M19 29V19H29" stroke="#96836D" strokeWidth="1.2" />
    </svg>,
    // Architectural Arch
    <svg key="m3" viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
      <path d="M8 30V18C8 12.477 12.477 8 18 8C23.523 8 28 12.477 28 18V30" stroke="#96836D" strokeWidth="1.2" />
      <path d="M5 30H31" stroke="#C6A875" strokeWidth="1.2" />
    </svg>,
    // Stepped Plinth
    <svg key="m4" viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
      <rect x="6" y="22" width="24" height="8" stroke="#96836D" strokeWidth="1.2" />
      <rect x="11" y="13" width="14" height="9" stroke="#C6A875" strokeWidth="1.2" />
      <line x1="18" y1="6" x2="18" y2="13" stroke="#96836D" strokeWidth="1.2" />
    </svg>,
    // Balanced Horizon
    <svg key="m5" viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
      <circle cx="18" cy="18" r="12" stroke="#96836D" strokeWidth="1.2" />
      <line x1="6" y1="18" x2="30" y2="18" stroke="#C6A875" strokeWidth="1.2" />
    </svg>,
  ];

  return motifs[index % motifs.length];
};

export const PhilosophyAndWhySection: React.FC = () => {
  return (
    <>
      {/* SECTION 10: DESIGN PHILOSOPHY & SIGNATURE DETAILS */}
      <section className="bg-[#FAF9F6] text-[#292720] py-20 sm:py-28 lg:py-36 border-b border-[#292720]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end mb-16">
              <div className="lg:col-span-7">
                <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#96836D] mb-4">
                  Design Philosophy
                </p>
                <h2 className="font-serif text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.08] text-[#292720]">
                  Beauty Lives in the Details.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-base text-[#777268] leading-relaxed">
                  An interior endures when every material surface—stone, timber, textile, metal,
                  and light—is curated to interact harmoniously from across the room and within
                  arm&apos;s reach.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Editorial Material Showcase + Close-up Photography */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Curated Tactile Detail Plates */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="col-span-2 aspect-[16/10] overflow-hidden bg-[#E8DFD0]">
                <img
                  src={STUDIO_IMAGES.aboutEditorial}
                  alt="Close-up architectural composition of veined cream marble plinth, stoneware vessel, and fluted oak wall"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-left"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden bg-[#E8DFD0]">
                <img
                  src={STUDIO_IMAGES.modularKitchen}
                  alt="Honed Taj Mahal quartzite stone veining and fluted oak island finish"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-bottom"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden bg-[#E8DFD0]">
                <img
                  src={STUDIO_IMAGES.bedroomSanctuary}
                  alt="Alabaster pendant illumination against fluted walnut timber and organic linen"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-right"
                />
              </div>
            </div>

            {/* Six Signature Craft & Material Studies */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SIGNATURE_DETAILS.map((item, idx) => (
                <Reveal key={item.id} delayMs={idx * 40}>
                  <article className="h-full border border-[#292720]/10 bg-[#F1ECE3]/60 p-6 flex flex-col justify-between">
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
                        {item.title}
                      </h3>
                      <p className="text-[11px] tracking-[0.16em] uppercase text-[#96836D] mb-3">
                        {item.materialNote}
                      </p>
                      <p className="text-sm text-[#777268] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: WHY JIYA INTERIOR STUDIO */}
      <section className="bg-[#292720] text-[#FAF9F6] py-20 sm:py-28 lg:py-36">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16 pb-8 border-b border-[#FAF9F6]/15">
              <div>
                <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#C6A875] mb-4">
                  Studio Ethos
                </p>
                <h2 className="font-serif text-[clamp(2.1rem,3.8vw,3.5rem)] leading-[1.1] text-[#FAF9F6]">
                  Thoughtful Design. Meaningful Spaces.
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#E8DFD0]/75 max-w-md leading-relaxed">
                Grounded in clarity, architectural restraint, and attentive client collaboration in
                Gandhinagar and across Gujarat.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#FAF9F6]/12 border border-[#FAF9F6]/12">
            {WHY_JIYA_POINTS.map((point, index) => (
              <div
                key={point.number}
                className="bg-[#292720] p-7 sm:p-9 flex flex-col justify-between gap-6 hover:bg-[#312F27] transition-colors duration-200"
              >
                <div className="flex items-start justify-between gap-4">
                  <ArchitecturalMotif index={index} />
                  <span className="text-xs tracking-[0.22em] text-[#C6A875] tabular-nums">
                    {point.number}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-2xl text-[#FAF9F6] mb-3">
                    {point.title}
                  </h3>
                  <p className="text-sm text-[#E8DFD0]/80 leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
