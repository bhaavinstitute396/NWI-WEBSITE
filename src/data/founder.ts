export interface FounderProfile {
  namePlaceholder: string;
  roleTitle: string;
  heroImage: string;
  heroAlt: string;
  portraitImage: string;
  portraitAlt: string;
  homepageBioPlaceholder: string;
  homepageQuotePlaceholder: string;
  homepageExperiencePlaceholder: string;
  portfolioBioParagraph1: string;
  portfolioBioParagraph2: string;
  experiencePlaceholder: string;
  specializationPlaceholder: string;
  philosophyPrinciples: Array<{
    index: string;
    title: string;
    description: string;
  }>;
  milestones: Array<{
    yearPlaceholder: string;
    title: string;
    detailPlaceholder: string;
  }>;
  signatureProjects: Array<{
    indexLabel: string;
    titlePlaceholder: string;
    rolePlaceholder: string;
    image: string;
    imageAlt: string;
  }>;
  awards: Array<{
    titlePlaceholder: string;
    yearPlaceholder: string;
  }>;
  mediaAppearances: Array<{
    titlePlaceholder: string;
    yearPlaceholder: string;
  }>;
  personalContact: {
    emailPlaceholder: string;
    phonePlaceholder: string;
  };
}

export const founderProfile: FounderProfile = {
  namePlaceholder: '[Founder Full Name Placeholder]',
  roleTitle: 'Founder & Principal Designer',
  heroImage: '/images/founder-hero.png',
  heroAlt: 'Principal designer reviewing architectural plans and material swatches',
  portraitImage: '/images/founder-portrait.png',
  portraitAlt: 'Portrait of Founder and Principal Designer',
  homepageBioPlaceholder:
    '[Short professional biography placeholder: detailing architectural background, leadership of the studio, and commitment to bespoke kitchen craftsmanship.]',
  homepageQuotePlaceholder:
    '“[Design philosophy statement placeholder: A kitchen should age with quiet grace, serving daily rituals as effortlessly as it anchors the architecture of the home.]”',
  homepageExperiencePlaceholder: '[Years Placeholder]',
  portfolioBioParagraph1:
    "[Detailed biography placeholder: Outline the founder's architectural training, formative years in residential interior architecture, and the vision that led to establishing NWI HOMES™ (Neelkanth Wood Industries).]",
  portfolioBioParagraph2:
    '[Second paragraph placeholder: Describe personal approach to proportion, natural daylight, bespoke joinery, and collaborating closely with homeowners and architects.]',
  experiencePlaceholder: '[Years of Experience Placeholder]',
  specializationPlaceholder: '[Specialization Placeholder]',
  philosophyPrinciples: [
    {
      index: '01',
      title: 'Material Honesty',
      description:
        'Allowing natural stone, timber veneer, and patinated metals to express their authentic grain without artificial ornamentation.',
    },
    {
      index: '02',
      title: 'Quiet Spatial Proportion',
      description:
        "Aligning sightlines, cabinet reveals, and architectural lighting so the kitchen feels integrated into the home's broader architecture.",
    },
    {
      index: '03',
      title: 'Crafted Longevity',
      description:
        'Designing beyond seasonal trends—prioritizing ergonomic comfort and enduring joinery that ages gracefully over decades.',
    },
  ],
  milestones: [
    {
      yearPlaceholder: '[Year Placeholder]',
      title: 'Architectural Foundation',
      detailPlaceholder: '[University / Degree / Training Placeholder]',
    },
    {
      yearPlaceholder: '[Year Placeholder]',
      title: 'Early Residential Practice',
      detailPlaceholder: '[Early Studio Role & Focus Placeholder]',
    },
    {
      yearPlaceholder: '[2020]',
      title: 'Establishing NWI HOMES™',
      detailPlaceholder: '[Launching NWI HOMES™ under Neelkanth Wood Industries, backed by 20 years of timber & plywood heritage]',
    },
    {
      yearPlaceholder: '[Present]',
      title: 'Principal Design Direction',
      detailPlaceholder: '[Leading Signature Architectural Commissions Placeholder]',
    },
  ],
  signatureProjects: [
    {
      indexLabel: 'Signature Commission 01',
      titlePlaceholder: '[Signature Residence Title Placeholder]',
      rolePlaceholder: '[Location & Architectural Role Placeholder]',
      image: '/images/founder-signature-1.png',
      imageAlt: 'Signature Residence 01 interior kitchen architecture',
    },
    {
      indexLabel: 'Signature Commission 02',
      titlePlaceholder: '[Signature Villa Title Placeholder]',
      rolePlaceholder: '[Location & Architectural Role Placeholder]',
      image: '/images/brand-intro.png',
      imageAlt: 'Signature Villa 02 architectural modular kitchen',
    },
    {
      indexLabel: 'Signature Commission 03',
      titlePlaceholder: '[Signature Penthouse Title Placeholder]',
      rolePlaceholder: '[Location & Architectural Role Placeholder]',
      image: '/images/hero-kitchen.png',
      imageAlt: 'Signature Penthouse 03 bespoke kitchen commission',
    },
  ],
  awards: [
    {
      titlePlaceholder: '[Verified Award / Distinction Placeholder]',
      yearPlaceholder: '[Year]',
    },
    {
      titlePlaceholder: '[Verified Architectural Honor Placeholder]',
      yearPlaceholder: '[Year]',
    },
  ],
  mediaAppearances: [
    {
      titlePlaceholder: '[Editorial Publication / Feature Placeholder]',
      yearPlaceholder: '[Year]',
    },
    {
      titlePlaceholder: '[Design Talk / Panel Appearance Placeholder]',
      yearPlaceholder: '[Year]',
    },
  ],
  personalContact: {
    emailPlaceholder: '[founder-email@placeholder.com]',
    phonePlaceholder: '[+00 00000 00000]',
  },
};
