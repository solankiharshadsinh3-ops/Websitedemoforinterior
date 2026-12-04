import React, { useCallback, useMemo, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/studioData';
import { buildWhatsAppUrl } from '../config/business';
import { Reveal } from './Reveal';
import { StudioImage } from './StudioImage';
import { useLanguage } from '../i18n/LanguageContext';

interface ServicesSectionProps {
  onSelectProjectType?: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = React.memo(
  ({ onSelectProjectType }) => {
    const { t } = useLanguage();
    const [activeId, setActiveId] = useState<string>(SERVICES[0].id);

    const activeService: ServiceItem = useMemo(
      () => SERVICES.find((s) => s.id === activeId) ?? SERVICES[0],
      [activeId]
    );

    const activeCopy = t.services.items[activeService.id];

    const handleEnquire = useCallback(
      (service: ServiceItem) => {
        if (onSelectProjectType) {
          onSelectProjectType(service.title);
        }
        const contactEl = document.getElementById('contact');
        if (contactEl) {
          contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      },
      [onSelectProjectType]
    );

    return (
      <section
        id="services"
        className="bg-[#F1ECE3] text-[#292720] py-16 sm:py-24 lg:py-36 border-b border-[#292720]/10"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-20 pb-8 border-b border-[#292720]/15">
              <div>
                <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#96836D] mb-4">
                  {t.services.eyebrow}
                </p>
                <h2 className="font-serif text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.12] text-[#292720]">
                  {t.services.title}
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#777268] max-w-md leading-relaxed">
                {t.services.intro}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left: Editorial Numbered Service Index */}
            <Reveal delayMs={60} className="lg:col-span-7 min-w-0 divide-y divide-[#292720]/12 border-t border-b border-[#292720]/12">
              {SERVICES.map((service) => {
                const isSelected = service.id === activeService.id;
                const copy = t.services.items[service.id];
                const titleText = copy?.title ?? service.title;
                const descText = copy?.description ?? service.description;
                const spatialFocusText = copy?.spatialFocus ?? service.spatialFocus;
                const scopeItems = copy?.scope ?? service.scope;

                return (
                  <div
                    key={service.id}
                    data-fx-surface="card"
                    className={`transition-colors duration-200 ${
                      isSelected ? 'bg-[#FAF9F6]/70' : 'hover:bg-[#FAF9F6]/35'
                    }`}
                  >
                    <button
                      type="button"
                      data-fx-surface="card"
                      onClick={() => setActiveId(service.id)}
                      aria-expanded={isSelected}
                      className="w-full text-left py-5 sm:py-7 px-3 sm:px-6 flex items-start justify-between gap-3 sm:gap-4 cursor-pointer group"
                    >
                      <div className="flex items-baseline gap-3 sm:gap-7 min-w-0 flex-1">
                        <span
                          className={`text-xs font-medium tracking-[0.22em] tabular-nums shrink-0 transition-colors ${
                            isSelected ? 'text-[#C6A875]' : 'text-[#96836D]'
                          }`}
                        >
                          {service.number}
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-serif text-xl sm:text-2xl lg:text-[1.75rem] text-[#292720] leading-snug group-hover:text-[#96836D] transition-colors">
                            {titleText}
                          </h3>
                          <p className="mt-2 text-sm sm:text-[15px] text-[#777268] leading-relaxed max-w-xl">
                            {descText}
                          </p>
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`mt-1.5 text-[10px] sm:text-xs tracking-[0.16em] sm:tracking-[0.2em] uppercase shrink-0 transition-transform duration-200 ${
                          isSelected
                            ? 'text-[#292720] translate-x-0'
                            : 'text-[#96836D] group-hover:translate-x-1'
                        }`}
                      >
                        {isSelected ? t.services.activeBadge : t.services.viewBadge}
                      </span>
                    </button>

                    {/* Mobile / Tablet Inline Visual Expansion */}
                    {isSelected && (
                      <div className="lg:hidden px-3 sm:px-6 pb-6 pt-1">
                        <div data-fx-surface="image" className="aspect-[4/3] overflow-hidden bg-[#E8DFD0] mb-5">
                          <StudioImage
                            asset={service.image}
                            alt={service.imageAlt}
                            sizes="100vw"
                            className={`w-full h-full object-cover ${service.imagePosition ?? 'object-center'}`}
                          />
                        </div>
                        <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-3">
                          {spatialFocusText}
                        </p>
                        <ul className="space-y-2 mb-5">
                          {scopeItems.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-[#292720]/85"
                            >
                              <Check className="w-4 h-4 text-[#C6A875] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                          <button
                            type="button"
                            onClick={() => handleEnquire(service)}
                            className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 bg-[#292720] hover:bg-[#96836D] active:bg-[#C6A875] active:text-[#292720] text-[#FAF9F6] text-xs font-medium tracking-[0.18em] uppercase transition-colors duration-200 cursor-pointer text-center"
                          >
                            {t.services.discussCta}
                          </button>
                          <a
                            href={buildWhatsAppUrl(
                              `${t.services.whatsappPrefillPrefix} ${titleText}.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 border border-[#292720]/25 hover:bg-[#292720] hover:text-[#FAF9F6] hover:border-[#292720] text-[#292720] text-xs font-medium tracking-[0.18em] uppercase inline-flex items-center justify-center gap-1.5 transition-colors duration-200"
                          >
                            <span>{t.services.whatsappCta}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </Reveal>

            {/* Right: Sticky Desktop Monograph Showcase */}
            <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
              <Reveal delayMs={120}>
                <div
                  data-fx-surface="card"
                  className="bg-[#FAF9F6] border border-[#292720]/12 p-6 xl:p-8"
                >
                <div className="flex items-center justify-between text-[11px] tracking-[0.22em] uppercase text-[#96836D] mb-4 tabular-nums">
                  <span>
                    {t.services.disciplineLabel} {activeService.number} / 08
                  </span>
                  <span>{activeCopy?.shortTitle ?? activeService.shortTitle}</span>
                </div>

                <div data-fx-surface="image" className="aspect-[4/3] overflow-hidden bg-[#E8DFD0] mb-6">
                  <div className="w-full h-full scale-[1.04]">
                    <div className="w-full h-full animate-float-media [animation-delay:0.75s] [animation-duration:4.1s]">
                      <StudioImage
                        key={activeService.id}
                        asset={activeService.image}
                        alt={activeService.imageAlt}
                        sizes="(min-width: 1024px) 38vw, 100vw"
                        className={`w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03] ${
                          activeService.imagePosition ?? 'object-center'
                        }`}
                      />
                    </div>
                  </div>
                </div>

                <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-2">
                  {activeCopy?.spatialFocus ?? activeService.spatialFocus}
                </p>
                <h3 className="font-serif text-3xl text-[#292720] mb-3">
                  {activeCopy?.title ?? activeService.title}
                </h3>
                <p className="text-sm text-[#777268] leading-relaxed mb-6">
                  {activeCopy?.description ?? activeService.description}
                </p>

                <div className="border-t border-[#292720]/10 pt-5 mb-7">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-3">
                    {t.services.keyFocusAreas}
                  </p>
                  <ul className="space-y-2.5">
                    {(activeCopy?.scope ?? activeService.scope).map((item) => (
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
                    {t.services.requestConsultationCta}
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `${t.services.whatsappPrefillPrefix} ${activeCopy?.title ?? activeService.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group min-h-[46px] px-5 py-3 border border-[#292720]/25 hover:bg-[#292720] hover:text-[#FAF9F6] hover:border-[#292720] text-[#292720] text-xs font-medium tracking-[0.18em] uppercase inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <span>{t.services.whatsappCta}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#96836D] group-hover:text-[#C6A875] transition-colors" />
                  </a>
                </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    );
  }
);

ServicesSection.displayName = 'ServicesSection';
