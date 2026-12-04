import React, { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/business';

export const FloatingActions: React.FC = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Fixed Bottom-Left WhatsApp Button */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Jiya Interior Design Studio on WhatsApp"
        className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 min-h-[46px] px-4 sm:px-5 py-2.5 bg-[#292720] hover:bg-[#96836D] text-[#FAF9F6] border border-[#C6A875]/60 shadow-lg inline-flex items-center gap-2.5 transition-[transform,background-color] duration-200 hover:-translate-y-0.5"
      >
        <MessageCircle className="w-4 h-4 text-[#C6A875] shrink-0" />
        <span className="text-[11px] font-medium tracking-[0.18em] uppercase whitespace-nowrap">
          WhatsApp
        </span>
      </a>

      {/* Fixed Bottom-Right Back-To-Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-11 h-11 bg-[#FAF9F6]/95 hover:bg-[#292720] text-[#292720] hover:text-[#FAF9F6] border border-[#292720]/20 shadow-md flex items-center justify-center transition-[opacity,transform,background-color,color] duration-200 cursor-pointer ${
          showTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4" />
      </button>
    </>
  );
};
