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
import { StudioImage } from './StudioImage';
import { useLanguage } from '../i18n/LanguageContext';

export const TrustReviewsInstagramSection: React.FC = React.memo(() => {
  const { t } = useLanguage();

  return (
    <>
      {/* SECTION 13 & 14: GOOGLE BUSINESS TRUST & AUTHENTIC REVIEWS */}
      <section
        id="reviews"
        className="cv-section bg-[#F1ECE3] text-[#292720] py-16 sm:py-24 lg:py-32 border-b border-[#292720]/10"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left: Google Business Profile Trust Card */}
            <div
              data-fx-surface="card"
              className="lg:col-span-7 min-w-0 bg-[#FAF9F6] border border-[#292720]/12 p-5 sm:p-10 flex flex-col justify-between"
            >
              <Reveal>
                <div>
                  <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#96836D] mb-4">
                    {t.trustReviews.eyebrow}
                  </p>
                  <h2 className="font-serif text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.12] text-[#292720] mb-6">
                    {t.trustReviews.title}
                  </h2>

                  {/* Five-Star Rating Strip */}
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4 pb-6 mb-6 border-b border-[#292720]/10">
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
                      {BUSINESS_CONFIG.googleReviewCount} {t.trustReviews.reviewsCountLabel}
                    </span>
                  </div>

                  {/* Verified Business Info Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 text-sm">
                    <div className="flex items-start gap-3 min-w-0">
                      <Phone className="w-4 h-4 text-[#96836D] shrink-0 mt-1" />
                      <div className="min-w-0">
                        <p className="text-[11px] tracking-[0.18em] uppercase text-[#96836D] mb-1">
                          {t.trustReviews.directPhoneLabel}
                        </p>
                        <a
                          href={BUSINESS_CONFIG.phoneTelHref}
                          className="font-medium text-[#292720] hover:text-[#96836D] transition-colors tabular-nums break-words inline-block"
                        >
                          {BUSINESS_CONFIG.phoneDisplay}{' '}
                          <span className="text-[#777268] font-normal">
                            ({BUSINESS_CONFIG.phoneInternational})
                          </span>
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-[#96836D] shrink-0 mt-1" />
                      <div>
                        <p className="text-[11px] tracking-[0.18em] uppercase text-[#96836D] mb-1">
                          {t.trustReviews.hoursLabel}
                        </p>
                        <p className="font-medium text-[#292720]">
                          {t.trustReviews.hoursValue}
                        </p>
                        <p className="text-xs text-[#777268]">
                          {t.trustReviews.hoursListingNote}
                        </p>
                      </div>
                    </div>

                    <div className="sm:col-span-2 flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[#96836D] shrink-0 mt-1" />
                      <div>
                        <p className="text-[11px] tracking-[0.18em] uppercase text-[#96836D] mb-1">
                          {t.trustReviews.addressLabel}
                        </p>
                        <p className="text-[#292720] leading-relaxed">
                          {BUSINESS_CONFIG.address}
                        </p>
                        <p className="text-xs text-[#777268] mt-1">
                          {t.trustReviews.plusCodeLabel} {BUSINESS_CONFIG.plusCode}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action CTAs */}
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-6 border-t border-[#292720]/10">
                  <a
                    href={BUSINESS_CONFIG.phoneTelHref}
                    className="w-full sm:w-auto min-h-[46px] px-6 py-3 bg-[#292720] hover:bg-[#96836D] text-[#FAF9F6] text-xs font-medium tracking-[0.18em] uppercase inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C6A875]" />
                    <span>{t.trustReviews.callNow}</span>
                  </a>

                  <a
                    href={BUSINESS_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-full sm:w-auto min-h-[46px] px-5 py-3 border border-[#292720]/25 hover:bg-[#292720] hover:text-[#FAF9F6] hover:border-[#292720] text-[#292720] text-xs font-medium tracking-[0.18em] uppercase inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#96836D] group-hover:text-[#C6A875] transition-colors" />
                    <span>{t.trustReviews.googleMaps}</span>
                  </a>

                  <a
                    href={BUSINESS_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-full sm:w-auto min-h-[46px] px-5 py-3 border border-[#292720]/25 hover:bg-[#292720] hover:text-[#FAF9F6] hover:border-[#292720] text-[#292720] text-xs font-medium tracking-[0.18em] uppercase inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#96836D] group-hover:text-[#C6A875] transition-colors" />
                    <span>{t.trustReviews.getDirections}</span>
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Right: Authenticity-First Client Reviews Panel */}
            <div
              data-fx-surface="card"
              className="lg:col-span-5 min-w-0 bg-[#292720] text-[#FAF9F6] p-5 sm:p-10 flex flex-col justify-between"
            >
              <Reveal delayMs={70}>
                <div>
                  <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#C6A875] mb-4">
                    {t.trustReviews.trustEyebrow}
                  </p>
                  <h2 className="font-serif text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.12] text-[#FAF9F6] mb-6">
                    {t.trustReviews.trustTitle}
                  </h2>

                  <p className="text-sm sm:text-[15px] text-[#E8DFD0]/85 leading-relaxed mb-8">
                    {t.trustReviews.trustDescription}
                  </p>

                  <div className="border-y border-[#FAF9F6]/15 py-6 mb-8">
                    <div className="flex items-baseline gap-3 mb-2">
                      <span className="font-serif text-5xl text-[#FAF9F6] tabular-nums">
                        {BUSINESS_CONFIG.googleRating}
                      </span>
                      <span className="text-sm text-[#C6A875]">
                        / {BUSINESS_CONFIG.googleRatingScale} {t.trustReviews.onGoogle}
                      </span>
                    </div>
                    <p className="text-xs tracking-[0.18em] uppercase text-[#E8DFD0]/70">
                      {t.trustReviews.basedOnReviews} ({BUSINESS_CONFIG.googleReviewCount})
                    </p>
                  </div>
                </div>

                <div>
                  <a
                    href={BUSINESS_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-full min-h-[48px] px-4 sm:px-6 py-3.5 bg-[#FAF9F6] hover:bg-[#C6A875] text-[#292720] text-[11px] sm:text-xs font-medium tracking-[0.14em] sm:tracking-[0.18em] uppercase inline-flex items-center justify-between gap-2 transition-colors"
                  >
                    <span>{t.trustReviews.viewGoogleProfile}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#96836D] group-hover:text-[#292720] shrink-0 transition-colors" />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 15: INSTAGRAM – VISUAL BRAND CONNECTION */}
      <section className="cv-section bg-[#FAF9F6] text-[#292720] py-16 sm:py-24 lg:py-32 border-b border-[#292720]/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div>
                <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#96836D] mb-4">
                  {t.trustReviews.instagramLabel} &nbsp;·&nbsp; {BUSINESS_CONFIG.instagramHandle}
                </p>
                <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.12] text-[#292720]">
                  {t.trustReviews.instagramTitle}
                </h2>
              </div>

              <div className="flex flex-col sm:items-start md:items-end gap-2">
                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
                  <a
                    href={BUSINESS_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto min-h-[46px] px-6 py-3 bg-[#292720] hover:bg-[#96836D] text-[#FAF9F6] text-xs font-medium tracking-[0.18em] uppercase inline-flex items-center justify-center gap-2.5 transition-colors whitespace-nowrap"
                  >
                    <Instagram className="w-4 h-4 text-[#C6A875]" />
                    <span>{t.trustReviews.followInstagram}</span>
                  </a>
                  <a
                    href={BUSINESS_CONFIG.founderInstagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.trustReviews.founderInstagramBtn} (${BUSINESS_CONFIG.founderInstagramHandle})`}
                    className="group w-full sm:w-auto min-h-[46px] px-5 py-3 border border-[#292720]/25 hover:bg-[#292720] hover:border-[#292720] text-[#292720] hover:text-[#FAF9F6] text-xs font-medium tracking-[0.14em] uppercase inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <Instagram className="w-3.5 h-3.5 text-[#96836D] group-hover:text-[#C6A875] shrink-0 transition-colors" />
                    <span>{t.trustReviews.founderInstagramBtn}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#96836D] group-hover:text-[#C6A875] shrink-0 transition-colors" />
                  </a>
                </div>
                <span className="text-[11px] text-[#777268]">
                  {t.trustReviews.instagramNote}
                </span>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {INSTAGRAM_FRAMES.map((frame, idx) => {
              const captionText = t.trustReviews.instagramCaptions[frame.id] ?? frame.caption;
              return (
                <Reveal key={frame.id} delayMs={idx * 55}>
                  <a
                    data-fx-surface="image"
                    href={BUSINESS_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${captionText} — ${BUSINESS_CONFIG.instagramHandle}`}
                    className="group relative aspect-[3/4] overflow-hidden bg-[#E8DFD0] block"
                  >
                    <StudioImage
                      asset={frame.image}
                      alt={frame.alt}
                      sizes="(min-width: 1024px) 16vw, (min-width: 640px) 32vw, 50vw"
                      className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                        frame.position ?? 'object-center'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#292720]/75 via-transparent to-transparent lg:bg-none lg:bg-[#292720]/0 lg:group-hover:bg-[#292720]/55 transition-colors duration-300 flex flex-col justify-between p-3 sm:p-4 opacity-100 lg:opacity-0 lg:group-hover:opacity-100">
                      <div className="self-end text-[#FAF9F6] bg-[#292720]/45 lg:bg-transparent p-1.5 lg:p-0">
                        <Instagram className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>
                      <p className="text-[11px] sm:text-xs text-[#FAF9F6] font-medium leading-snug line-clamp-2">
                        {captionText}
                      </p>
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
});

TrustReviewsInstagramSection.displayName = 'TrustReviewsInstagramSection';
