export type ProductSlug =
  | 'modular-kitchens'
  | 'wardrobes'
  | 'designer-flush-doors'
  | 'wooden-panel-wire-mesh-doors'
  | 'door-frames'
  | 'wire-mesh-shutters'
  | 'vanity-units'
  | 'office-furniture';

export type ProductGroup = 'All' | 'Kitchens & Living' | 'Doors & Frames' | 'Commercial & Bath';

export interface ProductSpecItem {
  label: string;
  value: string;
}

export interface ProductOffering {
  slug: ProductSlug;
  index: string;
  title: string;
  shortTitle: string;
  group: Exclude<ProductGroup, 'All'>;
  categoryTag: string;
  summary: string;
  overview: string;
  craftNote: string;
  formOptionLabel: string;
  hasDedicatedLayoutsRoute?: boolean;
  referenceImage?: string;
  referenceImageAlt?: string;
  referenceImageWidth?: number;
  referenceImageHeight?: number;
  referenceImageFit?: 'cover' | 'contain';
  secondaryImage?: string;
  secondaryImageAlt?: string;
  secondaryImageWidth?: number;
  secondaryImageHeight?: number;
  photographyNotice: string;
  applications: string[];
  specifications: ProductSpecItem[];
  authorizedBrandsUsed: string[];
}

export const productGroups: ProductGroup[] = [
  'All',
  'Kitchens & Living',
  'Doors & Frames',
  'Commercial & Bath',
];

export const productOfferings: ProductOffering[] = [
  {
    slug: 'modular-kitchens',
    index: '01 / CATEGORY',
    title: 'Modular Kitchens',
    shortTitle: 'Modular Kitchens',
    group: 'Kitchens & Living',
    categoryTag: 'Residential Culinary Spaces',
    summary:
      'Tailored L-Shaped, Island, U-Shaped, Parallel, and Straight modular kitchens engineered around work-triangle flow and moisture resilience.',
    overview:
      'Built upon 20 years of hands-on timber and plywood expertise at Neelkanth Wood Industries, NWI HOMES™ modular kitchens pair BWR/BWP plywood & HDHMR carcass options with precision-calibrated hardware from Hettich and Hafele.',
    craftNote:
      'Explore all five architectural kitchen configurations in detail inside our interactive Kitchen Collections Catalog, or commission a custom hybrid layout.',
    formOptionLabel: 'Modular Kitchen — Island',
    hasDedicatedLayoutsRoute: true,
    referenceImage: '/images/gbp/kitchen-granite-hero.jpg',
    referenceImageAlt: 'NWI HOMES™ bespoke modular kitchen site installation with granite countertop and handleless drawers',
    referenceImageWidth: 1280,
    referenceImageHeight: 960,
    referenceImageFit: 'cover',
    secondaryImage: '/images/gbp/kitchen-island-drawers.jpg',
    secondaryImageAlt: 'NWI HOMES™ waterfall granite kitchen island with matte grey handleless drawers and warm LED toe-kick',
    secondaryImageWidth: 1280,
    secondaryImageHeight: 960,
    photographyNotice: 'Genuine NWI HOMES™ site installation photographs sourced from our verified Google Business Profile.',
    applications: ['Apartments & Penthouses', 'Independent Residences & Villas', 'Open-Plan Kitchen & Dining Suites'],
    specifications: [
      { label: 'Layouts Supported', value: 'L-Shaped, Island, U-Shaped, Parallel, Straight' },
      { label: 'Core Material Options', value: 'BWP / BWR Plywood, Blockboard, HDHMR (Kitply, Greenply, Archidply, Duroply, Action Tesa)' },
      { label: 'Shutter Finishes', value: 'Super-Matte & High-Gloss Acrylic, Multi-Coat PU Lacquer, Laminate, Natural Wood Veneer, Fluted Glass' },
      { label: 'Hardware Ecosystem', value: 'Hettich & Hafele soft-close hinges, concealed channels, and tall pantry systems' },
      { label: 'Manufacturing Base', value: 'Custom-sized to site measurements at Mundka, New Delhi' },
    ],
    authorizedBrandsUsed: ['Kitply', 'Greenply', 'Archidply', 'Duroply', 'Action Tesa', 'Hettich', 'Hafele'],
  },
  {
    slug: 'wardrobes',
    index: '02 / CATEGORY',
    title: 'Wardrobes',
    shortTitle: 'Wardrobes',
    group: 'Kitchens & Living',
    categoryTag: 'Bedroom & Dressing Architecture',
    summary:
      'Floor-to-ceiling hinged, sliding, and walk-in modular wardrobes organized with bespoke hanging bays, accessory trays, and loft storage.',
    overview:
      'NWI HOMES™ wardrobes are engineered for crisp shutter alignment across full ceiling heights, combining warp-resistant calibrated boards with quiet-glide sliding tracks and cushioned hinged fittings.',
    craftNote:
      'Every internal bay is proportioned to your garment mix—separating formal wear, folded shelving, safe-locker compartments, and pull-out trouser organizers.',
    formOptionLabel: 'Wardrobes',
    referenceImage: '/images/gbp/wardrobe-fluted-beige.jpg',
    referenceImageAlt: 'NWI HOMES™ full-height CNC-fluted and diamond-quilted beige 4-door wardrobe installation',
    referenceImageWidth: 1200,
    referenceImageHeight: 1600,
    referenceImageFit: 'contain',
    secondaryImage: '/images/gbp/wardrobe-matte-taupe.jpg',
    secondaryImageAlt: 'NWI HOMES™ floor-to-ceiling 6-door matte taupe modular wardrobe with slim vertical profile handles',
    secondaryImageWidth: 736,
    secondaryImageHeight: 993,
    photographyNotice: 'Genuine NWI HOMES™ wardrobe installation photographs sourced from our verified Google Business Profile.',
    applications: ['Master Suite Hinged Wardrobes', 'Space-Saving Sliding Wardrobes', 'Walk-In Dressing Rooms', 'Full-Height Loft Closets'],
    specifications: [
      { label: 'Opening Mechanisms', value: 'Hinged Swing Doors, Heavy-Duty Sliding Systems, Open Walk-In Dressing Racks' },
      { label: 'Carcass Substrates', value: 'Calibrated Plywood, Blockboard, and HDHMR from Authorized Partner Brands' },
      { label: 'Surface Palette', value: 'Veneer, Synchronized Wood-Grain Laminate, Matte PU, Fluted / Tinted Glass in Aluminium Profiles' },
      { label: 'Fittings & Accessories', value: 'Hettich & Hafele sliding channels, soft-close hinges, pull-out trouser & jewellery trays' },
      { label: 'Customization', value: 'Built to wall-to-wall & floor-to-ceiling site dimensions' },
    ],
    authorizedBrandsUsed: ['Greenply', 'Duroply', 'Archidply', 'Action Tesa', 'Hettich', 'Hafele'],
  },
  {
    slug: 'designer-flush-doors',
    index: '03 / CATEGORY',
    title: 'Designer Flush Doors',
    shortTitle: 'Designer Flush Doors',
    group: 'Doors & Frames',
    categoryTag: 'Architectural Interior & Entry Doors',
    summary:
      'Dimensionally stable solid-core flush doors finished in natural veneers, CNC grooves, metallic inlays, or high-pressure laminates.',
    overview:
      'Drawing directly on Neelkanth Wood Industries’ two decades in timber and plywood supply, our Designer Flush Doors balance structural core rigidity with refined surface artistry suited to main entrances and room suites.',
    craftNote:
      'Core selection, stile framing, and bonding grades are specified according to exposure—separating humid bathroom zones from interior bedrooms and main foyers.',
    formOptionLabel: 'Designer Flush Doors',
    referenceImage: '/images/gbp/door-double-walnut.jpg',
    referenceImageAlt: 'NWI HOMES™ double-leaf walnut miter-grooved designer flush door and matching frame with brass handle',
    referenceImageWidth: 736,
    referenceImageHeight: 1175,
    referenceImageFit: 'contain',
    photographyNotice: 'Genuine NWI HOMES™ designer flush door photograph sourced from our verified Google Business Profile.',
    applications: ['Apartment & Residence Main Entrances', 'Bedroom & Study Entrances', 'Boutique Office Cabins'],
    specifications: [
      { label: 'Core Construction', value: 'Seasoned Timber Blockboard / Tubular / Solid Flush Door Core' },
      { label: 'Surface Styles', value: 'Natural Wood Veneer, Grooved Architectural Routing, Laminate-Clad, PU Polish' },
      { label: 'Bonding Grades', value: 'Moisture-Resistant (MR) & Boiling Water Resistant (BWR / BWP) Options' },
      { label: 'Standard Thicknesses', value: 'Custom 30mm, 32mm, 35mm, 38mm & 45mm Architectural Specs' },
      { label: 'Hardware Compatibility', value: 'Mortise locks, architectural concealed hinges & drop seals' },
    ],
    authorizedBrandsUsed: ['Kitply', 'Greenply', 'Archidply', 'Duroply', 'Hettich', 'Hafele'],
  },
  {
    slug: 'wooden-panel-wire-mesh-doors',
    index: '04 / CATEGORY',
    title: 'Wooden / Flush / Panel / Wire Mesh Doors',
    shortTitle: 'Wooden & Panel Doors',
    group: 'Doors & Frames',
    categoryTag: 'Complete Door Systems',
    summary:
      'Integrated residential and commercial door assemblies spanning solid timber panelled doors, flush doors, and paired wire-mesh ventilation doors.',
    overview:
      'Beyond single-leaf doors, NWI HOMES™ fabricates coordinated complete door ensembles—matching main solid wooden or flush shutters with recessed panel detailing and aligned secondary wire mesh doors.',
    craftNote:
      'Machined mortise-and-tenon profiles and seasoned timber rails minimize seasonal movement across North Indian summer and monsoon cycles.',
    formOptionLabel: 'Wooden / Flush / Panel / Wire Mesh Doors',
    referenceImage: '/images/gbp/door-pivot-walnut.jpg',
    referenceImageAlt: 'NWI HOMES™ full-height vertical-grooved solid wooden entrance door and timber frame',
    referenceImageWidth: 736,
    referenceImageHeight: 1372,
    referenceImageFit: 'contain',
    photographyNotice: 'Genuine NWI HOMES™ wooden entrance door photograph from our verified Google Business Profile (dedicated wire mesh door photography to be added separately).',
    applications: ['Multi-Shutter Main Entrance Assemblies', 'Traditional & Contemporary Raised-Panel Interiors', 'Balcony & Utility Ventilation Doors'],
    specifications: [
      { label: 'Configurations', value: 'Single-Leaf, Double-Leaf, Main + Secondary Wire Mesh Paired Systems' },
      { label: 'Door Formats', value: 'Solid Wooden Timber Doors, Multi-Panel Doors, Veneered Flush Doors' },
      { label: 'Finishing Options', value: 'Melamine Matte, Natural Oil / PU Lacquer, Textured Stain Finishes' },
      { label: 'Alignment', value: 'Pre-rebated to match custom Door Frames for uniform perimeter gaps' },
    ],
    authorizedBrandsUsed: ['Kitply', 'Greenply', 'Archidply', 'Duroply', 'Hafele'],
  },
  {
    slug: 'door-frames',
    index: '05 / CATEGORY',
    title: 'Door Frames',
    shortTitle: 'Door Frames',
    group: 'Doors & Frames',
    categoryTag: 'Seasoned Timber & Engineered Chaukhats',
    summary:
      'Precision-milled wooden and engineered door frames (chaukhats) sized for single or double-shutter configurations with crisp shadow rebates.',
    overview:
      'An architectural door performs only as cleanly as the frame holding it. Neelkanth Wood Industries supplies seasoned hardwood and engineered wood door frames precision-planed for square geometry and true vertical plumb.',
    craftNote:
      'Available in single-rebate profiles for standard interior rooms and double-rebate profiles accommodating a main door plus a wire mesh shutter.',
    formOptionLabel: 'Door Frames',
    referenceImage: '/images/gbp/door-double-teak.jpg',
    referenceImageAlt: 'NWI HOMES™ seasoned wooden moulded door frame (chaukhat) paired with grooved double-leaf teak doors',
    referenceImageWidth: 581,
    referenceImageHeight: 960,
    referenceImageFit: 'contain',
    photographyNotice: 'Genuine NWI HOMES™ wooden door frame and door assembly photograph sourced from our verified Google Business Profile.',
    applications: ['Residential Interior & Entrance Openings', 'Double-Rebate Main + Mesh Door Openings', 'Multi-Floor Apartment & Commercial Fit-Outs'],
    specifications: [
      { label: 'Frame Styles', value: 'Single-Rebate Standard, Double-Rebate (Main + Mesh), Architrave-Ready Frames' },
      { label: 'Material Choice', value: 'Seasoned Solid Timber / Engineered Hardwood Composite Frames' },
      { label: 'Sizing', value: 'Cut and planed to exact masonry wall thickness & opening height' },
      { label: 'Surface Readiness', value: 'Sanded for natural polish, melamine, or painted architectural finishes' },
    ],
    authorizedBrandsUsed: ['Kitply', 'Greenply', 'Duroply'],
  },
  {
    slug: 'wire-mesh-shutters',
    index: '06 / CATEGORY',
    title: 'Wire Mesh Shutters',
    shortTitle: 'Wire Mesh Shutters',
    group: 'Doors & Frames',
    categoryTag: 'Ventilation & Insect-Barrier Shutters',
    summary:
      'Durable wooden and engineered-stile wire mesh shutters built for natural cross-ventilation without compromising elevation aesthetics.',
    overview:
      'Engineered to integrate cleanly into double-rebated door frames or independent balcony openings, our wire mesh shutters pair rigid timber perimeter stiles with corrosion-resistant mesh screens.',
    craftNote:
      'Designed with proportionate mid-rails and optional kick-plates so ventilation doors feel intentional alongside refined interior doors.',
    formOptionLabel: 'Wire Mesh Shutters',
    photographyNotice: 'Architectural elevation diagram shown; shutter detail photography to be added prior to launch.',
    applications: ['Main Entrance Secondary Safety & Air-Flow Doors', 'Terrace, Balcony & Utility Passages', 'Garden-Facing Villas'],
    specifications: [
      { label: 'Frame Construction', value: 'Seasoned Timber Stiles & Rails with Concealed Bead Locking' },
      { label: 'Mesh Options', value: 'Stainless Steel (SS) Anti-Rust Wire Mesh & Heavy-Gauge Security Mesh' },
      { label: 'Matching Finishes', value: 'Matched stain, veneer, or PU tone alongside primary entrance doors' },
      { label: 'Hardware Compatibility', value: 'Heavy-duty barrel hinges, hydraulic closers & latch bolts' },
    ],
    authorizedBrandsUsed: ['Greenply', 'Duroply', 'Hettich', 'Hafele'],
  },
  {
    slug: 'vanity-units',
    index: '07 / CATEGORY',
    title: 'Vanity Units',
    shortTitle: 'Vanity Units',
    group: 'Commercial & Bath',
    categoryTag: 'Bath & Powder Room Joinery',
    summary:
      'Moisture-resilient floating and floor-standing bathroom vanity cabinets crafted around plumbing traps and stone basin tops.',
    overview:
      'High-humidity washrooms demand substrates that resist steam and splashes over years of daily use. NWI HOMES™ builds floating and pedestal vanity cabinets using boiling-waterproof grades and sealed edge banding.',
    craftNote:
      'U-cut top drawers bypass bottle-trap plumbing neatly while lower full-extension drawers hold towels and grooming essentials.',
    formOptionLabel: 'Vanity Units',
    referenceImage: '/images/material-stone-slab.png',
    referenceImageAlt: 'Honed natural stone and moisture-resistant surface finish swatch',
    photographyNotice: 'Architectural vanity elevation & stone swatch shown; completed bathroom installations to be added prior to launch.',
    applications: ['Master Bath Floating Vanities', 'Compact Powder Room Consoles', 'Mirror-Integrated Medicine & Linen Storage'],
    specifications: [
      { label: 'Mounting Types', value: 'Wall-Hung Floating Cabinets & Floor-Standing Architectural Consoles' },
      { label: 'Moisture Core', value: 'Boiling Water Proof (BWP) Marine-Grade Plywood & PVC/HDHMR Zones' },
      { label: 'Counter Compatibility', value: 'Countertop Vessel Basins, Undermount Sinks & Mitered Stone Aprons' },
      { label: 'Hardware', value: 'Corrosion-tested Hettich & Hafele concealed drawer slides & hinges' },
    ],
    authorizedBrandsUsed: ['Kitply', 'Greenply', 'Archidply', 'Duroply', 'Hettich', 'Hafele'],
  },
  {
    slug: 'office-furniture',
    index: '08 / CATEGORY',
    title: 'Office Furniture',
    shortTitle: 'Office Furniture',
    group: 'Commercial & Bath',
    categoryTag: 'Workspaces & Executive Suites',
    summary:
      'Custom modular workstations, executive desks, conference tables, storage credenzas, and acoustic timber wall panelling for modern offices.',
    overview:
      'From architectural reception counters to disciplined multi-seat workstation clusters, NWI HOMES™ manufactures commercial workspace furniture with concealed cable raceways and heavy-duty matte surfaces.',
    craftNote:
      'Built to floor-plan specifications in coordinated veneer, high-pressure laminate, and powder-coated steel subframes.',
    formOptionLabel: 'Office Furniture',
    referenceImage: '/images/gbp/office-workstation-series.jpg',
    referenceImageAlt: 'NWI HOMES™ modular office workstation series featuring installed cubicle and corner desk systems',
    referenceImageWidth: 1600,
    referenceImageHeight: 900,
    referenceImageFit: 'contain',
    secondaryImage: '/images/gbp/office-conference-series.jpg',
    secondaryImageAlt: 'NWI HOMES™ boardroom and conference table series',
    secondaryImageWidth: 1600,
    secondaryImageHeight: 900,
    photographyNotice: 'Official NWI HOMES™ office furniture catalog visuals sourced from our verified Google Business Profile.',
    applications: ['Executive Cabins & MD Desks', 'Modular Open-Office Workstations', 'Conference & Boardroom Tables', 'File Credenzas & Storage Walls'],
    specifications: [
      { label: 'Product Scope', value: 'Executive Desks, Linear & Cluster Workstations, Meeting Tables, Storage Credenzas' },
      { label: 'Worktop Surfaces', value: 'Anti-fingerprint Matte Laminate, Wood Veneer with Sealed PU, Edge-Banded Boards' },
      { label: 'Cable & Utility Prep', value: 'Integrated flip-top power boxes, under-desk cable trays & lockable pedestals' },
      { label: 'Scale Support', value: 'Single executive suite orders to complete office floor fit-outs' },
    ],
    authorizedBrandsUsed: ['Greenply', 'Action Tesa', 'Archidply', 'Hettich', 'Hafele'],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const generalFaqs: FaqItem[] = [
  {
    question: 'What products does NWI HOMES™ (Neelkanth Wood Industries) manufacture?',
    answer:
      'NWI HOMES™ (Neelkanth Wood Industries) specializes in eight custom woodwork and interior categories: Modular Kitchens, Wardrobes, Designer Flush Doors, Wooden/Flush/Panel/Wire Mesh Doors, Door Frames, Wire Mesh Shutters, Vanity Units, and Office Furniture.',
  },
  {
    question: 'Which plywood, board, and hardware brands are available through NWI HOMES™?',
    answer:
      'As an authorized channel partner for leading Indian and European building-material brands, we work with Kitply, Greenply, Archidply, Duroply, Action Tesa, Hettich, and Hafele across kitchen carcasses, shutters, doors, and hardware fittings.',
  },
  {
    question: 'Where is Neelkanth Wood Industries (NWI HOMES™) located and where do you serve?',
    answer:
      'Our facility is located at Khasra No. 584, Village Hirankudna, Mundka, New Delhi – 110041. Formally established in 2020 with 20 years of background experience in timber and plywood, we serve residential and commercial projects across Delhi NCR and surrounding regions.',
  },
  {
    question: 'How do I book a consultation or request measurements for kitchens, wardrobes, or doors?',
    answer:
      'You can submit your dimensions and requirements through our consultation form on this website, chat directly on WhatsApp, or call +91 9811211683 / +91 9891560245 to schedule an appointment.',
  },
];
