import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MoveHorizontal, Maximize2, X, Check } from 'lucide-react';
import { TRANSFORMATIONS, type TransformationItem } from '../data/studioData';
import { Reveal } from './Reveal';

interface ComparisonViewportProps {
  item: TransformationItem;
  sliderPos: number;
  onChangePos: (val: number) => void;
  tall?: boolean;
}

const ComparisonViewport: React.FC<ComparisonViewportProps> = ({
  item,
  sliderPos,
  onChangePos,
  tall = false,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect || rect.width === 0) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      onChangePos(Math.max(4, Math.min(96, pct)));
    },
    [onChangePos]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onChangePos(Math.max(4, sliderPos - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      onChangePos(Math.min(96, sliderPos + 4));
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label={`Before and after comparison slider for ${item.title}. Use left and right arrow keys or drag to compare.`}
      aria-valuemin={4}
      aria-valuemax={96}
      aria-valuenow={Math.round(sliderPos)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className={`relative w-full overflow-hidden select-none touch-none cursor-ew-resize bg-[#292720] ${
        tall ? 'aspect-[16/9] max-h-[75vh]' : 'aspect-[16/10] sm:aspect-[16/9]'
      }`}
    >
      {/* AFTER LAYER (Full Background) */}
      <img
        src={item.afterImage}
        alt={`${item.title} — finished concept`}
        draggable={false}
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* BEFORE LAYER (Clipped from Left) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <img
          src={item.beforeImage}
          alt={`${item.title} — prior condition`}
          draggable={false}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover ${
            item.isConceptOverlayStudy
              ? 'grayscale contrast-[0.92] brightness-[0.86] saturate-0'
              : ''
          }`}
        />
        {item.isConceptOverlayStudy && (
          <div className="absolute inset-0 architectural-blueprint-grid bg-[#292720]/20" />
        )}
      </div>

      {/* Labels */}
      <div className="absolute top-4 left-4 z-10 pointer-events-none bg-[#292720]/80 text-[#FAF9F6] px-3 py-1.5 text-[10px] sm:text-[11px] font-medium tracking-[0.2em] uppercase">
        {item.beforeLabel}
      </div>
      <div className="absolute top-4 right-4 z-10 pointer-events-none bg-[#FAF9F6]/90 text-[#292720] px-3 py-1.5 text-[10px] sm:text-[11px] font-medium tracking-[0.2em] uppercase">
        {item.afterLabel}
      </div>

      {/* Draggable Vertical Divider */}
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 z-20 w-[2px] bg-[#FAF9F6] shadow-[0_0_14px_rgba(0,0,0,0.45)] pointer-events-none"
        style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FAF9F6] text-[#292720] border border-[#C6A875] shadow-md flex items-center justify-center">
          <MoveHorizontal className="w-4 h-4 text-[#292720]" />
        </div>
      </div>
    </div>
  );
};

export const BeforeAfterSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(TRANSFORMATIONS[0].id);
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);

  const activeItem =
    TRANSFORMATIONS.find((t) => t.id === selectedId) ?? TRANSFORMATIONS[0];

  useEffect(() => {
    if (!fullscreenOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreenOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [fullscreenOpen]);

  return (
    <section
      id="transformations"
      className="bg-[#E8DFD0]/45 text-[#292720] py-20 sm:py-28 lg:py-36 border-b border-[#292720]/10"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#96836D] mb-4">
                Spatial Transformation
              </p>
              <h2 className="font-serif text-[clamp(2.1rem,3.8vw,3.5rem)] leading-[1.1] text-[#292720] mb-4">
                From Ordinary to Extraordinary.
              </h2>
              <p className="text-base text-[#777268] max-w-2xl leading-relaxed">
                Discover how thoughtful design can transform the experience of a space. Drag the
                divider across each study to inspect structural changes, lighting, and finishes.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setFullscreenOpen(true)}
              className="min-h-[44px] self-start lg:self-end px-5 py-2.5 bg-[#FAF9F6] border border-[#292720]/15 hover:border-[#292720] text-[#292720] text-xs font-medium tracking-[0.18em] uppercase inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Maximize2 className="w-3.5 h-3.5 text-[#96836D]" />
              <span>Full-Screen View</span>
            </button>
          </div>
        </Reveal>

        {/* Category Selector Tabs */}
        <div
          role="tablist"
          aria-label="Transformation Categories"
          className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-[#292720]/12"
        >
          {TRANSFORMATIONS.map((item) => {
            const isSelected = item.id === activeItem.id;
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => {
                  setSelectedId(item.id);
                  setSliderPos(50);
                }}
                className={`min-h-[42px] px-4 py-2 text-[11px] font-medium tracking-[0.18em] uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#292720] text-[#FAF9F6]'
                    : 'bg-[#FAF9F6]/70 text-[#777268] hover:text-[#292720] hover:bg-[#FAF9F6]'
                }`}
              >
                {item.category}
              </button>
            );
          })}
        </div>

        {/* Comparison Viewport + Editorial Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 bg-[#FAF9F6] p-2.5 sm:p-3 border border-[#292720]/10">
            <ComparisonViewport
              item={activeItem}
              sliderPos={sliderPos}
              onChangePos={setSliderPos}
            />
          </div>

          <div className="lg:col-span-4 bg-[#FAF9F6] border border-[#292720]/10 p-6 sm:p-8">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-2">
              {activeItem.subtitle}
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#292720] leading-snug mb-4">
              {activeItem.title}
            </h3>
            <p className="text-sm text-[#777268] leading-relaxed mb-6">
              {activeItem.description}
            </p>

            <div className="border-t border-[#292720]/10 pt-5 mb-6">
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-3">
                Transformation Highlights
              </p>
              <ul className="space-y-2.5">
                {activeItem.keyChanges.map((change) => (
                  <li key={change} className="flex items-start gap-2.5 text-sm text-[#292720]/85">
                    <Check className="w-4 h-4 text-[#C6A875] shrink-0 mt-0.5" />
                    <span>{change}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between text-xs text-[#777268] pt-4 border-t border-[#292720]/10">
              <span>Interactive Slider Position</span>
              <span className="font-medium text-[#292720] tabular-nums">
                {Math.round(sliderPos)}% Before / {Math.round(100 - sliderPos)}% After
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Transformation Comparison Modal */}
      {fullscreenOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Full screen comparison for ${activeItem.title}`}
          className="fixed inset-0 z-[60] bg-[#292720]/95 flex flex-col justify-center p-4 sm:p-8"
          onClick={() => setFullscreenOpen(false)}
        >
          <div
            className="w-full max-w-6xl mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-[#FAF9F6] mb-4">
              <div>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#C6A875]">
                  {activeItem.category}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl">{activeItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setFullscreenOpen(false)}
                aria-label="Close full-screen comparison"
                className="w-11 h-11 bg-[#FAF9F6] text-[#292720] hover:bg-[#E8DFD0] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ComparisonViewport
              item={activeItem}
              sliderPos={sliderPos}
              onChangePos={setSliderPos}
              tall
            />
          </div>
        </div>
      )}
    </section>
  );
};
