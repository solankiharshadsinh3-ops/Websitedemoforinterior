import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { SupportedLanguage } from '../i18n/types';

interface LanguageSelectorProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
  fullWidth?: boolean;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = React.memo(
  ({ tone = 'dark', compact = false, fullWidth = false }) => {
    const { language, setLanguage, t, options } = useLanguage();
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement | null>(null);
    const buttonRef = useRef<HTMLButtonElement | null>(null);
    const listboxId = useId();

    const activeOption = options.find((opt) => opt.code === language) ?? options[0];

    const closeMenu = useCallback(() => {
      setOpen(false);
    }, []);

    useEffect(() => {
      if (!open) return;

      const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
        if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
          closeMenu();
        }
      };

      const handleEscape = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          closeMenu();
          buttonRef.current?.focus();
        }
      };

      document.addEventListener('mousedown', handleOutsideClick);
      document.addEventListener('touchstart', handleOutsideClick, { passive: true });
      window.addEventListener('keydown', handleEscape);

      return () => {
        document.removeEventListener('mousedown', handleOutsideClick);
        document.removeEventListener('touchstart', handleOutsideClick);
        window.removeEventListener('keydown', handleEscape);
      };
    }, [open, closeMenu]);

    const handleSelect = useCallback(
      (code: SupportedLanguage) => {
        setLanguage(code);
        setOpen(false);
        buttonRef.current?.focus();
      },
      [setLanguage]
    );

    const handleButtonKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        setOpen(true);
      }
    };

    const handleListKeyDown = (e: React.KeyboardEvent<HTMLUListElement>) => {
      const currentIdx = options.findIndex((o) => o.code === language);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const next = options[(currentIdx + 1) % options.length];
        if (next) setLanguage(next.code);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = options[(currentIdx - 1 + options.length) % options.length];
        if (prev) setLanguage(prev.code);
      } else if (e.key === 'Home') {
        e.preventDefault();
        setLanguage(options[0].code);
      } else if (e.key === 'End') {
        e.preventDefault();
        setLanguage(options[options.length - 1].code);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    const triggerClasses =
      tone === 'light'
        ? 'border-[#FAF9F6]/30 bg-[#292720]/30 text-[#FAF9F6] hover:bg-[#FAF9F6]/15 hover:border-[#C6A875]'
        : 'border-[#292720]/18 bg-[#FAF9F6] text-[#292720] hover:border-[#96836D] hover:bg-[#F1ECE3]/70';

    const iconAccent = tone === 'light' ? 'text-[#C6A875]' : 'text-[#96836D]';

    return (
      <div
        ref={rootRef}
        className={`relative shrink-0 ${fullWidth ? 'w-full' : ''}`}
      >
        <button
          ref={buttonRef}
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          onKeyDown={handleButtonKeyDown}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-label={t.nav.languageAria}
          className={`inline-flex items-center justify-between gap-1.5 border transition-colors duration-200 cursor-pointer whitespace-nowrap ${
            fullWidth
              ? 'w-full min-h-[44px] px-4 py-2.5 text-xs'
              : compact
                ? 'h-9 sm:h-10 px-2 sm:px-3 text-[11px]'
                : 'h-10 px-3 text-[11px]'
          } ${triggerClasses}`}
        >
          <span className="inline-flex items-center gap-1.5">
            <Globe className={`w-3.5 h-3.5 shrink-0 ${iconAccent}`} aria-hidden="true" />
            {compact && !fullWidth ? (
              <>
                <span className="sm:hidden font-medium tracking-[0.06em] preserve-tracking">
                  {activeOption.shortLabel}
                </span>
                <span className="hidden sm:inline font-medium tracking-[0.04em]">
                  {activeOption.nativeName}
                </span>
              </>
            ) : (
              <span className="font-medium tracking-[0.04em]">{activeOption.nativeName}</span>
            )}
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
              open ? 'rotate-180' : ''
            } ${iconAccent}`}
            aria-hidden="true"
          />
        </button>

        {open && (
          <ul
            id={listboxId}
            role="listbox"
            tabIndex={0}
            aria-label={t.nav.languageMenuAria}
            onKeyDown={handleListKeyDown}
            className={`absolute ${
              fullWidth ? 'left-0 right-0' : 'right-0 w-48'
            } top-full mt-2 z-[70] bg-[#FAF9F6] text-[#292720] border border-[#292720]/15 shadow-[0_14px_38px_rgba(41,39,32,0.16)] py-1.5 focus:outline-none`}
          >
            {options.map((option) => {
              const isSelected = option.code === language;
              return (
                <li
                  key={option.code}
                  role="option"
                  aria-selected={isSelected}
                  lang={option.code}
                  onClick={() => handleSelect(option.code)}
                  className={`flex items-center justify-between px-3.5 py-2.5 text-sm cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-[#F1ECE3] text-[#292720] font-medium'
                      : 'text-[#292720]/85 hover:bg-[#F1ECE3]/60 hover:text-[#292720]'
                  }`}
                >
                  <div className="flex flex-col leading-tight">
                    <span className="text-[13px]">{option.nativeName}</span>
                    {option.code !== 'en' && (
                      <span className="text-[10px] tracking-[0.1em] uppercase text-[#777268] mt-0.5 preserve-tracking">
                        {option.englishName}
                      </span>
                    )}
                  </div>
                  {isSelected && (
                    <Check className="w-4 h-4 text-[#96836D] shrink-0" aria-hidden="true" />
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    );
  }
);

LanguageSelector.displayName = 'LanguageSelector';
