import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/business';
import { PROJECT_TYPES } from '../data/studioData';
import { Reveal } from './Reveal';
import { useLanguage } from '../i18n/LanguageContext';

interface ContactAndLocationSectionProps {
  preselectedProjectType?: string;
}

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  projectType: string;
  propertyLocation: string;
  budget: string;
  details: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

function mapExternalSelectionToProjectType(raw?: string): string {
  if (!raw) return PROJECT_TYPES[0];
  const lower = raw.toLowerCase();
  if (lower.includes('commercial')) return 'Commercial Interior';
  if (lower.includes('living')) return 'Living Room';
  if (lower.includes('bedroom')) return 'Bedroom';
  if (lower.includes('kitchen')) return 'Modular Kitchen';
  if (lower.includes('3d') || lower.includes('visual')) return '3D Visualization';
  if (lower.includes('residential')) return 'Residential Interior';
  if (lower.includes('execution') || lower.includes('space')) return 'Complete Interior Design';
  return 'Residential Interior';
}

export const ContactAndLocationSection: React.FC<ContactAndLocationSectionProps> = React.memo(
  ({ preselectedProjectType }) => {
    const { t } = useLanguage();
    const [values, setValues] = useState<FormValues>({
      fullName: '',
      phone: '',
      email: '',
      projectType: PROJECT_TYPES[0],
      propertyLocation: '',
      budget: '',
      details: '',
    });

    const [errors, setErrors] = useState<FormErrors>({});
    const [submittedValues, setSubmittedValues] = useState<FormValues | null>(null);
    const [copied, setCopied] = useState(false);
    const [mountMap, setMountMap] = useState(false);
    const mapContainerRef = useRef<HTMLDivElement | null>(null);

    // Defer Google Maps iframe load until user approaches contact section
    useEffect(() => {
      if (mountMap) return;
      const el = mapContainerRef.current;
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setMountMap(true);
            observer.disconnect();
          }
        },
        { rootMargin: '350px 0px' }
      );

      observer.observe(el);
      return () => observer.disconnect();
    }, [mountMap]);

    useEffect(() => {
      if (preselectedProjectType) {
        setValues((prev) => ({
          ...prev,
          projectType: mapExternalSelectionToProjectType(preselectedProjectType),
        }));
      }
    }, [preselectedProjectType]);

    const validate = useCallback(
      (form: FormValues): FormErrors => {
        const nextErrors: FormErrors = {};

        if (!form.fullName.trim() || form.fullName.trim().length < 2) {
          nextErrors.fullName = t.contact.errors.fullName;
        }

        const digitsOnly = form.phone.replace(/[^\d]/g, '');
        if (digitsOnly.length < 10 || digitsOnly.length > 13) {
          nextErrors.phone = t.contact.errors.phone;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
          nextErrors.email = t.contact.errors.email;
        }

        if (!form.projectType) {
          nextErrors.projectType = t.contact.errors.projectType;
        }

        if (!form.propertyLocation.trim()) {
          nextErrors.propertyLocation = t.contact.errors.propertyLocation;
        }

        if (!form.details.trim() || form.details.trim().length < 10) {
          nextErrors.details = t.contact.errors.details;
        }

        return nextErrors;
      },
      [t.contact.errors]
    );

    const handleChange = useCallback(
      (field: keyof FormValues, value: string) => {
        setValues((prev) => ({ ...prev, [field]: value }));
        setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
      },
      []
    );

    const handleSubmit = useCallback(
      (e: React.FormEvent) => {
        e.preventDefault();
        const validationErrors = validate(values);
        if (Object.keys(validationErrors).length > 0) {
          setErrors(validationErrors);
          return;
        }

        setSubmittedValues({ ...values });
        setCopied(false);
      },
      [validate, values]
    );

    const submittedMessage = useMemo(() => {
      if (!submittedValues) return null;
      const typeLabel =
        t.contact.projectTypeLabels[submittedValues.projectType] ?? submittedValues.projectType;
      const fields = t.contact.summaryFields;

      return [
        t.contact.summaryGreeting,
        '',
        `${fields.name}: ${submittedValues.fullName.trim()}`,
        `${fields.phone}: ${submittedValues.phone.trim()}`,
        `${fields.email}: ${submittedValues.email.trim()}`,
        `${fields.projectType}: ${typeLabel}`,
        `${fields.propertyLocation}: ${submittedValues.propertyLocation.trim()}`,
        submittedValues.budget.trim()
          ? `${fields.budget}: ${submittedValues.budget.trim()}`
          : null,
        `${fields.details}: ${submittedValues.details.trim()}`,
      ]
        .filter((line): line is string => line !== null)
        .join('\n');
    }, [submittedValues, t.contact]);

    const handleCopySummary = useCallback(async () => {
      if (!submittedMessage) return;
      try {
        await navigator.clipboard.writeText(submittedMessage);
        setCopied(true);
      } catch {
        setCopied(false);
      }
    }, [submittedMessage]);

    return (
      <section
        id="contact"
        className="cv-section bg-[#E8DFD0]/40 text-[#292720] py-16 sm:py-24 lg:py-36"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
          <Reveal>
            <div className="max-w-2xl mb-12 sm:mb-14">
              <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#96836D] mb-4">
                {t.contact.eyebrow}
              </p>
              <h2 className="font-serif text-[clamp(2rem,4vw,3.6rem)] leading-[1.1] text-[#292720] mb-5">
                {t.contact.title}
              </h2>
              <p className="text-sm sm:text-base text-[#777268] leading-relaxed">
                {t.contact.subtitle}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Verified Contact & Studio Location + Map */}
            <Reveal delayMs={70} className="lg:col-span-5 min-w-0 space-y-6 sm:space-y-8">
              <div
                data-fx-surface="card"
                className="bg-[#FAF9F6] border border-[#292720]/10 p-5 sm:p-8 space-y-6"
              >
                <div>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-2">
                    {t.contact.phoneSectionLabel}
                  </p>
                  <a
                    href={BUSINESS_CONFIG.phoneTelHref}
                    className="font-serif text-2xl sm:text-3xl text-[#292720] hover:text-[#96836D] transition-colors inline-flex items-center gap-3 tabular-nums"
                  >
                    <Phone className="w-5 h-5 text-[#C6A875] shrink-0" />
                    <span>{BUSINESS_CONFIG.phoneDisplay}</span>
                  </a>
                  <p className="text-xs text-[#777268] mt-1">
                    {t.contact.internationalLabel} {BUSINESS_CONFIG.phoneInternational}
                  </p>
                </div>

                <div className="border-t border-[#292720]/10 pt-5">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-2">
                    {t.contact.addressSectionLabel}
                  </p>
                  <p className="text-sm font-medium text-[#292720] mb-1">
                    {BUSINESS_CONFIG.fullName}
                  </p>
                  <p className="text-sm text-[#777268] leading-relaxed">
                    {BUSINESS_CONFIG.address}
                  </p>
                  <p className="text-xs text-[#96836D] mt-2">
                    {t.contact.plusCodeLabel} {BUSINESS_CONFIG.plusCodeShort} &nbsp;·&nbsp;{' '}
                    {t.contact.hoursShort}
                  </p>
                </div>

                <div className="border-t border-[#292720]/10 pt-5 flex flex-col sm:flex-row flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 bg-[#292720] hover:bg-[#96836D] text-[#FAF9F6] text-xs font-medium tracking-[0.18em] uppercase inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C6A875]" />
                    <span>{t.contact.whatsappChat}</span>
                  </a>

                  <a
                    href={BUSINESS_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-full sm:w-auto min-h-[44px] px-5 py-2.5 border border-[#292720]/20 hover:bg-[#292720] hover:text-[#FAF9F6] hover:border-[#292720] text-[#292720] text-xs font-medium tracking-[0.18em] uppercase inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-[#96836D] group-hover:text-[#C6A875] transition-colors" />
                    <span>{t.contact.instagram}</span>
                  </a>
                </div>
              </div>

              {/* Studio Location Map Section (Lazy-mounted on Viewport Approach) */}
              <div
                ref={mapContainerRef}
                className="bg-[#FAF9F6] border border-[#292720]/10 p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 mb-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#96836D]" />
                    <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#292720]">
                      {t.contact.mapStudioLabel}
                    </span>
                  </div>
                  <a
                    href={BUSINESS_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#96836D] hover:text-[#292720] inline-flex items-center gap-1"
                  >
                    <span>{t.contact.openMaps}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="aspect-[16/10] w-full overflow-hidden bg-[#E8DFD0] border border-[#292720]/10">
                  {mountMap ? (
                    <iframe
                      title="Jiya Interior Design Studio Location — Vavol, Gandhinagar"
                      src={BUSINESS_CONFIG.googleMapsEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full border-0"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center gap-3">
                      <MapPin className="w-5 h-5 text-[#96836D]" />
                      <p className="text-xs text-[#777268]">
                        {BUSINESS_CONFIG.address}
                      </p>
                      <button
                        type="button"
                        onClick={() => setMountMap(true)}
                        className="px-4 py-2 bg-[#292720] hover:bg-[#96836D] text-[#FAF9F6] text-[11px] tracking-[0.16em] uppercase transition-colors cursor-pointer"
                      >
                        {t.contact.loadMap}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>

            {/* Right: Validated Project Enquiry Form */}
            <Reveal delayMs={140} className="lg:col-span-7 min-w-0 bg-[#FAF9F6] border border-[#292720]/10 p-5 sm:p-10">
              {submittedMessage ? (
                <div role="status" className="space-y-6">
                  <div className="flex items-center gap-3 text-[#292720]">
                    <span className="w-10 h-10 bg-[#292720] text-[#C6A875] flex items-center justify-center shrink-0">
                      <Check className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D]">
                        {t.contact.summaryHeaderLabel}
                      </p>
                      <h3 className="font-serif text-2xl sm:text-3xl text-[#292720]">
                        {t.contact.summaryHeading}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-[#777268] leading-relaxed">
                    {t.contact.summaryIntroBeforePhone}{' '}
                    <a
                      href={BUSINESS_CONFIG.phoneTelHref}
                      className="underline text-[#292720] font-medium"
                    >
                      {BUSINESS_CONFIG.phoneDisplay}
                    </a>
                    .
                  </p>

                  <pre className="bg-[#F1ECE3] border border-[#292720]/10 p-4 sm:p-5 text-xs sm:text-sm text-[#292720] whitespace-pre-wrap break-words overflow-hidden font-sans leading-relaxed">
                    {submittedMessage}
                  </pre>

                  <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(submittedMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto min-h-[48px] px-6 sm:px-7 py-3 bg-[#292720] hover:bg-[#96836D] text-[#FAF9F6] text-xs font-medium tracking-[0.16em] sm:tracking-[0.18em] uppercase inline-flex items-center justify-center gap-2.5 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#C6A875] shrink-0" />
                      <span>{t.contact.sendWhatsappBtn}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="group w-full sm:w-auto min-h-[48px] px-5 py-3 border border-[#292720]/20 hover:bg-[#292720] hover:text-[#FAF9F6] hover:border-[#292720] text-[#292720] text-xs font-medium tracking-[0.18em] uppercase inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5 text-[#96836D] group-hover:text-[#C6A875] transition-colors" />
                      <span>{copied ? t.contact.copiedSummaryBtn : t.contact.copyDetailsBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmittedValues(null)}
                      className="w-full sm:w-auto min-h-[44px] px-4 py-3 text-xs font-medium tracking-[0.18em] uppercase text-[#777268] hover:text-[#292720] hover:bg-[#E8DFD0]/60 transition-colors cursor-pointer text-center"
                    >
                      {t.contact.editFormBtn}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#292720]/10">
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#292720]">
                      {t.contact.formTitle}
                    </h3>
                    <span className="text-[11px] tracking-[0.16em] uppercase text-[#777268]">
                      {t.contact.requiredNote}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="enquiry-full-name"
                        className="block text-[11px] font-medium tracking-[0.18em] uppercase text-[#292720] mb-2"
                      >
                        {t.contact.fullNameLabel} <span className="text-[#96836D]">*</span>
                      </label>
                      <input
                        id="enquiry-full-name"
                        type="text"
                        required
                        value={values.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        placeholder={t.contact.fullNamePlaceholder}
                        aria-invalid={Boolean(errors.fullName)}
                        className={`w-full min-h-[46px] px-4 py-2.5 bg-[#FAF9F6] border text-sm text-[#292720] placeholder:text-[#777268]/60 transition-colors ${
                          errors.fullName
                            ? 'border-red-700'
                            : 'border-[#292720]/20 focus:border-[#292720]'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-[11px] font-medium tracking-[0.18em] uppercase text-[#292720] mb-2"
                      >
                        {t.contact.phoneLabel} <span className="text-[#96836D]">*</span>
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        required
                        value={values.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder={t.contact.phonePlaceholder}
                        aria-invalid={Boolean(errors.phone)}
                        className={`w-full min-h-[46px] px-4 py-2.5 bg-[#FAF9F6] border text-sm text-[#292720] placeholder:text-[#777268]/60 transition-colors ${
                          errors.phone
                            ? 'border-red-700'
                            : 'border-[#292720]/20 focus:border-[#292720]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-[11px] font-medium tracking-[0.18em] uppercase text-[#292720] mb-2"
                      >
                        {t.contact.emailLabel} <span className="text-[#96836D]">*</span>
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        required
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder={t.contact.emailPlaceholder}
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full min-h-[46px] px-4 py-2.5 bg-[#FAF9F6] border text-sm text-[#292720] placeholder:text-[#777268]/60 transition-colors ${
                          errors.email
                            ? 'border-red-700'
                            : 'border-[#292720]/20 focus:border-[#292720]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-project-type"
                        className="block text-[11px] font-medium tracking-[0.18em] uppercase text-[#292720] mb-2"
                      >
                        {t.contact.projectTypeLabel} <span className="text-[#96836D]">*</span>
                      </label>
                      <select
                        id="enquiry-project-type"
                        required
                        value={values.projectType}
                        onChange={(e) => handleChange('projectType', e.target.value)}
                        aria-invalid={Boolean(errors.projectType)}
                        className="w-full min-h-[46px] px-4 py-2.5 bg-[#FAF9F6] border border-[#292720]/20 focus:border-[#292720] text-sm text-[#292720]"
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {t.contact.projectTypeLabels[type] ?? type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-location"
                        className="block text-[11px] font-medium tracking-[0.18em] uppercase text-[#292720] mb-2"
                      >
                        {t.contact.locationLabel} <span className="text-[#96836D]">*</span>
                      </label>
                      <input
                        id="enquiry-location"
                        type="text"
                        required
                        value={values.propertyLocation}
                        onChange={(e) => handleChange('propertyLocation', e.target.value)}
                        placeholder={t.contact.locationPlaceholder}
                        aria-invalid={Boolean(errors.propertyLocation)}
                        className={`w-full min-h-[46px] px-4 py-2.5 bg-[#FAF9F6] border text-sm text-[#292720] placeholder:text-[#777268]/60 transition-colors ${
                          errors.propertyLocation
                            ? 'border-red-700'
                            : 'border-[#292720]/20 focus:border-[#292720]'
                        }`}
                      />
                      {errors.propertyLocation && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.propertyLocation}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-budget"
                        className="block text-[11px] font-medium tracking-[0.18em] uppercase text-[#292720] mb-2"
                      >
                        {t.contact.budgetLabel}{' '}
                        <span className="text-[#777268] font-normal">
                          {t.contact.budgetOptional}
                        </span>
                      </label>
                      <input
                        id="enquiry-budget"
                        type="text"
                        value={values.budget}
                        onChange={(e) => handleChange('budget', e.target.value)}
                        placeholder={t.contact.budgetPlaceholder}
                        className="w-full min-h-[46px] px-4 py-2.5 bg-[#FAF9F6] border border-[#292720]/20 focus:border-[#292720] text-sm text-[#292720] placeholder:text-[#777268]/60"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-details"
                      className="block text-[11px] font-medium tracking-[0.18em] uppercase text-[#292720] mb-2"
                    >
                      {t.contact.detailsLabel} <span className="text-[#96836D]">*</span>
                    </label>
                    <textarea
                      id="enquiry-details"
                      rows={4}
                      required
                      value={values.details}
                      onChange={(e) => handleChange('details', e.target.value)}
                      placeholder={t.contact.detailsPlaceholder}
                      aria-invalid={Boolean(errors.details)}
                      className={`w-full px-4 py-3 bg-[#FAF9F6] border text-sm text-[#292720] placeholder:text-[#777268]/60 transition-colors resize-y ${
                        errors.details
                          ? 'border-red-700'
                          : 'border-[#292720]/20 focus:border-[#292720]'
                      }`}
                    />
                    {errors.details && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.details}</p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      className="w-full sm:w-auto min-h-[48px] px-6 sm:px-8 py-3.5 bg-[#292720] hover:bg-[#96836D] text-[#FAF9F6] text-[11px] sm:text-xs font-medium tracking-[0.16em] sm:tracking-[0.2em] uppercase transition-colors cursor-pointer text-center"
                    >
                      {t.contact.submitBtn}
                    </button>
                    <p className="text-xs text-[#777268]">
                      {t.contact.submitHintPrefix} {BUSINESS_CONFIG.phoneDisplay}.
                    </p>
                  </div>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    );
  }
);

ContactAndLocationSection.displayName = 'ContactAndLocationSection';
