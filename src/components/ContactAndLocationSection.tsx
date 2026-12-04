import React, { useEffect, useState } from 'react';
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

export const ContactAndLocationSection: React.FC<ContactAndLocationSectionProps> = ({
  preselectedProjectType,
}) => {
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
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedProjectType) {
      setValues((prev) => ({
        ...prev,
        projectType: mapExternalSelectionToProjectType(preselectedProjectType),
      }));
    }
  }, [preselectedProjectType]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const digitsOnly = form.phone.replace(/[^\d]/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number (or with +91).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!form.projectType) {
      nextErrors.projectType = 'Please select a project type.';
    }

    if (!form.propertyLocation.trim()) {
      nextErrors.propertyLocation = 'Please enter your property city or locality.';
    }

    if (!form.details.trim() || form.details.trim().length < 10) {
      nextErrors.details = 'Please share a brief overview of your space (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleChange = (
    field: keyof FormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const summaryLines = [
      'Hello Jiya Interior Studio, I would like to discuss an interior design project.',
      '',
      `Name: ${values.fullName.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Email: ${values.email.trim()}`,
      `Project Type: ${values.projectType}`,
      `Property Location: ${values.propertyLocation.trim()}`,
      values.budget.trim() ? `Approximate Budget: ${values.budget.trim()}` : null,
      `Project Details: ${values.details.trim()}`,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    setSubmittedMessage(summaryLines);
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#E8DFD0]/40 text-[#292720] py-20 sm:py-28 lg:py-36"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="max-w-2xl mb-14">
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#96836D] mb-4">
              Begin A Conversation
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.08] text-[#292720] mb-5">
              Let&apos;s Create Something Beautiful Together.
            </h2>
            <p className="text-base text-[#777268] leading-relaxed">
              Have a vision for your space? Let&apos;s discuss your ideas and explore how thoughtful
              interior design can bring them to life.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Verified Contact & Studio Location + Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#FAF9F6] border border-[#292720]/10 p-7 sm:p-8 space-y-6">
              <div>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-2">
                  Telephone &amp; WhatsApp
                </p>
                <a
                  href={BUSINESS_CONFIG.phoneTelHref}
                  className="font-serif text-3xl text-[#292720] hover:text-[#96836D] transition-colors inline-flex items-center gap-3 tabular-nums"
                >
                  <Phone className="w-5 h-5 text-[#C6A875]" />
                  <span>{BUSINESS_CONFIG.phoneDisplay}</span>
                </a>
                <p className="text-xs text-[#777268] mt-1">
                  International: {BUSINESS_CONFIG.phoneInternational}
                </p>
              </div>

              <div className="border-t border-[#292720]/10 pt-5">
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D] mb-2">
                  Studio Address
                </p>
                <p className="text-sm font-medium text-[#292720] mb-1">
                  {BUSINESS_CONFIG.fullName}
                </p>
                <p className="text-sm text-[#777268] leading-relaxed">
                  {BUSINESS_CONFIG.address}
                </p>
                <p className="text-xs text-[#96836D] mt-2">
                  Plus Code: {BUSINESS_CONFIG.plusCodeShort} &nbsp;·&nbsp; {BUSINESS_CONFIG.businessHours}
                </p>
              </div>

              <div className="border-t border-[#292720]/10 pt-5 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-5 py-2.5 bg-[#292720] hover:bg-[#96836D] text-[#FAF9F6] text-xs font-medium tracking-[0.18em] uppercase inline-flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C6A875]" />
                  <span>WhatsApp Chat</span>
                </a>

                <a
                  href={BUSINESS_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-5 py-2.5 border border-[#292720]/20 hover:border-[#292720] text-[#292720] text-xs font-medium tracking-[0.18em] uppercase inline-flex items-center gap-2 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#96836D]" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>

            {/* Studio Location Map Section */}
            <div className="bg-[#FAF9F6] border border-[#292720]/10 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-4 mb-3">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#96836D]" />
                  <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#292720]">
                    Vavol, Gandhinagar Studio
                  </span>
                </div>
                <a
                  href={BUSINESS_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#96836D] hover:text-[#292720] inline-flex items-center gap-1"
                >
                  <span>Open Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="aspect-[16/10] w-full overflow-hidden bg-[#E8DFD0] border border-[#292720]/10">
                <iframe
                  title="Jiya Interior Design Studio Location — Vavol, Gandhinagar"
                  src={BUSINESS_CONFIG.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </div>

          {/* Right: Validated Project Enquiry Form */}
          <div className="lg:col-span-7 bg-[#FAF9F6] border border-[#292720]/10 p-7 sm:p-10">
            {submittedMessage ? (
              <div role="status" className="space-y-6">
                <div className="flex items-center gap-3 text-[#292720]">
                  <span className="w-10 h-10 bg-[#292720] text-[#C6A875] flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#96836D]">
                      Enquiry Ready to Send
                    </p>
                    <h3 className="font-serif text-3xl text-[#292720]">
                      Connect Directly via WhatsApp
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-[#777268] leading-relaxed">
                  Your project details have been validated and formatted below. Send this enquiry
                  directly to Jiya Interior Design Studio on WhatsApp for the fastest personal
                  response, or call us at{' '}
                  <a
                    href={BUSINESS_CONFIG.phoneTelHref}
                    className="underline text-[#292720] font-medium"
                  >
                    {BUSINESS_CONFIG.phoneDisplay}
                  </a>
                  .
                </p>

                <pre className="bg-[#F1ECE3] border border-[#292720]/10 p-5 text-xs sm:text-sm text-[#292720] whitespace-pre-wrap font-sans leading-relaxed">
                  {submittedMessage}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(submittedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] px-7 py-3 bg-[#292720] hover:bg-[#96836D] text-[#FAF9F6] text-xs font-medium tracking-[0.18em] uppercase inline-flex items-center gap-2.5 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C6A875]" />
                    <span>Send Enquiry on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="min-h-[48px] px-5 py-3 border border-[#292720]/20 hover:border-[#292720] text-[#292720] text-xs font-medium tracking-[0.18em] uppercase inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5 text-[#96836D]" />
                    <span>{copied ? 'Copied Summary' : 'Copy Details'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedMessage(null)}
                    className="min-h-[48px] px-4 py-3 text-xs font-medium tracking-[0.18em] uppercase text-[#777268] hover:text-[#292720] cursor-pointer"
                  >
                    Edit Form
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#292720]/10">
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#292720]">
                    Project Enquiry Form
                  </h3>
                  <span className="text-[11px] tracking-[0.16em] uppercase text-[#777268]">
                    * Required
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="enquiry-full-name"
                      className="block text-[11px] font-medium tracking-[0.18em] uppercase text-[#292720] mb-2"
                    >
                      Full Name <span className="text-[#96836D]">*</span>
                    </label>
                    <input
                      id="enquiry-full-name"
                      type="text"
                      required
                      value={values.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      placeholder="Your full name"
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
                      Phone Number <span className="text-[#96836D]">*</span>
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      required
                      value={values.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+91 98XXXXXXXX"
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
                      Email Address <span className="text-[#96836D]">*</span>
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      required
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="name@example.com"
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
                      Project Type <span className="text-[#96836D]">*</span>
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
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-location"
                      className="block text-[11px] font-medium tracking-[0.18em] uppercase text-[#292720] mb-2"
                    >
                      Property Location <span className="text-[#96836D]">*</span>
                    </label>
                    <input
                      id="enquiry-location"
                      type="text"
                      required
                      value={values.propertyLocation}
                      onChange={(e) => handleChange('propertyLocation', e.target.value)}
                      placeholder="e.g., Vavol, Gandhinagar"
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
                      Approximate Budget <span className="text-[#777268] font-normal">(Optional)</span>
                    </label>
                    <input
                      id="enquiry-budget"
                      type="text"
                      value={values.budget}
                      onChange={(e) => handleChange('budget', e.target.value)}
                      placeholder="Optional budget range"
                      className="w-full min-h-[46px] px-4 py-2.5 bg-[#FAF9F6] border border-[#292720]/20 focus:border-[#292720] text-sm text-[#292720] placeholder:text-[#777268]/60"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-details"
                    className="block text-[11px] font-medium tracking-[0.18em] uppercase text-[#292720] mb-2"
                  >
                    Project Details <span className="text-[#96836D]">*</span>
                  </label>
                  <textarea
                    id="enquiry-details"
                    rows={4}
                    required
                    value={values.details}
                    onChange={(e) => handleChange('details', e.target.value)}
                    placeholder="Share room requirements, approximate area, or timeline expectations..."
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
                    className="min-h-[48px] px-8 py-3.5 bg-[#292720] hover:bg-[#96836D] text-[#FAF9F6] text-xs font-medium tracking-[0.2em] uppercase transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Prepare WhatsApp Enquiry
                  </button>
                  <p className="text-xs text-[#777268]">
                    Your details prepare a direct WhatsApp message to {BUSINESS_CONFIG.phoneDisplay}.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
