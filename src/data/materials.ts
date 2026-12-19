export interface MaterialCategory {
  title: string;
  mobileTitle: string;
  description: string;
  swatchClass: string;
}

export const materialCategories: MaterialCategory[] = [
  {
    title: 'Acrylic Finishes',
    mobileTitle: 'Acrylic Finishes',
    description: 'Velvety super-matte and optical mirror-gloss surfaces with refined edge precision.',
    swatchClass: 'bg-off-white',
  },
  {
    title: 'PU Finishes',
    mobileTitle: 'PU Finishes',
    description: 'Seamless multi-coat lacquer finishes offering bespoke tonal depth without visible joints.',
    swatchClass: 'bg-deep-olive',
  },
  {
    title: 'Laminates',
    mobileTitle: 'Laminates',
    description: 'High-pressure architectural laminates engineered for scratch resistance and everyday durability.',
    swatchClass: 'bg-warm-taupe',
  },
  {
    title: 'Natural Wood Veneers',
    mobileTitle: 'Natural Veneers',
    description: 'Hand-selected oak and walnut veneers sealed for organic grain warmth.',
    swatchClass: 'bg-muted-bronze',
  },
  {
    title: 'Glass Shutters',
    mobileTitle: 'Glass Shutters',
    description: 'Fluted, tinted, and clear tempered glass framed in slim anodized aluminium profiles.',
    swatchClass: 'bg-charcoal',
  },
  {
    title: 'Premium Hardware & Accessories',
    mobileTitle: 'Hardware',
    description: 'Precision soft-close hinges, concealed runners, and modular interior organizers.',
    swatchClass: 'bg-taupe-container',
  },
];

export interface TestimonialItem {
  quote: string;
  author: string;
  location: string;
  image: string;
  imageAlt: string;
}

export const testimonials: TestimonialItem[] = [
  {
    quote:
      '“[Client feedback placeholder 01: Replace with verified homeowner review describing the design consultation, material quality, and installation experience.]”',
    author: '[Client Name Placeholder 01]',
    location: '[Project Location Placeholder 01]',
    image: '/images/project-modern-island.png',
    imageAlt: 'Completed client kitchen from project 01',
  },
  {
    quote:
      '“[Client feedback placeholder 02: Replace with verified homeowner review highlighting ergonomic space planning and attention to detail.]”',
    author: '[Client Name Placeholder 02]',
    location: '[Project Location Placeholder 02]',
    image: '/images/project-luxury-villa.png',
    imageAlt: 'Completed client villa kitchen from project 02',
  },
  {
    quote:
      '“[Client feedback placeholder 03: Replace with verified homeowner review covering smooth manufacturing timelines and clean handover.]”',
    author: '[Client Name Placeholder 03]',
    location: '[Project Location Placeholder 03]',
    image: '/images/project-compact-urban.png',
    imageAlt: 'Completed client urban kitchen from project 03',
  },
];
