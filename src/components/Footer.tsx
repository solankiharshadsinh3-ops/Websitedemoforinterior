import React from 'react';
import { ArrowUpRight, Instagram, MapPin, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { BUSINESS_CONFIG } from '../config/business';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Our Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

const SERVICE_LINKS = [
  'Residential Interiors',
  'Commercial Interiors',
  'Modular Kitchens',
  'Bedroom Design',
  '3D Visualization',
  'Space Planning',
];

export const Footer: React.FC = () => {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#292720] text-[#FAF9F6] pt-16 sm:pt-20 pb-24 sm:pb-12 border-t border-[#FAF9F6]/10">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#FAF9F6]/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandMark tone="light" size="md" />
            <p className="text-sm text-[#E8DFD0]/75 leading-relaxed max-w-sm">
              Creating timeless spaces through thoughtful design and beautiful details.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#C6A875] mb-4">
              Quick Links
            </p>
            <ul className="space-y-2.5 text-sm text-[#E8DFD0]/80">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollTo(e, link.href)}
                    className="hover:text-[#FAF9F6] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#C6A875] mb-4">
              Our Services
            </p>
            <ul className="space-y-2.5 text-sm text-[#E8DFD0]/80">
              {SERVICE_LINKS.map((item) => (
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
                Contact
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
                Social
              </p>
              <a
                href={BUSINESS_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#E8DFD0]/85 hover:text-[#FAF9F6] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#C6A875]" />
                <span>Instagram</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#E8DFD0]/60">
          <p>&copy; {BUSINESS_CONFIG.copyrightYear} Jiya Interior Design Studio. All Rights Reserved.</p>
          <p className="tracking-[0.14em] uppercase">
            Gandhinagar &nbsp;·&nbsp; Gujarat, India
          </p>
        </div>
      </div>
    </footer>
  );
};
