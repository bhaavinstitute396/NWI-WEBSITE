export type ProjectCategory = 'modern' | 'luxury' | 'contemporary' | 'compact' | 'island';

export interface ProjectItem {
  slug: string;
  title: string;
  location: string;
  categoryLabel: string;
  detailCategoryLabel: string;
  categories: ProjectCategory[];
  featuredOnHomepage: boolean;
  heroImage: string;
  heroAlt: string;
  heroImageWidth?: number;
  heroImageHeight?: number;
  heroObjectPosition?: string;
  galleryImages: Array<{
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  }>;
  beforeAfter: {
    beforeImage: string;
    beforeAlt: string;
    afterImage: string;
    afterAlt: string;
    caption: string;
  };
  narrative: string;
  designNotes: string;
  specs: {
    layout: string;
    finish: string;
    countertop: string;
    hardware: string;
    scope: string;
    timelinePlaceholder: string;
  };
  relatedSlugs: string[];
}

export const projectCategories: Array<{ key: 'all' | ProjectCategory; label: string }> = [
  { key: 'all', label: 'All Projects' },
  { key: 'modern', label: 'Modern Kitchens' },
  { key: 'luxury', label: 'Luxury Kitchens' },
  { key: 'contemporary', label: 'Contemporary Kitchens' },
  { key: 'compact', label: 'Compact Kitchens' },
  { key: 'island', label: 'Island Kitchens' },
];

export const projects: ProjectItem[] = [
  {
    slug: 'modern-island-residence',
    title: '[Project Title Placeholder 01]',
    location: '[Residence / City Placeholder]',
    categoryLabel: 'Modern Kitchens · Island',
    detailCategoryLabel: 'Selected Project Case Study · Modern Kitchens',
    categories: ['modern', 'island'],
    featuredOnHomepage: true,
    heroImage: '/images/gbp/kitchen-granite-hero.jpg',
    heroAlt: 'NWI HOMES™ site installation featuring matte grey handleless drawers, off-white uppers, and granite waterfall island',
    heroImageWidth: 1280,
    heroImageHeight: 960,
    galleryImages: [
      {
        src: '/images/gbp/kitchen-granite-hero.jpg',
        alt: 'Full elevation of NWI HOMES™ site kitchen with tall appliance tower, granite backsplash, and island',
        caption: 'Completed site installation — full cabinetry elevation',
        width: 1280,
        height: 960,
      },
      {
        src: '/images/gbp/kitchen-island-drawers.jpg',
        alt: 'Granite waterfall island drawer elevation with 6 matte-grey handleless drawers and warm LED toe-kick',
        caption: 'Granite waterfall island with concealed drawers & warm LED toe-kick',
        width: 1280,
        height: 960,
      },
      {
        src: '/images/gbp/kitchen-site-counter.jpg',
        alt: 'L-corner granite countertop, backsplash, and handleless matte lower cabinetry',
        caption: 'L-corner counter & window elevation detail',
        width: 960,
        height: 1280,
      },
    ],
    beforeAfter: {
      beforeImage: '/images/transformation-before.png',
      beforeAlt: 'Before modular kitchen renovation showing dated layout',
      afterImage: '/images/transformation-after.png',
      afterAlt: 'After NWI HOMES modular kitchen transformation',
      caption: 'Structural opening of a partitioned kitchen into an open-plan island workspace.',
    },
    narrative:
      '[Project brief placeholder: Designed around an open-plan living zone, balancing a matte charcoal island with warm walnut tall cabinetry and concealed pantry storage.]',
    designNotes:
      '[Execution notes placeholder: Integrated pocket doors conceal small appliances while preserving uninterrupted sightlines toward the dining terrace.]',
    specs: {
      layout: 'Island + Wall Run',
      finish: 'Matte Off-White & Charcoal Handleless',
      countertop: 'Speckled Natural Granite Waterfall',
      hardware: 'Soft-Close Concealed Runners & Warm LED Toe-Kick',
      scope: 'Design, Manufacturing & Installation',
      timelinePlaceholder: '[Timeline Placeholder]',
    },
    relatedSlugs: ['luxury-villa-kitchen', 'waterfall-island-penthouse', 'contemporary-travertine-suite'],
  },
  {
    slug: 'luxury-villa-kitchen',
    title: '[Project Title Placeholder 02]',
    location: '[Villa / City Placeholder]',
    categoryLabel: 'Luxury Kitchens · Villa',
    detailCategoryLabel: 'Selected Project Case Study · Luxury Kitchens',
    categories: ['luxury', 'island'],
    featuredOnHomepage: true,
    heroImage: '/images/gbp/kitchen-blush-wide.jpg',
    heroAlt: 'NWI HOMES™ matte U-shaped modular kitchen installation with black-framed tinted glass upper cabinets',
    heroImageWidth: 1200,
    heroImageHeight: 1600,
    heroObjectPosition: 'object-[center_62%]',
    galleryImages: [
      {
        src: '/images/gbp/kitchen-blush-wide.jpg',
        alt: 'Wide U-shaped NWI HOMES™ modular kitchen with tinted glass uppers, chimney hood, and black sink',
        caption: 'U-shaped culinary layout with black-framed glass uppers',
        width: 1200,
        height: 1600,
      },
      {
        src: '/images/gbp/kitchen-blush-rack.jpg',
        alt: 'Custom open bottle-cubby display tower and illuminated black-framed glass tall cabinet',
        caption: 'Integrated open bottle-cubby tower & tall glass showcase',
        width: 1200,
        height: 1600,
      },
    ],
    beforeAfter: {
      beforeImage: '/images/transformation-before.png',
      beforeAlt: 'Pre-renovation kitchen shell before modular installation',
      afterImage: '/images/transformation-after.png',
      afterAlt: 'Completed luxury modular kitchen installation',
      caption: 'Full spatial reconfiguration uniting prep, wet zone, and informal villa dining.',
    },
    narrative:
      '[Project brief placeholder: A sun-filled villa kitchen connecting indoor culinary prep with garden views through floor-to-ceiling glazing.]',
    designNotes:
      '[Execution notes placeholder: Custom multi-coat deep olive PU lacquer paired with bookmatched stone and integrated linear task lighting.]',
    specs: {
      layout: 'U-Shaped Modular Kitchen',
      finish: 'Matte Blush-Taupe & Black-Framed Tinted Glass',
      countertop: 'Veined White Quartz / Marble Look',
      hardware: 'Integrated Profiles, Bottle-Cubby Tower & Tall Glass Vitrine',
      scope: 'Design, Manufacturing & Installation',
      timelinePlaceholder: '[Timeline Placeholder]',
    },
    relatedSlugs: ['modern-island-residence', 'waterfall-island-penthouse', 'parallel-smoked-oak-galley'],
  },
  {
    slug: 'compact-urban-apartment',
    title: '[Project Title Placeholder 03]',
    location: '[Apartment / City Placeholder]',
    categoryLabel: 'Compact Kitchens · Urban',
    detailCategoryLabel: 'Selected Project Case Study · Compact Kitchens',
    categories: ['compact', 'contemporary'],
    featuredOnHomepage: true,
    heroImage: '/images/project-compact-urban.png',
    heroAlt: 'Compact Urban Kitchen Project in light oak and warm ivory matte',
    galleryImages: [
      {
        src: '/images/project-compact-urban.png',
        alt: 'Compact urban kitchen layout maximizing vertical storage',
        caption: 'Compact architectural footprint',
        width: 1200,
        height: 896,
      },
      {
        src: '/images/interior-walnut-organizers.png',
        alt: 'Internal corner and pull-out pantry organization',
        caption: 'Space-optimized pull-out systems',
        width: 1200,
        height: 896,
      },
      {
        src: '/images/material-wood-bronze.png',
        alt: 'Light timber veneer and subtle bronze hardware detail',
        caption: 'Warm veneer and metallic reveal',
        width: 1024,
        height: 1024,
      },
    ],
    beforeAfter: {
      beforeImage: '/images/transformation-before.png',
      beforeAlt: 'Cramped original apartment kitchen before optimization',
      afterImage: '/images/transformation-after.png',
      afterAlt: 'Bright, organized compact modular kitchen after completion',
      caption: 'Replacing bulky overhead boxes with full-height integrated tall storage.',
    },
    narrative:
      '[Project brief placeholder: Maximizing vertical storage and counter clarity within a compact urban apartment footprint.]',
    designNotes:
      '[Execution notes placeholder: Articulated corner carousels and slim-wall drawers liberate 35% additional usable capacity without crowding floor area.]',
    specs: {
      layout: 'L-Shaped Compact',
      finish: 'Light Oak & Warm Ivory Matte',
      countertop: 'Engineered Quartz',
      hardware: 'Articulated Corner Carousel & Slim Drawers',
      scope: 'Design, Manufacturing & Installation',
      timelinePlaceholder: '[Timeline Placeholder]',
    },
    relatedSlugs: ['contemporary-travertine-suite', 'parallel-smoked-oak-galley', 'modern-island-residence'],
  },
  {
    slug: 'contemporary-travertine-suite',
    title: '[Project Title Placeholder 04]',
    location: '[Residence / City Placeholder]',
    categoryLabel: 'Contemporary Kitchens',
    detailCategoryLabel: 'Selected Project Case Study · Contemporary Kitchens',
    categories: ['contemporary'],
    featuredOnHomepage: false,
    heroImage: '/images/project-contemporary.png',
    heroAlt: 'Contemporary Kitchen with fluted glass vitrines and warm taupe matte cabinetry',
    galleryImages: [
      {
        src: '/images/project-contemporary.png',
        alt: 'Contemporary kitchen with illuminated fluted glass cabinets',
        caption: 'Illuminated vitrine elevation',
        width: 1200,
        height: 896,
      },
      {
        src: '/images/material-stone-slab.png',
        alt: 'Honed travertine countertop texture detail',
        caption: 'Honed travertine surface texture',
        width: 1024,
        height: 1024,
      },
      {
        src: '/images/material-wood-bronze.png',
        alt: 'Anodized bronze trim and warm taupe finish',
        caption: 'Slim aluminium profile framing',
        width: 1024,
        height: 1024,
      },
    ],
    beforeAfter: {
      beforeImage: '/images/transformation-before.png',
      beforeAlt: 'Before contemporary kitchen renovation',
      afterImage: '/images/transformation-after.png',
      afterAlt: 'After contemporary travertine kitchen installation',
      caption: 'Introducing warm taupe finishes and diffused vitrine illumination.',
    },
    narrative:
      '[Project brief placeholder: Integrating illuminated fluted glass vitrines with a seamless breakfast counter.]',
    designNotes:
      '[Execution notes placeholder: Concealed LED channels recessed inside slim anodized frames cast warm indirect light across natural travertine counters.]',
    specs: {
      layout: 'L-Shaped + Breakfast Counter',
      finish: 'Warm Taupe Matte & Fluted Glass',
      countertop: 'Honed Travertine',
      hardware: 'Anodized Frame Hinges & Integrated Lighting',
      scope: 'Design, Manufacturing & Installation',
      timelinePlaceholder: '[Timeline Placeholder]',
    },
    relatedSlugs: ['compact-urban-apartment', 'modern-island-residence', 'luxury-villa-kitchen'],
  },
  {
    slug: 'waterfall-island-penthouse',
    title: '[Project Title Placeholder 05]',
    location: '[Penthouse / City Placeholder]',
    categoryLabel: 'Island Kitchens · Luxury',
    detailCategoryLabel: 'Selected Project Case Study · Island Kitchens',
    categories: ['luxury', 'island'],
    featuredOnHomepage: false,
    heroImage: '/images/collection-island.png',
    heroAlt: 'Penthouse Waterfall Island Kitchen in warm taupe and smoked oak',
    galleryImages: [
      {
        src: '/images/collection-island.png',
        alt: 'Waterfall stone island centerpiece in penthouse residence',
        caption: 'Monolithic waterfall island',
        width: 1200,
        height: 896,
      },
      {
        src: '/images/interior-walnut-organizers.png',
        alt: 'Concealed under-island drawer organization',
        caption: 'Concealed under-island storage',
        width: 1200,
        height: 896,
      },
      {
        src: '/images/material-stone-slab.png',
        alt: 'Mitered stone slab detail',
        caption: 'Precision mitered stone edge',
        width: 1024,
        height: 1024,
      },
    ],
    beforeAfter: {
      beforeImage: '/images/transformation-before.png',
      beforeAlt: 'Before penthouse kitchen transformation',
      afterImage: '/images/transformation-after.png',
      afterAlt: 'After penthouse island kitchen transformation',
      caption: 'Transforming an enclosed kitchen core into a social penthouse anchor.',
    },
    narrative:
      '[Project brief placeholder: Built as a social centerpiece with concealed under-island storage and integrated lighting.]',
    designNotes:
      '[Execution notes placeholder: Mitered waterfall stone edges align continuously with smoked oak tall cabinetry and recessed handle channels.]',
    specs: {
      layout: 'Waterfall Island',
      finish: 'Warm Taupe & Smoked Oak',
      countertop: 'Monolithic Natural Stone',
      hardware: 'Handleless Gola Profile & Push-to-Open Drawers',
      scope: 'Design, Manufacturing & Installation',
      timelinePlaceholder: '[Timeline Placeholder]',
    },
    relatedSlugs: ['luxury-villa-kitchen', 'modern-island-residence', 'parallel-smoked-oak-galley'],
  },
  {
    slug: 'parallel-smoked-oak-galley',
    title: '[Project Title Placeholder 06]',
    location: '[Residence / City Placeholder]',
    categoryLabel: 'Modern Kitchens · Parallel',
    detailCategoryLabel: 'Selected Project Case Study · Parallel Kitchens',
    categories: ['modern', 'compact'],
    featuredOnHomepage: false,
    heroImage: '/images/collection-parallel.png',
    heroAlt: 'Parallel Galley Kitchen in smoked oak and fluted glass',
    galleryImages: [
      {
        src: '/images/collection-parallel.png',
        alt: 'Parallel galley kitchen showing wet and dry runs',
        caption: 'Dual-counter wet and dry zoning',
        width: 1200,
        height: 896,
      },
      {
        src: '/images/interior-walnut-organizers.png',
        alt: 'Deep pan and spice drawer dividers',
        caption: 'High-efficiency drawer zoning',
        width: 1200,
        height: 896,
      },
      {
        src: '/images/material-wood-bronze.png',
        alt: 'Smoked oak veneer and bronze accent hardware',
        caption: 'Smoked oak & brushed bronze detail',
        width: 1024,
        height: 1024,
      },
    ],
    beforeAfter: {
      beforeImage: '/images/transformation-before.png',
      beforeAlt: 'Before parallel galley renovation',
      afterImage: '/images/transformation-after.png',
      afterAlt: 'After parallel smoked oak galley installation',
      caption: 'Re-engineering a narrow galley corridor with clear wet/dry separation.',
    },
    narrative:
      '[Project brief placeholder: Dedicated wet and dry counter runs engineered for focused, high-efficiency cooking.]',
    designNotes:
      '[Execution notes placeholder: Moisture-resistant carcass cores support heavy daily wet prep while keeping dry pantry towers insulated.]',
    specs: {
      layout: 'Parallel Galley',
      finish: 'Smoked Oak & Fluted Glass',
      countertop: 'Brushed Limestone',
      hardware: 'Heavy-Duty Pull-Out Larders & Soft-Close Drawers',
      scope: 'Design, Manufacturing & Installation',
      timelinePlaceholder: '[Timeline Placeholder]',
    },
    relatedSlugs: ['compact-urban-apartment', 'modern-island-residence', 'contemporary-travertine-suite'],
  },
];
