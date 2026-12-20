export interface SiteConfig {
  brandName: string;
  companyName: string;
  establishedYear: string;
  experienceStatement: string;
  gstNumber: string;
  msmeUdyamNumber: string;
  logoPath: string;
  logoAlt: string;
  footerTagline: string;
  address: {
    line1: string;
    line2: string;
    cityPostal: string;
    country: string;
    full: string;
    mapsDirectionsUrl: string;
  };
  phones: Array<{
    display: string;
    href: string;
    digits: string;
  }>;
  emails: Array<{
    display: string;
    href: string;
  }>;
  displayWebsite: string;
  authorizedPartners: string[];
  emailAddress: string;
  whatsappNumber: string;
  enquiryEndpoint: string;
  canonicalBaseUrl: string;
  isProductionUrlConfigured: boolean;
  gaMeasurementId: string;
  social: {
    instagram: string;
    pinterest: string;
  };
}

const env =
  (typeof import.meta !== 'undefined' && (import.meta as { env?: Record<string, string | undefined> }).env) ||
  {};

const rawSiteUrl = (env.VITE_SITE_URL || 'http://localhost:3000').trim().replace(/\/+$/, '');

export const siteConfig: SiteConfig = {
  brandName: 'NWI HOMES™',
  companyName: 'NEELKANTH WOOD INDUSTRIES',
  establishedYear: '2020',
  experienceStatement: '20 years of experience in dealing with timber and plywood',
  gstNumber: '07AMVPM7868H1Z3',
  msmeUdyamNumber: 'UDYAM-DL-06-0069399',
  logoPath: '/images/company-logo.png',
  logoAlt: 'NWI HOMES™ — Neelkanth Wood Industries',
  footerTagline:
    'NWI HOMES™ is the consumer-facing brand of Neelkanth Wood Industries — manufacturing modular kitchens, wardrobes, designer flush doors, wooden/panel/wire mesh doors, door frames, wire mesh shutters, vanity units, and office furniture.',
  address: {
    line1: 'Khasra No. 584,',
    line2: 'Village Hirankudna, Mundka,',
    cityPostal: 'New Delhi – 110041',
    country: 'India',
    full: 'Khasra No. 584, Village Hirankudna, Mundka, New Delhi – 110041',
    mapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Khasra+No+584,+Village+Hirankudna,+Mundka,+New+Delhi+110041',
  },
  phones: [
    {
      display: '+91 9811211683',
      href: 'tel:+919811211683',
      digits: '919811211683',
    },
    {
      display: '+91 9891560245',
      href: 'tel:+919891560245',
      digits: '919891560245',
    },
  ],
  emails: [
    {
      display: 'info@neelkanthwood.com',
      href: 'mailto:info@neelkanthwood.com',
    },
    {
      display: 'neelkanthwoodind@gmail.com',
      href: 'mailto:neelkanthwoodind@gmail.com',
    },
  ],
  displayWebsite: 'www.neelkanthwood.com',
  authorizedPartners: [
    'Kitply',
    'Greenply',
    'Archidply',
    'Duroply',
    'Hettich',
    'Action Tesa',
    'Hafele',
  ],
  emailAddress: (env.VITE_CONTACT_EMAIL || 'info@neelkanthwood.com').trim(),
  whatsappNumber: (env.VITE_WHATSAPP_NUMBER || '919811211683').trim(),
  enquiryEndpoint: (env.VITE_ENQUIRY_ENDPOINT || '').trim(),
  canonicalBaseUrl: rawSiteUrl,
  isProductionUrlConfigured: Boolean(env.VITE_SITE_URL && !rawSiteUrl.includes('localhost')),
  gaMeasurementId: (env.VITE_GA_MEASUREMENT_ID || '').trim(),
  social: {
    instagram: (env.VITE_INSTAGRAM_URL || '').trim(),
    pinterest: (env.VITE_PINTEREST_URL || '').trim(),
  },
};
