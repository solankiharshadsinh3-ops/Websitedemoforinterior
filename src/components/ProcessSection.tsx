import React, { useState } from 'react';
import { DESIGN_PROCESS } from '../data/studioData';
import { Reveal } from './Reveal';

export const ProcessSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<string>(DESIGN_PROCESS[0].step);

  return (
    <section
      id="process"
      className="bg-[#FAF9F6] text-[#292720] py-20 sm:py-28 lg:py-36 border-b border-[#292720]/10"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
            <div>
              <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#96836D] mb-4">
                Methodology
              </p>
              <h2 className="font-serif text-[clamp(2.1rem,3.8vw,3.5rem)] leading-[1.1] text-[#292720]">
                From Vision to Beautiful Reality.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#777268] max-w-md leading-relaxed">
              A transparent six-stage journey guiding every interior project from initial
              conversation to final spatial handover.
            </p>
          </div>
        </Reveal>

        {/* Connected Timeline */}
        <div className="relative">
          {/* Desktop Horizontal Connector Hairline */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[21px] left-0 right-0 h-px bg-[#292720]/15"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-5">
            {DESIGN_PROCESS.map((stage, idx) => {
              const isActive = stage.step === activeStep;
              return (
                <Reveal key={stage.step} delayMs={idx * 45}>
                  <button
                    type="button"
                    onClick={() => setActiveStep(stage.step)}
                    className="w-full text-left group cursor-pointer focus-visible:outline-2"
                  >
                    {/* Timeline Node */}
                    <div className="flex items-center gap-3 mb-5">
                      <span
                        className={`relative z-10 w-11 h-11 flex items-center justify-center text-xs font-medium tracking-[0.18em] tabular-nums border transition-colors duration-200 ${
                          isActive
                            ? 'bg-[#292720] text-[#FAF9F6] border-[#292720]'
                            : 'bg-[#FAF9F6] text-[#292720] border-[#292720]/25 group-hover:border-[#C6A875]'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <span className="lg:hidden h-px flex-1 bg-[#292720]/15" />
                    </div>

                    <h3
                      className={`font-serif text-xl sm:text-2xl leading-snug mb-2.5 transition-colors ${
                        isActive ? 'text-[#292720]' : 'text-[#292720]/85 group-hover:text-[#96836D]'
                      }`}
                    >
                      {stage.title}
                    </h3>

                    <p className="text-sm text-[#777268] leading-relaxed mb-4">
                      {stage.description}
                    </p>

                    <p className="text-[11px] tracking-[0.14em] uppercase text-[#96836D] pt-3 border-t border-[#292720]/10">
                      {stage.deliverable}
                    </p>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
