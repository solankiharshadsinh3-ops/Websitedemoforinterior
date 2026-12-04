import React from 'react';
import { ArrowRight } from 'lucide-react';
import { STUDIO_IMAGES } from '../data/studioData';
import { Reveal } from './Reveal';

export const AboutSection: React.FC = () => {
  const scrollToServices = () => {
    const el = document.getElementById('services');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="about"
      className="bg-[#FAF9F6] text-[#292720] py-20 sm:py-28 lg:py-36 border-b border-[#292720]/10"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Composition */}
          <div className="lg:col-span-6 relative">
            <Reveal>
              <div className="relative bg-[#E8DFD0]">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={STUDIO_IMAGES.aboutEditorial}
                    alt="Warm oak fluted wall paneling and veined cream marble pedestal console in a serene luxury foyer"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Refined Secondary Architectural Frame */}
              <div className="hidden sm:block w-52 md:w-60 bg-[#FAF9F6] p-2.5 border border-[#292720]/10 -mt-28 ml-auto mr-6 relative z-10 shadow-sm">
                <div className="aspect-[4/3] overflow-hidden bg-[#E8DFD0]">
                  <img
                    src={STUDIO_IMAGES.finishedLuxury}
                    alt="Warm architectural cove lighting and curved linen living room composition"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="pt-2.5 text-[11px] tracking-[0.16em] uppercase text-[#777268]">
                  Warm Minimalism &nbsp;·&nbsp; Vavol, Gandhinagar
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Brand Storytelling */}
          <div className="lg:col-span-6 lg:pl-6">
            <Reveal delayMs={100}>
              <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#96836D] mb-4">
                About The Studio
              </p>

              <h2 className="font-serif text-[clamp(2.1rem,3.8vw,3.5rem)] leading-[1.1] text-[#292720] mb-8">
                Designing Spaces. Creating Experiences.
              </h2>

              <div className="w-16 h-px bg-[#C6A875] mb-8" />

              <p className="text-base sm:text-lg leading-[1.8] text-[#292720]/90 mb-6 font-normal">
                At Jiya Interior Design Studio, we believe every space tells a story. Our approach
                combines creativity, functionality and thoughtful detailing to create interiors that
                are beautiful, comfortable and timeless.
              </p>

              <p className="text-base leading-[1.8] text-[#777268] mb-10">
                From initial concepts to thoughtfully designed spaces, we aim to create environments
                that reflect individual personalities and modern lifestyles.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-[#292720]/10 mb-10">
                <div>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-1.5">
                    Studio Practice
                  </p>
                  <p className="font-serif text-xl text-[#292720]">
                    Residential &amp; Commercial Architecture
                  </p>
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-1.5">
                    Location
                  </p>
                  <p className="font-serif text-xl text-[#292720]">
                    Vavol, Gandhinagar, Gujarat
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={scrollToServices}
                className="min-h-[48px] px-7 py-3.5 bg-[#292720] text-[#FAF9F6] hover:bg-[#96836D] text-xs font-medium tracking-[0.2em] uppercase inline-flex items-center gap-3 transition-colors duration-200 cursor-pointer"
              >
                <span>DISCOVER OUR STUDIO</span>
                <ArrowRight className="w-4 h-4 text-[#C6A875]" />
              </button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
