import React, { useCallback } from 'react';
import { ArrowUpRight, Instagram, MapPin, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { Reveal } from './Reveal';
import { BUSINESS_CONFIG } from '../config/business';
import { useLanguage } from '../i18n/LanguageContext';

const QUICK_LINK_KEYS = [
  { key: 'home', href: '#home' },
  { key: 'about', href: '#about' },
  { key: 'services', href: '#services' },
  { key: 'portfolio', href: '#portfolio' },
  { key: 'process', href: '#process' },
  { key: 'contact', href: '#contact' },
] as const;

export const Footer: React.FC = React.memo(() => {
  const { t } = useLanguage();

  const scrollTo = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      const id = href.replace('#', '');
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    []
  );

  return (
    <footer className="cv-section-compact bg-[#292720] text-[#FAF9F6] pt-16 sm:pt-20 pb-24 sm:pb-20 lg:pb-16 border-t border-[#FAF9F6]/10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 sm:pb-14 border-b border-[#FAF9F6]/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandMark tone="light" size="md" />
            <p className="text-sm text-[#E8DFD0]/75 leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>
            <p className="text-xs tracking-[0.12em] uppercase text-[#C6A875]">
              {t.footer.foundedByLabel}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#C6A875] mb-4">
              {t.footer.quickLinksHeading}
            </p>
            <ul className="space-y-2.5 text-sm text-[#E8DFD0]/80">
              {QUICK_LINK_KEYS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollTo(e, link.href)}
                    className="hover:text-[#FAF9F6] transition-colors"
                  >
                    {t.footer.quickLinks[link.key]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#C6A875] mb-4">
              {t.footer.servicesHeading}
            </p>
            <ul className="space-y-2.5 text-sm text-[#E8DFD0]/80">
              {t.footer.serviceLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    onClick={(e) => scrollTo(e, '#services')}
                    className="hover:text-[#FAF9F6] transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#C6A875] mb-4">
                {t.footer.contactHeading}
              </p>
              <ul className="space-y-3 text-sm text-[#E8DFD0]/85">
                <li>
                  <a
                    href={BUSINESS_CONFIG.phoneTelHref}
                    className="inline-flex items-center gap-2.5 hover:text-[#FAF9F6] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#C6A875]" />
                    <span>{BUSINESS_CONFIG.phoneDisplay}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5 text-[#E8DFD0]/75">
                  <MapPin className="w-4 h-4 text-[#C6A875] shrink-0 mt-0.5" />
                  <span>{BUSINESS_CONFIG.shortLocation}</span>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#C6A875] mb-3">
                {t.footer.socialHeading}
              </p>
              <div className="flex flex-col items-start gap-2.5">
                <a
                  href={BUSINESS_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#E8DFD0]/85 hover:text-[#FAF9F6] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#C6A875] shrink-0" />
                  <span>{t.footer.instagramLink}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
                <a
                  href={BUSINESS_CONFIG.founderInstagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#E8DFD0]/85 hover:text-[#FAF9F6] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#C6A875] shrink-0" />
                  <span>{t.footer.founderInstagramLink}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>
        </Reveal>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#E8DFD0]/60">
          <p>
            &copy; {BUSINESS_CONFIG.copyrightYear} {BUSINESS_CONFIG.fullName}.{' '}
            {t.footer.rightsReservedSuffix}
          </p>
          <p className="tracking-[0.14em] uppercase">{t.footer.locationFooter}</p>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';
