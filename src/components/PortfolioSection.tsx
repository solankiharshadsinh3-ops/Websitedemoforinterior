import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/studioData';
import { Reveal } from './Reveal';

interface PortfolioSectionProps {
  onDiscussProject?: (category: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onDiscussProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('ALL PROJECTS');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const filteredProjects =
    selectedCategory === 'ALL PROJECTS'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  const openLightbox = (project: PortfolioProject) => {
    setActiveProject(project);
    setGalleryIndex(0);
  };

  useEffect(() => {
    if (!activeProject) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      } else if (e.key === 'ArrowRight') {
        setGalleryIndex((prev) => (prev + 1) % activeProject.gallery.length);
      } else if (e.key === 'ArrowLeft') {
        setGalleryIndex((prev) =>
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

  const handleDiscussSimilar = (project: PortfolioProject) => {
    setActiveProject(null);
    if (onDiscussProject) {
      onDiscussProject(project.category);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="portfolio"
      className="bg-[#FAF9F6] text-[#292720] py-20 sm:py-28 lg:py-36 border-b border-[#292720]/10"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div className="max-w-2xl">
              <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#96836D] mb-4">
                Curated Design Studies
              </p>
              <h2 className="font-serif text-[clamp(2.1rem,3.8vw,3.5rem)] leading-[1.1] text-[#292720] mb-5">
                Spaces That Inspire. Designs That Last.
              </h2>
              <p className="text-base text-[#777268] leading-relaxed">
                Explore interior design inspiration through carefully selected spaces, materials,
                textures and architectural details.
              </p>
            </div>

            <p className="text-xs text-[#777268] max-w-sm leading-relaxed border-t lg:border-t-0 pt-4 lg:pt-0 border-[#292720]/10">
              Visual Note: Imagery below is presented as studio design inspiration and concept
              demonstrations to illustrate our material aesthetic.
            </p>
          </div>
        </Reveal>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 border-b border-[#292720]/12"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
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
                    ? 'bg-[#292720] text-[#FAF9F6]'
                    : 'bg-transparent text-[#777268] hover:text-[#292720] hover:bg-[#E8DFD0]/50'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Architectural Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-14">
          {filteredProjects.map((project, index) => {
            const isHeroFeature = index === 0 && filteredProjects.length > 1;
            const colSpan = isHeroFeature
              ? 'md:col-span-12'
              : index % 3 === 1
                ? 'md:col-span-7'
                : 'md:col-span-5';

            return (
              <article
                key={project.id}
                className={`${colSpan} group`}
              >
                {isHeroFeature ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F1ECE3] p-5 sm:p-8 border border-[#292720]/10">
                    <div className="lg:col-span-8 overflow-hidden bg-[#E8DFD0] relative">
                      <button
                        type="button"
                        onClick={() => openLightbox(project)}
                        aria-label={`Inspect ${project.title} gallery`}
                        className="block w-full text-left cursor-pointer"
                      >
                        <div className="aspect-[16/9] overflow-hidden">
                          <img
                            src={project.coverImage}
                            alt={project.coverAlt}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                        </div>
                      </button>
                    </div>

                    <div className="lg:col-span-4 flex flex-col justify-between h-full py-2">
                      <div>
                        <div className="flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-3">
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>Inspiration Study</span>
                        </div>
                        <h3 className="font-serif text-3xl sm:text-4xl text-[#292720] leading-tight mb-4">
                          {project.title}
                        </h3>
                        <p className="text-sm sm:text-[15px] text-[#777268] leading-relaxed mb-6">
                          {project.description}
                        </p>
                        <p className="text-xs text-[#292720]/75 mb-6">
                          {project.materials.join(' · ')}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#292720]/10 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => openLightbox(project)}
                          className="min-h-[44px] inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] uppercase text-[#292720] hover:text-[#96836D] transition-colors cursor-pointer"
                        >
                          <span>OPEN PROJECT VIEW</span>
                          <Maximize2 className="w-3.5 h-3.5 text-[#C6A875]" />
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col h-full">
                    <button
                      type="button"
                      onClick={() => openLightbox(project)}
                      aria-label={`View details for ${project.title}`}
                      className="block w-full text-left cursor-pointer overflow-hidden bg-[#E8DFD0] relative mb-5"
                    >
                      <div className="aspect-[4/3] overflow-hidden">
                        <img
                          src={project.coverImage}
                          alt={project.coverAlt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </div>
                      <span
                        aria-hidden="true"
                        className="absolute bottom-4 right-4 w-10 h-10 bg-[#FAF9F6]/90 text-[#292720] flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </button>

                    <div className="flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-2">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>Concept Study</span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl text-[#292720] mb-2.5 group-hover:text-[#96836D] transition-colors">
                      <button
                        type="button"
                        onClick={() => openLightbox(project)}
                        className="text-left cursor-pointer"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="text-sm text-[#777268] leading-relaxed mb-3">
                      {project.description}
                    </p>

                    <p className="text-xs text-[#96836D] mt-auto pt-2">
                      {project.materials.join(' · ')}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Project Detail & Lightbox Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          className="fixed inset-0 z-[60] bg-[#292720]/95 text-[#FAF9F6] overflow-y-auto flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="w-full max-w-6xl bg-[#FAF9F6] text-[#292720] grid grid-cols-1 lg:grid-cols-12 overflow-hidden relative my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project lightbox"
              className="absolute top-4 right-4 z-20 w-11 h-11 bg-[#FAF9F6]/90 hover:bg-[#292720] hover:text-[#FAF9F6] text-[#292720] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Gallery Viewer */}
            <div className="lg:col-span-7 bg-[#292720] flex flex-col justify-between">
              <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden">
                <img
                  src={activeProject.gallery[galleryIndex].src}
                  alt={activeProject.gallery[galleryIndex].alt}
                  referrerPolicy="no-referrer"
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
                      aria-label="Previous gallery image"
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
                      aria-label="Next gallery image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#292720]/70 hover:bg-[#292720] text-[#FAF9F6] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="px-5 py-3.5 bg-[#292720] text-[#E8DFD0] flex items-center justify-between gap-4 border-t border-white/10">
                <p className="text-xs tracking-wide truncate">
                  {activeProject.gallery[galleryIndex].caption}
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
                  {activeProject.category} &nbsp;·&nbsp; {activeProject.inspirationLabel}
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#292720] mb-5">
                  {activeProject.title}
                </h3>

                <p className="text-sm sm:text-[15px] text-[#292720]/85 leading-relaxed mb-5">
                  {activeProject.description}
                </p>

                <div className="py-5 border-y border-[#292720]/10 mb-6">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-2">
                    Architectural Direction
                  </p>
                  <p className="text-sm text-[#777268] leading-relaxed">
                    {activeProject.designDirection}
                  </p>
                </div>

                <div className="mb-8">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-2">
                    Material Palette
                  </p>
                  <p className="text-sm text-[#292720]">
                    {activeProject.materials.join('  ·  ')}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => handleDiscussSimilar(activeProject)}
                  className="min-h-[46px] flex-1 px-6 py-3 bg-[#292720] hover:bg-[#96836D] text-[#FAF9F6] text-xs font-medium tracking-[0.18em] uppercase transition-colors cursor-pointer"
                >
                  Discuss a Similar Space
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
