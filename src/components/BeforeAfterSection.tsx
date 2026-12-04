import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MoveHorizontal, Maximize2, X, Check } from 'lucide-react';
import { TRANSFORMATIONS, type TransformationItem } from '../data/studioData';
import { Reveal } from './Reveal';
import { StudioImage } from './StudioImage';
import { useLanguage } from '../i18n/LanguageContext';

interface ComparisonViewportProps {
  item: TransformationItem;
  translatedTitle: string;
  beforeLabel: string;
  afterLabel: string;
  beforeWord: string;
  afterWord: string;
  initialPos?: number;
  readoutRef?: React.RefObject<HTMLSpanElement | null>;
  tall?: boolean;
}

const ComparisonViewport: React.FC<ComparisonViewportProps> = React.memo(
  ({
    item,
    translatedTitle,
    beforeLabel,
    afterLabel,
    beforeWord,
    afterWord,
    initialPos = 50,
    readoutRef,
    tall = false,
  }) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const clipLayerRef = useRef<HTMLDivElement | null>(null);
    const dividerRef = useRef<HTMLDivElement | null>(null);
    const draggingRef = useRef(false);
    const posRef = useRef(initialPos);
    const rafRef = useRef(0);

    const applyVisualPosition = useCallback(
      (pct: number) => {
        const clamped = Math.max(6, Math.min(94, pct));
        posRef.current = clamped;

        if (clipLayerRef.current) {
          clipLayerRef.current.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
        }
        if (dividerRef.current) {
          dividerRef.current.style.left = `${clamped}%`;
        }
        if (containerRef.current) {
          containerRef.current.setAttribute('aria-valuenow', String(Math.round(clamped)));
        }
        if (readoutRef?.current) {
          const beforePct = Math.round(clamped);
          readoutRef.current.textContent = `${beforePct}% ${beforeWord} / ${100 - beforePct}% ${afterWord}`;
        }
      },
      [readoutRef, beforeWord, afterWord]
    );

    useEffect(() => {
      applyVisualPosition(initialPos);
    }, [item.id, initialPos, applyVisualPosition]);

    useEffect(() => {
      return () => {
        if (rafRef.current !== 0) window.cancelAnimationFrame(rafRef.current);
      };
    }, []);

    const scheduleFromClientX = useCallback(
      (clientX: number) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect || rect.width === 0) return;
        const pct = ((clientX - rect.left) / rect.width) * 100;
        if (rafRef.current !== 0) window.cancelAnimationFrame(rafRef.current);
        rafRef.current = window.requestAnimationFrame(() => {
          rafRef.current = 0;
          applyVisualPosition(pct);
        });
      },
      [applyVisualPosition]
    );

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      draggingRef.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      scheduleFromClientX(e.clientX);
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!draggingRef.current) return;
      scheduleFromClientX(e.clientX);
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
        applyVisualPosition(posRef.current - 4);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        applyVisualPosition(posRef.current + 4);
      }
    };

    return (
      <div
        ref={containerRef}
        data-fx-ignore
        role="slider"
        tabIndex={0}
        aria-label={`${beforeWord} / ${afterWord} — ${translatedTitle}`}
        aria-valuemin={6}
        aria-valuemax={94}
        aria-valuenow={Math.round(initialPos)}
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
        <div className="absolute inset-0 pointer-events-none">
          <StudioImage
            asset={item.afterImage}
            alt={`${translatedTitle} — ${afterLabel}`}
            draggable={false}
            sizes={tall ? '95vw' : '(min-width: 1024px) 62vw, 100vw'}
            className="w-full h-full object-cover"
          />
        </div>

        {/* BEFORE LAYER (Zero-Re-Render Direct Clip-Path) */}
        <div
          ref={clipLayerRef}
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none will-change-[clip-path]"
          style={{ clipPath: `inset(0 ${100 - initialPos}% 0 0)` }}
        >
          <StudioImage
            asset={item.beforeImage}
            alt={`${translatedTitle} — ${beforeLabel}`}
            draggable={false}
            sizes={tall ? '95vw' : '(min-width: 1024px) 62vw, 100vw'}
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
        <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 z-10 pointer-events-none max-w-[44%] truncate bg-[#292720]/85 text-[#FAF9F6] px-2.5 sm:px-3 py-1 sm:py-1.5 text-[9px] sm:text-[11px] font-medium tracking-[0.16em] sm:tracking-[0.2em] uppercase">
          {beforeLabel}
        </div>
        <div className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 z-10 pointer-events-none max-w-[44%] truncate bg-[#FAF9F6]/90 text-[#292720] px-2.5 sm:px-3 py-1 sm:py-1.5 text-[9px] sm:text-[11px] font-medium tracking-[0.16em] sm:tracking-[0.2em] uppercase">
          {afterLabel}
        </div>

        {/* Draggable Vertical Divider */}
        <div
          ref={dividerRef}
          aria-hidden="true"
          className="absolute top-0 bottom-0 z-20 w-[2px] bg-[#FAF9F6] shadow-[0_0_14px_rgba(0,0,0,0.45)] pointer-events-none will-change-[left]"
          style={{ left: `${initialPos}%`, transform: 'translateX(-50%)' }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FAF9F6] text-[#292720] border border-[#C6A875] shadow-md flex items-center justify-center">
            <MoveHorizontal className="w-4 h-4 text-[#292720]" />
          </div>
        </div>
      </div>
    );
  }
);

ComparisonViewport.displayName = 'ComparisonViewport';

export const BeforeAfterSection: React.FC = React.memo(() => {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>(TRANSFORMATIONS[0].id);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const readoutRef = useRef<HTMLSpanElement | null>(null);

  const activeItem = useMemo(
    () => TRANSFORMATIONS.find((item) => item.id === selectedId) ?? TRANSFORMATIONS[0],
    [selectedId]
  );

  const activeCopy = t.beforeAfter.items[activeItem.id];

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
      className="cv-section bg-[#E8DFD0]/45 text-[#292720] py-16 sm:py-24 lg:py-36 border-b border-[#292720]/10"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#96836D] mb-4">
                {t.beforeAfter.eyebrow}
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.12] text-[#292720] mb-4">
                {t.beforeAfter.title}
              </h2>
              <p className="text-sm sm:text-base text-[#777268] max-w-2xl leading-relaxed">
                {t.beforeAfter.intro}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setFullscreenOpen(true)}
              className="group w-full sm:w-auto min-h-[44px] self-start lg:self-end px-5 py-2.5 bg-[#FAF9F6] border border-[#292720]/20 hover:bg-[#292720] hover:text-[#FAF9F6] hover:border-[#292720] text-[#292720] text-xs font-medium tracking-[0.18em] uppercase inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Maximize2 className="w-3.5 h-3.5 text-[#96836D] group-hover:text-[#C6A875] transition-colors" />
              <span>{t.beforeAfter.fullscreenBtn}</span>
            </button>
          </div>
        </Reveal>

        {/* Category Selector Tabs */}
        <div
          role="tablist"
          aria-label="Transformation Categories"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-[#292720]/12"
        >
          {TRANSFORMATIONS.map((item) => {
            const isSelected = item.id === activeItem.id;
            const copy = t.beforeAfter.items[item.id];
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`min-h-[42px] px-4 py-2 text-[11px] font-medium tracking-[0.18em] uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#292720] text-[#FAF9F6] hover:bg-[#96836D]'
                    : 'bg-[#FAF9F6]/80 text-[#777268] hover:text-[#292720] hover:bg-[#E8DFD0]'
                }`}
              >
                {copy?.category ?? item.category}
              </button>
            );
          })}
        </div>

        {/* Comparison Viewport + Editorial Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <Reveal delayMs={70} className="lg:col-span-8 bg-[#FAF9F6] p-2.5 sm:p-3 border border-[#292720]/10">
            <ComparisonViewport
              item={activeItem}
              translatedTitle={activeCopy?.title ?? activeItem.title}
              beforeLabel={activeCopy?.beforeLabel ?? activeItem.beforeLabel}
              afterLabel={activeCopy?.afterLabel ?? activeItem.afterLabel}
              beforeWord={t.beforeAfter.beforeWord}
              afterWord={t.beforeAfter.afterWord}
              initialPos={50}
              readoutRef={readoutRef}
            />
          </Reveal>

          <Reveal delayMs={140} className="lg:col-span-4">
            <div
              data-fx-surface="card"
              className="bg-[#FAF9F6] border border-[#292720]/10 p-6 sm:p-8"
            >
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-2">
                {activeCopy?.subtitle ?? activeItem.subtitle}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#292720] leading-snug mb-4">
                {activeCopy?.title ?? activeItem.title}
              </h3>
              <p className="text-sm text-[#777268] leading-relaxed mb-6">
                {activeCopy?.description ?? activeItem.description}
              </p>

              <div className="border-t border-[#292720]/10 pt-5 mb-6">
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-3">
                  {t.beforeAfter.highlightsHeading}
                </p>
                <ul className="space-y-2.5">
                  {(activeCopy?.keyChanges ?? activeItem.keyChanges).map((change) => (
                    <li key={change} className="flex items-start gap-2.5 text-sm text-[#292720]/85">
                      <Check className="w-4 h-4 text-[#C6A875] shrink-0 mt-0.5" />
                      <span>{change}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#777268] pt-4 border-t border-[#292720]/10">
                <span>{t.beforeAfter.sliderPositionLabel}</span>
                <span
                  ref={readoutRef}
                  className="font-medium text-[#292720] tabular-nums"
                >
                  50% {t.beforeAfter.beforeWord} / 50% {t.beforeAfter.afterWord}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Full-Screen Transformation Comparison Modal */}
      {fullscreenOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCopy?.title ?? activeItem.title}
          className="fixed inset-0 z-[60] bg-[#292720]/95 overflow-y-auto flex flex-col justify-center p-3 sm:p-8"
          onClick={() => setFullscreenOpen(false)}
        >
          <div className="w-full max-w-6xl mx-auto my-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between gap-4 text-[#FAF9F6] mb-4">
              <div className="min-w-0">
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#C6A875]">
                  {activeCopy?.category ?? activeItem.category}
                </p>
                <h3 className="font-serif text-xl sm:text-3xl truncate">
                  {activeCopy?.title ?? activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setFullscreenOpen(false)}
                aria-label={t.beforeAfter.closeFullscreenAria}
                className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 bg-[#FAF9F6] text-[#292720] hover:bg-[#C6A875] transition-colors flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ComparisonViewport
              item={activeItem}
              translatedTitle={activeCopy?.title ?? activeItem.title}
              beforeLabel={activeCopy?.beforeLabel ?? activeItem.beforeLabel}
              afterLabel={activeCopy?.afterLabel ?? activeItem.afterLabel}
              beforeWord={t.beforeAfter.beforeWord}
              afterWord={t.beforeAfter.afterWord}
              initialPos={50}
              tall
            />
          </div>
        </div>
      )}
    </section>
  );
});

BeforeAfterSection.displayName = 'BeforeAfterSection';
