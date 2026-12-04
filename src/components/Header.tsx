import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { LanguageSelector } from './LanguageSelector';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/business';
import { useLanguage } from '../i18n/LanguageContext';

const NAV_ITEMS = [
  { id: 'home', href: '#home' },
  { id: 'about', href: '#about' },
  { id: 'services', href: '#services' },
  { id: 'portfolio', href: '#portfolio' },
  { id: 'process', href: '#process' },
  { id: 'reviews', href: '#reviews' },
  { id: 'contact', href: '#contact' },
] as const;

export const Header: React.FC = React.memo(() => {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  // Zero-listener scroll detection via 48px sentinel IntersectionObserver
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setScrolled(!entry.isIntersecting);
        }
      },
      { threshold: 0 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // Section spy
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      setMobileOpen(false);
      const id = href.replace('#', '');
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    []
  );

  return (
    <>
      {/* 48px invisible top sentinel for scroll-state IntersectionObserver */}
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="absolute top-0 left-0 w-px h-12 pointer-events-none"
      />

      <header
        className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,padding] duration-300 ${
          scrolled
            ? 'bg-[#FAF9F6]/[0.97] border-b border-[#292720]/10 py-3.5 shadow-[0_1px_12px_rgba(41,39,32,0.04)]'
            : 'bg-gradient-to-b from-[#292720]/65 via-[#292720]/25 to-transparent border-b border-white/10 py-5'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-3.5 sm:px-8 lg:px-8 xl:px-12 flex items-center justify-between gap-2 sm:gap-4 xl:gap-6">
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            aria-label={t.nav.homeLinkAria}
            className="shrink-0 min-w-0 focus-visible:outline-2"
          >
            <BrandMark tone={scrolled ? 'dark' : 'light'} size="sm" />
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-3 xl:gap-5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`relative py-1 text-[10.5px] xl:text-[11px] font-medium tracking-[0.12em] xl:tracking-[0.16em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    scrolled
                      ? isActive
                        ? 'text-[#292720]'
                        : 'text-[#777268] hover:text-[#292720]'
                      : isActive
                        ? 'text-[#FAF9F6]'
                        : 'text-[#FAF9F6]/80 hover:text-[#FAF9F6]'
                  }`}
                >
                  {t.nav[item.id]}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#C6A875] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <LanguageSelector tone={scrolled ? 'dark' : 'light'} compact />

            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className={`hidden lg:inline-flex items-center justify-center px-3.5 xl:px-5 py-2 xl:py-2.5 text-[10px] xl:text-[11px] font-medium tracking-[0.14em] xl:tracking-[0.18em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                scrolled
                  ? 'bg-[#292720] text-[#FAF9F6] hover:bg-[#96836D]'
                  : 'bg-[#FAF9F6] text-[#292720] hover:bg-[#E8DFD0]'
              }`}
            >
              {t.nav.letsTalk}
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
              aria-expanded={mobileOpen}
              className={`lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 transition-colors ${
                scrolled
                  ? 'text-[#292720] hover:bg-[#E8DFD0]/60'
                  : 'text-[#FAF9F6] hover:bg-white/10'
              }`}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Spacious Mobile Navigation Overlay */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-40 bg-[#FAF9F6] text-[#292720] flex flex-col justify-between pt-24 pb-8 px-6 sm:px-10 overflow-y-auto lg:hidden"
        >
          <nav aria-label="Mobile Menu" className="flex flex-col divide-y divide-[#292720]/10">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="flex items-center justify-between py-4 min-h-[52px] group"
              >
                <span className="font-serif text-2xl sm:text-3xl tracking-wide text-[#292720] group-hover:text-[#96836D] transition-colors">
                  {t.nav.mobileLabels[item.id]}
                </span>
                <span className="text-xs font-medium tracking-[0.2em] text-[#96836D] tabular-nums">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="pt-8 mt-6 border-t border-[#292720]/15 flex flex-col gap-4">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="w-full min-h-[48px] inline-flex items-center justify-center bg-[#292720] text-[#FAF9F6] text-xs font-medium tracking-[0.22em] uppercase"
            >
              {t.nav.letsTalk}
            </a>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              <a
                href={BUSINESS_CONFIG.phoneTelHref}
                className="min-h-[44px] px-2 inline-flex items-center justify-center gap-1.5 sm:gap-2 border border-[#292720]/20 text-[11px] sm:text-xs font-medium tracking-[0.08em] sm:tracking-[0.14em] text-[#292720] whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-[#96836D] shrink-0" />
                <span>{BUSINESS_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-2 inline-flex items-center justify-center gap-1.5 border border-[#292720]/20 text-[11px] sm:text-xs font-medium tracking-[0.08em] sm:tracking-[0.14em] text-[#292720] whitespace-nowrap"
              >
                <span>{t.nav.whatsapp}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#96836D] shrink-0" />
              </a>
            </div>

            <p className="text-xs text-[#777268] leading-relaxed">
              {BUSINESS_CONFIG.address}
            </p>
          </div>
        </div>
      )}
    </>
  );
});

Header.displayName = 'Header';
