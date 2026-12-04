import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/studioData';
import { Reveal } from './Reveal';
import { StudioImage } from './StudioImage';
import { useLanguage } from '../i18n/LanguageContext';

interface PortfolioSectionProps {
  onDiscussProject?: (category: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = React.memo(
  ({ onDiscussProject }) => {
    const { t } = useLanguage();
    const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('ALL PROJECTS');
    const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
    const [galleryIndex, setGalleryIndex] = useState(0);

    const filteredProjects = useMemo(
      () =>
        selectedCategory === 'ALL PROJECTS'
          ? PORTFOLIO_PROJECTS
          : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory),
      [selectedCategory]
    );

    const openLightbox = useCallback((project: PortfolioProject) => {
      setActiveProject(project);
      setGalleryIndex(0);
    }, []);

    useEffect(() => {
      if (!activeProject) return;

      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setActiveProject(null);
        } else if (e.key === 'ArrowRight') {
          setGalleryIndex((prev) => (prev + 1) % activeProject.gallery.length);
        } else if (e.key === 'ArrowLeft') {
          setGalleryIndex(
            (prev) =>
              (prev - 1 + activeProject.gallery.length) % activeProject.gallery.length
          );
        }
      };

      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', onKeyDown);
      };
    }, [activeProject]);

    const handleDiscussSimilar = useCallback(
      (project: PortfolioProject) => {
        setActiveProject(null);
        if (onDiscussProject) {
          onDiscussProject(project.category);
        }
        const contactEl = document.getElementById('contact');
        if (contactEl) {
          contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      },
      [onDiscussProject]
    );

    const activeProjectCopy = activeProject ? t.portfolio.projects[activeProject.id] : undefined;

    return (
      <section
        id="portfolio"
        className="cv-section bg-[#FAF9F6] text-[#292720] py-16 sm:py-24 lg:py-36 border-b border-[#292720]/10"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-10 sm:mb-12">
              <div className="max-w-2xl">
                <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#96836D] mb-4">
                  {t.portfolio.eyebrow}
                </p>
                <h2 className="font-serif text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.12] text-[#292720] mb-4 sm:mb-5">
                  {t.portfolio.title}
                </h2>
                <p className="text-sm sm:text-base text-[#777268] leading-relaxed">
                  {t.portfolio.intro}
                </p>
              </div>

              <p className="text-xs text-[#777268] max-w-sm leading-relaxed border-t lg:border-t-0 pt-4 lg:pt-0 border-[#292720]/10">
                {t.portfolio.visualNote}
              </p>
            </div>
          </Reveal>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Portfolio categories"
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-4 mb-10 sm:mb-12 border-b border-[#292720]/12"
          >
            {PORTFOLIO_CATEGORIES.filter(
              (category) =>
                category === 'ALL PROJECTS' ||
                PORTFOLIO_PROJECTS.some((p) => p.category === category)
            ).map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[42px] px-4 py-2 text-[11px] font-medium tracking-[0.2em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#292720] text-[#FAF9F6] hover:bg-[#96836D]'
                      : 'bg-transparent text-[#777268] hover:text-[#292720] hover:bg-[#E8DFD0]'
                  }`}
                >
                  {t.portfolio.categories[category]}
                </button>
              );
            })}
          </div>

          {/* Asymmetric Architectural Editorial Grid — Zero Orphan Holes */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 lg:gap-x-8 gap-y-12 sm:gap-y-14">
            {filteredProjects.map((project, index) => {
              const copy = t.portfolio.projects[project.id];
              const projectTitle = copy?.title ?? project.title;
              const categoryText = copy?.categoryLabel ?? project.category;
              const inspirationText = copy?.inspirationLabel ?? project.inspirationLabel;
              const descText = copy?.description ?? project.description;
              const materialsList = copy?.materials ?? project.materials;

              const hasHeroFeature = filteredProjects.length > 1;
              const isHeroFeature = index === 0 && hasHeroFeature;
              const remaining = filteredProjects.length - (hasHeroFeature ? 1 : 0);
              const pos = index - (hasHeroFeature ? 1 : 0);
              const isTrailingOdd = !isHeroFeature && pos === remaining - 1 && remaining % 2 === 1;
              const pairIdx = Math.floor(pos / 2);

              const colSpan =
                isHeroFeature || isTrailingOdd
                  ? 'md:col-span-12'
                  : pairIdx % 2 === 0
                    ? pos % 2 === 0
                      ? 'md:col-span-7'
                      : 'md:col-span-5'
                    : pos % 2 === 0
                      ? 'md:col-span-5'
                      : 'md:col-span-7';

              const useWideFeatureCard = isHeroFeature || (filteredProjects.length === 1 && index === 0);

              return (
                <Reveal
                  as="article"
                  key={project.id}
                  delayMs={isHeroFeature ? 50 : (index % 2) * 80}
                  className={`${colSpan} group min-w-0`}
                >
                  {useWideFeatureCard ? (
                    <div
                      data-fx-surface="card"
                      className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center bg-[#F1ECE3] p-4 sm:p-8 border border-[#292720]/10"
                    >
                      <div className="lg:col-span-8 overflow-hidden bg-[#E8DFD0] relative">
                        <button
                          type="button"
                          data-fx-surface="image"
                          onClick={() => openLightbox(project)}
                          aria-label={`${t.portfolio.openProjectView} — ${projectTitle}`}
                          className="block w-full text-left cursor-pointer"
                        >
                          <div className="aspect-[16/9] overflow-hidden">
                            <div className="w-full h-full scale-[1.04]">
                              <div className="w-full h-full animate-float-media [animation-delay:1.4s] [animation-duration:4.5s]">
                                <StudioImage
                                  asset={project.coverImage}
                                  alt={project.coverAlt}
                                  sizes="(min-width: 1024px) 60vw, 100vw"
                                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                                />
                              </div>
                            </div>
                          </div>
                        </button>
                      </div>

                      <div className="lg:col-span-4 flex flex-col justify-between h-full py-1 sm:py-2 min-w-0">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-3">
                            <span>{categoryText}</span>
                            <span aria-hidden="true">·</span>
                            <span>{inspirationText}</span>
                          </div>
                          <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#292720] leading-tight mb-4">
                            {projectTitle}
                          </h3>
                          <p className="text-sm sm:text-[15px] text-[#777268] leading-relaxed mb-5 sm:mb-6">
                            {descText}
                          </p>
                          <p className="text-xs text-[#292720]/75 mb-5 sm:mb-6">
                            {materialsList.join(' · ')}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-[#292720]/10 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => openLightbox(project)}
                            className="min-h-[44px] inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] uppercase text-[#292720] hover:text-[#96836D] transition-colors cursor-pointer"
                          >
                            <span>{t.portfolio.openProjectView}</span>
                            <Maximize2 className="w-3.5 h-3.5 text-[#C6A875]" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col h-full">
                      <button
                        type="button"
                        data-fx-surface="image"
                        onClick={() => openLightbox(project)}
                        aria-label={`${t.portfolio.openProjectView} — ${projectTitle}`}
                        className="block w-full text-left cursor-pointer overflow-hidden bg-[#E8DFD0] relative mb-4 sm:mb-5"
                      >
                        <div
                          className={`overflow-hidden ${
                            isTrailingOdd
                              ? project.coverImage.height > project.coverImage.width
                                ? 'aspect-[4/5] sm:aspect-[4/3] md:aspect-[16/10] md:max-h-[660px]'
                                : 'aspect-[16/9] md:aspect-[21/9]'
                              : 'aspect-[4/3] md:aspect-auto md:h-[320px] lg:h-[390px]'
                          }`}
                        >
                          <StudioImage
                            asset={project.coverImage}
                            alt={project.coverAlt}
                            sizes={isTrailingOdd ? '(min-width: 768px) 92vw, 100vw' : '(min-width: 768px) 48vw, 100vw'}
                            className={`w-full h-full object-cover ${
                              project.coverImage.height > project.coverImage.width
                                ? 'object-[50%_52%]'
                                : 'object-center'
                            } transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                          />
                        </div>
                        <span
                          aria-hidden="true"
                          className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 w-9 h-9 sm:w-10 sm:h-10 bg-[#FAF9F6]/92 text-[#292720] flex items-center justify-center opacity-100 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-300"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </button>

                      <div className="flex flex-wrap items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-2">
                        <span>{categoryText}</span>
                        <span aria-hidden="true">·</span>
                        <span>{inspirationText}</span>
                      </div>

                      <h3 className="font-serif text-2xl sm:text-3xl text-[#292720] mb-2.5 group-hover:text-[#96836D] transition-colors">
                        <button
                          type="button"
                          onClick={() => openLightbox(project)}
                          className="text-left cursor-pointer"
                        >
                          {projectTitle}
                        </button>
                      </h3>

                      <p className="text-sm text-[#777268] leading-relaxed mb-3">
                        {descText}
                      </p>

                      <p className="text-xs text-[#96836D] mt-auto pt-2">
                        {materialsList.join(' · ')}
                      </p>
                    </div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Full-Screen Project Detail & Lightbox Modal */}
        {activeProject && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeProjectCopy?.title ?? activeProject.title}
            className="fixed inset-0 z-[60] bg-[#292720]/95 text-[#FAF9F6] overflow-y-auto flex items-start lg:items-center justify-center p-3 sm:p-6 lg:p-8"
            onClick={() => setActiveProject(null)}
          >
            <div
              className="w-full max-w-6xl bg-[#FAF9F6] text-[#292720] grid grid-cols-1 lg:grid-cols-12 overflow-hidden relative my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label={t.portfolio.closeLightboxAria}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 w-10 h-10 sm:w-11 sm:h-11 bg-[#FAF9F6]/95 hover:bg-[#292720] hover:text-[#FAF9F6] text-[#292720] flex items-center justify-center transition-colors cursor-pointer shadow-sm"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Gallery Viewer */}
              <div className="lg:col-span-7 bg-[#292720] flex flex-col justify-between">
                <div
                  data-fx-surface="image"
                  className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden"
                >
                  <StudioImage
                    asset={activeProject.gallery[galleryIndex].asset}
                    alt={activeProject.gallery[galleryIndex].alt}
                    priority
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="w-full h-full object-cover"
                  />

                  {activeProject.gallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setGalleryIndex(
                            (prev) =>
                              (prev - 1 + activeProject.gallery.length) %
                              activeProject.gallery.length
                          )
                        }
                        aria-label={t.portfolio.prevImageAria}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#292720]/70 hover:bg-[#292720] text-[#FAF9F6] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setGalleryIndex(
                            (prev) => (prev + 1) % activeProject.gallery.length
                          )
                        }
                        aria-label={t.portfolio.nextImageAria}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#292720]/70 hover:bg-[#292720] text-[#FAF9F6] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>

                <div className="px-5 py-3.5 bg-[#292720] text-[#E8DFD0] flex items-center justify-between gap-4 border-t border-white/10">
                  <p className="text-xs tracking-wide truncate">
                    {activeProjectCopy?.captions[galleryIndex] ??
                      activeProject.gallery[galleryIndex].caption}
                  </p>
                  <span className="text-xs tracking-[0.2em] text-[#C6A875] tabular-nums shrink-0">
                    0{galleryIndex + 1} / 0{activeProject.gallery.length}
                  </span>
                </div>
              </div>

              {/* Project Details */}
              <div className="lg:col-span-5 p-6 sm:p-9 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] tracking-[0.22em] uppercase text-[#96836D] mb-2">
                    {activeProjectCopy?.categoryLabel ?? activeProject.category} &nbsp;·&nbsp;{' '}
                    {activeProjectCopy?.inspirationLabel ?? activeProject.inspirationLabel}
                  </p>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#292720] mb-5">
                    {activeProjectCopy?.title ?? activeProject.title}
                  </h3>

                  <p className="text-sm sm:text-[15px] text-[#292720]/85 leading-relaxed mb-5">
                    {activeProjectCopy?.description ?? activeProject.description}
                  </p>

                  <div className="py-5 border-y border-[#292720]/10 mb-6">
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-2">
                      {t.portfolio.architecturalDirection}
                    </p>
                    <p className="text-sm text-[#777268] leading-relaxed">
                      {activeProjectCopy?.designDirection ?? activeProject.designDirection}
                    </p>
                  </div>

                  <div className="mb-8">
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-2">
                      {t.portfolio.materialPalette}
                    </p>
                    <p className="text-sm text-[#292720]">
                      {(activeProjectCopy?.materials ?? activeProject.materials).join('  ·  ')}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => handleDiscussSimilar(activeProject)}
                    className="min-h-[46px] flex-1 px-6 py-3 bg-[#292720] hover:bg-[#96836D] text-[#FAF9F6] text-xs font-medium tracking-[0.18em] uppercase transition-colors cursor-pointer"
                  >
                    {t.portfolio.discussSimilar}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    );
  }
);

PortfolioSection.displayName = 'PortfolioSection';
