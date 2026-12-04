import React from 'react';
import {
  ArrowUpRight,
  Clock,
  Instagram,
  MapPin,
  Navigation,
  Phone,
  Star,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { INSTAGRAM_FRAMES } from '../data/studioData';
import { Reveal } from './Reveal';

export const TrustReviewsInstagramSection: React.FC = () => {
  return (
    <>
      {/* SECTION 13 & 14: GOOGLE BUSINESS TRUST & AUTHENTIC REVIEWS */}
      <section
        id="reviews"
        className="bg-[#F1ECE3] text-[#292720] py-20 sm:py-28 lg:py-32 border-b border-[#292720]/10"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left: Google Business Profile Trust Card */}
            <div className="lg:col-span-7 bg-[#FAF9F6] border border-[#292720]/12 p-7 sm:p-10 flex flex-col justify-between">
              <Reveal>
                <div>
                  <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#96836D] mb-4">
                    Verified Studio Profile
                  </p>
                  <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] text-[#292720] mb-6">
                    Connect With Jiya Interior Design Studio.
                  </h2>

                  {/* Five-Star Rating Strip */}
                  <div className="flex flex-wrap items-center gap-4 pb-6 mb-6 border-b border-[#292720]/10">
                    <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                      {[0, 1, 2, 3, 4].map((star) => (
                        <Star
                          key={star}
                          className="w-4 h-4 fill-[#C6A875] text-[#C6A875]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="font-serif text-2xl text-[#292720] tabular-nums">
                      {BUSINESS_CONFIG.googleRating} / {BUSINESS_CONFIG.googleRatingScale}
                    </span>
                    <span className="text-xs tracking-[0.14em] uppercase text-[#777268]">
                      {BUSINESS_CONFIG.googleReviewCount} Google Reviews
                    </span>
                  </div>

                  {/* Verified Business Info Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 text-sm">
                    <div className="flex items-start gap-3">
                      <Phone className="w-4 h-4 text-[#96836D] shrink-0 mt-1" />
                      <div>
                        <p className="text-[11px] tracking-[0.18em] uppercase text-[#96836D] mb-1">
                          Direct Telephone
                        </p>
                        <a
                          href={BUSINESS_CONFIG.phoneTelHref}
                          className="font-medium text-[#292720] hover:text-[#96836D] transition-colors tabular-nums"
                        >
                          {BUSINESS_CONFIG.phoneDisplay} ({BUSINESS_CONFIG.phoneInternational})
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-[#96836D] shrink-0 mt-1" />
                      <div>
                        <p className="text-[11px] tracking-[0.18em] uppercase text-[#96836D] mb-1">
                          Business Hours
                        </p>
                        <p className="font-medium text-[#292720]">
                          {BUSINESS_CONFIG.businessHours}
                        </p>
                        <p className="text-xs text-[#777268]">
                          {BUSINESS_CONFIG.hoursListingNote}
                        </p>
                      </div>
                    </div>

                    <div className="sm:col-span-2 flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[#96836D] shrink-0 mt-1" />
                      <div>
                        <p className="text-[11px] tracking-[0.18em] uppercase text-[#96836D] mb-1">
                          Studio Address &amp; Plus Code
                        </p>
                        <p className="text-[#292720] leading-relaxed">
                          {BUSINESS_CONFIG.address}
                        </p>
                        <p className="text-xs text-[#777268] mt-1">
                          Google Plus Code: {BUSINESS_CONFIG.plusCode}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-[#292720]/10">
                  <a
                    href={BUSINESS_CONFIG.phoneTelHref}
                    className="min-h-[46px] px-6 py-3 bg-[#292720] hover:bg-[#96836D] text-[#FAF9F6] text-xs font-medium tracking-[0.18em] uppercase inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C6A875]" />
                    <span>Call Now</span>
                  </a>

                  <a
                    href={BUSINESS_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] px-5 py-3 border border-[#292720]/25 hover:border-[#292720] text-[#292720] text-xs font-medium tracking-[0.18em] uppercase inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#96836D]" />
                    <span>Google Maps</span>
                  </a>

                  <a
                    href={BUSINESS_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] px-5 py-3 border border-[#292720]/25 hover:border-[#292720] text-[#292720] text-xs font-medium tracking-[0.18em] uppercase inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#96836D]" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Right: Authenticity-First Client Reviews Panel */}
            <div className="lg:col-span-5 bg-[#292720] text-[#FAF9F6] p-7 sm:p-10 flex flex-col justify-between">
              <Reveal delayMs={80}>
                <div>
                  <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#C6A875] mb-4">
                    Client Trust
                  </p>
                  <h2 className="font-serif text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.12] text-[#FAF9F6] mb-6">
                    Client Experiences Matter.
                  </h2>

                  <p className="text-sm sm:text-[15px] text-[#E8DFD0]/85 leading-relaxed mb-8">
                    Every residential and commercial collaboration is built on trust, clear
                    communication, and spaces tailored for daily living. We showcase only authentic
                    client feedback directly through our verified Google Business listing.
                  </p>

                  <div className="border-y border-[#FAF9F6]/15 py-6 mb-8">
                    <div className="flex items-baseline gap-3 mb-2">
                      <span className="font-serif text-5xl text-[#FAF9F6] tabular-nums">
                        {BUSINESS_CONFIG.googleRating}
                      </span>
                      <span className="text-sm text-[#C6A875]">
                        / {BUSINESS_CONFIG.googleRatingScale} on Google
                      </span>
                    </div>
                    <p className="text-xs tracking-[0.18em] uppercase text-[#E8DFD0]/70">
                      Based on {BUSINESS_CONFIG.googleReviewCount} Verified Google Reviews
                    </p>
                  </div>
                </div>

                <div>
                  <a
                    href={BUSINESS_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[48px] px-6 py-3.5 bg-[#FAF9F6] hover:bg-[#E8DFD0] text-[#292720] text-xs font-medium tracking-[0.18em] uppercase inline-flex items-center justify-between transition-colors"
                  >
                    <span>View Google Business Profile</span>
                    <ArrowUpRight className="w-4 h-4 text-[#96836D]" />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 15: INSTAGRAM – VISUAL BRAND CONNECTION */}
      <section className="bg-[#FAF9F6] text-[#292720] py-20 sm:py-28 lg:py-32 border-b border-[#292720]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#96836D] mb-4">
                  Instagram &nbsp;·&nbsp; {BUSINESS_CONFIG.instagramHandle}
                </p>
                <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.25rem)] leading-[1.1] text-[#292720]">
                  A Glimpse Into Our Design World.
                </h2>
              </div>

              <div className="flex flex-col sm:items-end gap-2">
                <a
                  href={BUSINESS_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] px-6 py-3 bg-[#292720] hover:bg-[#96836D] text-[#FAF9F6] text-xs font-medium tracking-[0.18em] uppercase inline-flex items-center gap-2.5 transition-colors whitespace-nowrap"
                >
                  <Instagram className="w-4 h-4 text-[#C6A875]" />
                  <span>Follow on Instagram</span>
                </a>
                <span className="text-[11px] text-[#777268]">
                  Curated visual showcase — visit Instagram for latest studio posts
                </span>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {INSTAGRAM_FRAMES.map((frame) => (
              <a
                key={frame.id}
                href={BUSINESS_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${frame.caption} — Follow Jiya Interior Studio on Instagram`}
                className="group relative aspect-[3/4] overflow-hidden bg-[#E8DFD0] block"
              >
                <img
                  src={frame.image}
                  alt={frame.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    frame.position ?? 'object-center'
                  }`}
                />
                <div className="absolute inset-0 bg-[#292720]/0 group-hover:bg-[#292720]/55 transition-colors duration-300 flex flex-col justify-between p-4 opacity-0 group-hover:opacity-100">
                  <div className="self-end text-[#FAF9F6]">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <p className="text-xs text-[#FAF9F6] font-medium leading-snug">
                    {frame.caption}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
