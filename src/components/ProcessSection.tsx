import React, { useState } from 'react';
import { DESIGN_PROCESS } from '../data/studioData';
import { Reveal } from './Reveal';
import { useLanguage } from '../i18n/LanguageContext';

export const ProcessSection: React.FC = React.memo(() => {
  const { t } = useLanguage();
  const [activeStep, setActiveStep] = useState<string>(DESIGN_PROCESS[0].step);

  return (
    <section
      id="process"
      className="cv-section bg-[#FAF9F6] text-[#292720] py-16 sm:py-24 lg:py-36 border-b border-[#292720]/10"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div>
              <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#96836D] mb-4">
                {t.process.eyebrow}
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.12] text-[#292720]">
                {t.process.title}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#777268] max-w-md leading-relaxed">
              {t.process.intro}
            </p>
          </div>
        </Reveal>

        {/* Connected Timeline */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden xl:block absolute top-[21px] left-0 right-0 h-px bg-[#292720]/15"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-8 xl:gap-5">
            {DESIGN_PROCESS.map((stage, idx) => {
              const isActive = stage.step === activeStep;
              const copy = t.process.stages[stage.step];
              return (
                <Reveal key={stage.step} delayMs={idx * 40}>
                  <button
                    type="button"
                    data-fx-surface="card"
                    onClick={() => setActiveStep(stage.step)}
                    className="w-full text-left group cursor-pointer focus-visible:outline-2 p-3 -m-3 transition-colors hover:bg-[#F1ECE3]/60"
                  >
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
                      <span className="xl:hidden h-px flex-1 bg-[#292720]/15" />
                    </div>

                    <h3
                      className={`font-serif text-xl sm:text-2xl leading-snug mb-2.5 transition-colors ${
                        isActive ? 'text-[#292720]' : 'text-[#292720]/85 group-hover:text-[#96836D]'
                      }`}
                    >
                      {copy?.title ?? stage.title}
                    </h3>

                    <p className="text-sm text-[#777268] leading-relaxed mb-4">
                      {copy?.description ?? stage.description}
                    </p>

                    <p className="text-[11px] tracking-[0.14em] uppercase text-[#96836D] pt-3 border-t border-[#292720]/10">
                      {copy?.deliverable ?? stage.deliverable}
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
});

ProcessSection.displayName = 'ProcessSection';
