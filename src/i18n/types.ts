import type { PortfolioCategory } from '../data/studioData';

export type SupportedLanguage = 'en' | 'gu' | 'hi';

export interface LanguageOption {
  code: SupportedLanguage;
  shortLabel: string;
  nativeName: string;
  englishName: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', shortLabel: 'EN', nativeName: 'English', englishName: 'English' },
  { code: 'gu', shortLabel: 'ગુ', nativeName: 'ગુજરાતી', englishName: 'Gujarati' },
  { code: 'hi', shortLabel: 'हि', nativeName: 'हिन्दी', englishName: 'Hindi' },
];

export interface TranslationDictionary {
  meta: {
    documentTitle: string;
  };
  nav: {
    home: string;
    about: string;
    services: string;
    portfolio: string;
    process: string;
    reviews: string;
    contact: string;
    letsTalk: string;
    mobileLabels: {
      home: string;
      about: string;
      services: string;
      portfolio: string;
      process: string;
      reviews: string;
      contact: string;
    };
    whatsapp: string;
    openMenuAria: string;
    closeMenuAria: string;
    homeLinkAria: string;
    languageAria: string;
    languageMenuAria: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    exploreCta: string;
    discussCta: string;
    scrollLabel: string;
    scrollAria: string;
  };
  about: {
    eyebrow: string;
    title: string;
    p1: string;
    p2: string;
    practiceLabel: string;
    practiceValue: string;
    locationLabel: string;
    locationValue: string;
    founderLabel: string;
    founderName: string;
    founderInstagramLabel: string;
    insetCaption: string;
    cta: string;
  };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    activeBadge: string;
    viewBadge: string;
    disciplineLabel: string;
    keyFocusAreas: string;
    discussCta: string;
    requestConsultationCta: string;
    whatsappCta: string;
    whatsappPrefillPrefix: string;
    items: Record<
      string,
      {
        title: string;
        shortTitle: string;
        description: string;
        scope: string[];
        spatialFocus: string;
      }
    >;
  };
  portfolio: {
    eyebrow: string;
    title: string;
    intro: string;
    visualNote: string;
    openProjectView: string;
    architecturalDirection: string;
    materialPalette: string;
    discussSimilar: string;
    closeLightboxAria: string;
    prevImageAria: string;
    nextImageAria: string;
    categories: Record<PortfolioCategory, string>;
    projects: Record<
      string,
      {
        title: string;
        categoryLabel: string;
        subtitle: string;
        description: string;
        designDirection: string;
        materials: string[];
        inspirationLabel: string;
        captions: string[];
      }
    >;
  };
  beforeAfter: {
    eyebrow: string;
    title: string;
    intro: string;
    fullscreenBtn: string;
    highlightsHeading: string;
    sliderPositionLabel: string;
    beforeWord: string;
    afterWord: string;
    closeFullscreenAria: string;
    items: Record<
      string,
      {
        category: string;
        title: string;
        subtitle: string;
        beforeLabel: string;
        afterLabel: string;
        description: string;
        keyChanges: string[];
      }
    >;
  };
  philosophy: {
    eyebrow: string;
    title: string;
    intro: string;
    details: Record<
      string,
      {
        title: string;
        materialNote: string;
        description: string;
      }
    >;
    ethosEyebrow: string;
    ethosTitle: string;
    ethosSubtitle: string;
    whyPoints: Record<
      string,
      {
        title: string;
        description: string;
      }
    >;
  };
  process: {
    eyebrow: string;
    title: string;
    intro: string;
    stages: Record<
      string,
      {
        title: string;
        description: string;
        deliverable: string;
      }
    >;
  };
  trustReviews: {
    eyebrow: string;
    title: string;
    reviewsCountLabel: string;
    directPhoneLabel: string;
    hoursLabel: string;
    hoursValue: string;
    hoursListingNote: string;
    addressLabel: string;
    plusCodeLabel: string;
    callNow: string;
    googleMaps: string;
    getDirections: string;
    trustEyebrow: string;
    trustTitle: string;
    trustDescription: string;
    onGoogle: string;
    basedOnReviews: string;
    viewGoogleProfile: string;
    instagramLabel: string;
    instagramTitle: string;
    followInstagram: string;
    founderInstagramBtn: string;
    instagramNote: string;
    instagramCaptions: Record<string, string>;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    phoneSectionLabel: string;
    internationalLabel: string;
    addressSectionLabel: string;
    plusCodeLabel: string;
    hoursShort: string;
    whatsappChat: string;
    instagram: string;
    mapStudioLabel: string;
    openMaps: string;
    loadMap: string;
    formTitle: string;
    requiredNote: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    projectTypeLabel: string;
    locationLabel: string;
    locationPlaceholder: string;
    budgetLabel: string;
    budgetOptional: string;
    budgetPlaceholder: string;
    detailsLabel: string;
    detailsPlaceholder: string;
    submitBtn: string;
    submitHintPrefix: string;
    errors: {
      fullName: string;
      phone: string;
      email: string;
      projectType: string;
      propertyLocation: string;
      details: string;
    };
    summaryHeaderLabel: string;
    summaryHeading: string;
    summaryIntroBeforePhone: string;
    summaryGreeting: string;
    summaryFields: {
      name: string;
      phone: string;
      email: string;
      projectType: string;
      propertyLocation: string;
      budget: string;
      details: string;
    };
    sendWhatsappBtn: string;
    copyDetailsBtn: string;
    copiedSummaryBtn: string;
    editFormBtn: string;
    projectTypeLabels: Record<string, string>;
  };
  footer: {
    tagline: string;
    quickLinksHeading: string;
    quickLinks: {
      home: string;
      about: string;
      services: string;
      portfolio: string;
      process: string;
      contact: string;
    };
    servicesHeading: string;
    serviceLinks: string[];
    contactHeading: string;
    socialHeading: string;
    instagramLink: string;
    founderInstagramLink: string;
    foundedByLabel: string;
    rightsReservedSuffix: string;
    locationFooter: string;
  };
  floating: {
    whatsappLabel: string;
    whatsappAria: string;
    backToTopAria: string;
  };
}
