import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/studioData';
import { buildWhatsAppUrl } from '../config/business';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onSelectProjectType?: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectProjectType }) => {
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);
  const activeService: ServiceItem =
    SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  const handleEnquire = (service: ServiceItem) => {
    if (onSelectProjectType) {
      onSelectProjectType(service.title);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="services"
      className="bg-[#F1ECE3] text-[#292720] py-20 sm:py-28 lg:py-36 border-b border-[#292720]/10"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 lg:mb-20 pb-8 border-b border-[#292720]/15">
            <div>
              <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#96836D] mb-4">
                Architectural Disciplines
              </p>
              <h2 className="font-serif text-[clamp(2.1rem,3.8vw,3.5rem)] leading-[1.1] text-[#292720]">
                Thoughtful Design. Exceptional Living.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#777268] max-w-md leading-relaxed">
              Eight specialized design services crafted to take residences and commercial
              environments from early spatial planning to refined execution.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Editorial Numbered Service Index */}
          <div className="lg:col-span-7 divide-y divide-[#292720]/12 border-t border-b border-[#292720]/12">
            {SERVICES.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <div
                  key={service.id}
                  className={`transition-colors duration-200 ${
                    isSelected ? 'bg-[#FAF9F6]/70' : 'hover:bg-[#FAF9F6]/35'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    aria-expanded={isSelected}
                    className="w-full text-left py-6 sm:py-7 px-4 sm:px-6 flex items-start justify-between gap-4 cursor-pointer group"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-7">
                      <span
                        className={`text-xs font-medium tracking-[0.22em] tabular-nums shrink-0 transition-colors ${
                          isSelected ? 'text-[#C6A875]' : 'text-[#96836D]'
                        }`}
                      >
                        {service.number}
                      </span>
                      <div>
                        <h3 className="font-serif text-2xl sm:text-[1.75rem] text-[#292720] leading-snug group-hover:text-[#96836D] transition-colors">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-sm sm:text-[15px] text-[#777268] leading-relaxed max-w-xl">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`mt-1.5 text-xs tracking-[0.2em] uppercase shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? 'text-[#292720] translate-x-0'
                          : 'text-[#96836D] group-hover:translate-x-1'
                      }`}
                    >
                      {isSelected ? 'Active' : 'View'}
                    </span>
                  </button>

                  {/* Mobile / Tablet Inline Visual Expansion */}
                  {isSelected && (
                    <div className="lg:hidden px-4 sm:px-6 pb-7 pt-1">
                      <div className="aspect-[4/3] overflow-hidden bg-[#E8DFD0] mb-5">
                        <img
                          src={service.image}
                          alt={service.imageAlt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-cover ${service.imagePosition ?? 'object-center'}`}
                        />
                      </div>
                      <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-3">
                        {service.spatialFocus}
                      </p>
                      <ul className="space-y-2 mb-5">
                        {service.scope.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-[#292720]/85">
                            <Check className="w-4 h-4 text-[#C6A875] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => handleEnquire(service)}
                          className="min-h-[44px] px-5 py-2.5 bg-[#292720] text-[#FAF9F6] text-xs font-medium tracking-[0.18em] uppercase cursor-pointer"
                        >
                          Discuss This Service
                        </button>
                        <a
                          href={buildWhatsAppUrl(
                            `Hello Jiya Interior Studio, I would like to enquire about ${service.title}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] px-5 py-2.5 border border-[#292720]/25 text-[#292720] text-xs font-medium tracking-[0.18em] uppercase inline-flex items-center gap-1.5"
                        >
                          <span>WhatsApp</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: Sticky Desktop Monograph Showcase */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <div className="bg-[#FAF9F6] border border-[#292720]/12 p-6 xl:p-8">
              <div className="flex items-center justify-between text-[11px] tracking-[0.22em] uppercase text-[#96836D] mb-4 tabular-nums">
                <span>Discipline {activeService.number} / 08</span>
                <span>{activeService.shortTitle}</span>
              </div>

              <div className="aspect-[4/3] overflow-hidden bg-[#E8DFD0] mb-6">
                <img
                  key={activeService.id}
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03] ${
                    activeService.imagePosition ?? 'object-center'
                  }`}
                />
              </div>

              <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-2">
                {activeService.spatialFocus}
              </p>
              <h3 className="font-serif text-3xl text-[#292720] mb-3">
                {activeService.title}
              </h3>
              <p className="text-sm text-[#777268] leading-relaxed mb-6">
                {activeService.description}
              </p>

              <div className="border-t border-[#292720]/10 pt-5 mb-7">
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-3">
                  Key Focus Areas
                </p>
                <ul className="space-y-2.5">
                  {activeService.scope.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#292720]/85 leading-relaxed"
                    >
                      <Check className="w-4 h-4 text-[#C6A875] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleEnquire(activeService)}
                  className="min-h-[46px] flex-1 px-5 py-3 bg-[#292720] hover:bg-[#96836D] text-[#FAF9F6] text-xs font-medium tracking-[0.18em] uppercase transition-colors cursor-pointer whitespace-nowrap"
                >
                  Request Consultation
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Jiya Interior Studio, I am interested in ${activeService.title}. I would like to discuss my project.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] px-5 py-3 border border-[#292720]/25 hover:border-[#292720] text-[#292720] text-xs font-medium tracking-[0.18em] uppercase inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#96836D]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
