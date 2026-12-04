export const BUSINESS_CONFIG = {
  brandLine1: 'JIYA',
  brandLine2: 'INTERIOR STUDIO',
  fullName: 'JIYA INTERIOR DESIGN STUDIO',
  category: 'Interior Designer',
  phoneDisplay: '8849533167',
  phoneInternational: '+91 8849533167',
  phoneTelHref: 'tel:+918849533167',
  whatsappNumber: '918849533167',
  defaultWhatsappMessage:
    'Hello Jiya Interior Studio, I am interested in your interior design services. I would like to discuss my project.',
  googleRating: '5.0',
  googleRatingScale: '5.0',
  googleReviewCount: 3,
  businessHours: 'Open 24 Hours',
  hoursListingNote: 'As displayed in Google Business listing',
  address: 'KIRTI DHAM SOCIETY, T-5, Vavol, Gandhinagar, Gujarat 382016, India.',
  shortLocation: 'Vavol, Gandhinagar, Gujarat, India.',
  plusCode: '6JF9+F9, Gandhinagar, Gujarat',
  plusCodeShort: '6JF9+F9',
  instagramUrl: 'https://www.instagram.com/jiya.interiorstudio/',
  instagramHandle: '@jiya.interiorstudio',
  founderName: 'Vismay Joshi',
  founderInstagramUrl:
    'https://www.instagram.com/vismayjoshi?utm_source=ig_web_button_share_sheet&hvrq=ZDNlZDc0MzIxNw==',
  founderInstagramHandle: '@vismayjoshi',
  googleMapsUrl: 'https://maps.app.goo.gl/yqvQ4cBR9poZSxCz9',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Jiya%20Interior%20Design%20Studio%20Kirti%20Dham%20Society%20Vavol%20Gandhinagar%20382016&t=&z=15&ie=UTF8&iwloc=&output=embed',
  copyrightYear: 2026,
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage?.trim() || BUSINESS_CONFIG.defaultWhatsappMessage;
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
