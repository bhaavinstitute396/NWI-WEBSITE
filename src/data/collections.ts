export type CollectionSlug = 'l-shaped' | 'island' | 'u-shaped' | 'parallel' | 'straight';

export interface KitchenCollection {
  slug: CollectionSlug;
  index: string;
  title: string;
  shortTitle: string;
  subtitleTag: string;
  homepageSummary: string;
  catalogDescription: string;
  extendedOverview: string;
  idealFor: string;
  keyFeatureLabel: string;
  keyFeatureValue: string;
  recommendedDimensions: string;
  ergonomicHighlight: string;
  compatibleFinishes: string[];
  ctaLabel: string;
  image: string;
  imageAlt: string;
  imageObjectPosition?: string;
  width: number;
  height: number;
  homepageGridSpan: 'col-span-7' | 'col-span-5' | 'col-span-4';
  homepageImageHeight: string;
}

export const kitchenCollections: KitchenCollection[] = [
  {
    slug: 'l-shaped',
    index: '01 / CONFIGURATION',
    title: 'L-Shaped Kitchen',
    shortTitle: 'L-Shaped',
    subtitleTag: 'Open Plan & Apartments',
    homepageSummary: 'Open-corner ergonomics crafted for fluid movement and natural dining flow.',
    catalogDescription:
      'Two perpendicular runs form a natural work triangle while leaving the floor open for dining tables or social circulation.',
    extendedOverview:
      'Engineered to anchor corner architecture cleanly, our L-Shaped configuration pairs continuous stone prep zones with articulated corner hardware so deep junction storage stays effortlessly accessible.',
    idealFor: 'Corner & Open-Plan Spaces',
    keyFeatureLabel: 'Storage Feature',
    keyFeatureValue: 'Articulated Corner Carousel',
    recommendedDimensions: 'Minimum 2.4m × 3.0m wall footprint',
    ergonomicHighlight: 'Unobstructed diagonal sightlines connecting prep, dining, and living zones.',
    compatibleFinishes: ['Natural Wood Veneers', 'Super-Matte Acrylic', 'Honed Natural Stone'],
    ctaLabel: 'Request Custom L-Shape',
    image: '/images/collection-l-shaped.png',
    imageAlt: 'L-Shaped Modular Kitchen with natural stone countertop and oak cabinetry',
    width: 1200,
    height: 896,
    homepageGridSpan: 'col-span-7',
    homepageImageHeight: 'h-[420px]',
  },
  {
    slug: 'island',
    index: '02 / CONFIGURATION',
    title: 'Island Kitchen',
    shortTitle: 'Island',
    subtitleTag: 'Villas & Residences',
    homepageSummary: 'A sculptural culinary centerpiece made for social living.',
    catalogDescription:
      'An architectural stone centerpiece that anchors the living space—integrating prep, casual seating, and concealed under-counter drawers.',
    extendedOverview:
      'Designed as a monolithic focal plane for spacious residences and villas, the Island configuration separates social seating from rear tall appliance towers and concealed wet-prep cabinetry.',
    idealFor: 'Spacious Living-Kitchens',
    keyFeatureLabel: 'Signature Detail',
    keyFeatureValue: 'Monolithic Waterfall Stone',
    recommendedDimensions: 'Minimum 4.2m × 4.5m open footprint',
    ergonomicHighlight: 'Dual-sided circulation with 1,100mm minimum clearance around the island perimeter.',
    compatibleFinishes: ['Mitered Natural Stone', 'Deep Olive PU Lacquer', 'Smoked Oak Veneer'],
    ctaLabel: 'Request Custom Island',
    image: '/images/gbp/kitchen-island-drawers.jpg',
    imageAlt: 'NWI HOMES™ Island Modular Kitchen installation with waterfall granite counter and matte drawers',
    width: 1280,
    height: 960,
    homepageGridSpan: 'col-span-5',
    homepageImageHeight: 'h-[420px]',
  },
  {
    slug: 'u-shaped',
    index: '03 / CONFIGURATION',
    title: 'U-Shaped Kitchen',
    shortTitle: 'U-Shaped',
    subtitleTag: 'High-Capacity Culinary',
    homepageSummary: 'Three-wall continuity delivering generous prep surfaces and deep storage.',
    catalogDescription:
      'Three continuous walls of cabinetry deliver uninterrupted countertop workspace, dedicated appliance towers, and deep pantry storage.',
    extendedOverview:
      'For dedicated culinary rooms that prioritize abundant counter frontage and systematic zoning, the U-Shaped layout wraps prep, cooking, and washing around a single central stance.',
    idealFor: 'Dedicated Culinary Rooms',
    keyFeatureLabel: 'Storage Feature',
    keyFeatureValue: 'Dual Corner & Tall Larders',
    recommendedDimensions: 'Minimum 3.0m × 3.2m enclosed or semi-open room',
    ergonomicHighlight: 'Tightly calibrated work triangle keeping sink, hob, and refrigeration within three steps.',
    compatibleFinishes: ['Warm Taupe Matte PU', 'High-Pressure Laminates', 'Brushed Bronze Hardware'],
    ctaLabel: 'Request Custom U-Shape',
    image: '/images/gbp/kitchen-blush-wide.jpg',
    imageAlt: 'NWI HOMES™ U-Shaped Modular Kitchen site installation with tinted glass upper cabinets',
    imageObjectPosition: 'object-[center_62%]',
    width: 1200,
    height: 1600,
    homepageGridSpan: 'col-span-4',
    homepageImageHeight: 'h-[320px]',
  },
  {
    slug: 'parallel',
    index: '04 / CONFIGURATION',
    title: 'Parallel Kitchen',
    shortTitle: 'Parallel',
    subtitleTag: 'Focused Galley Flow',
    homepageSummary: 'Dual-counter efficiency separating heavy cooking from clean prep.',
    catalogDescription:
      'Two facing counters create a disciplined wet-and-dry separation, putting every utensil, sink, and cooktop within a single pivot.',
    extendedOverview:
      'Inspired by professional culinary galleys, the Parallel configuration dedicates one full run to wet cleaning and prep and the opposing run to cooking, tall ovens, and dry pantry storage.',
    idealFor: 'Linear & Utility Corridors',
    keyFeatureLabel: 'Zoning',
    keyFeatureValue: 'Wet & Dry Split Counters',
    recommendedDimensions: 'Minimum 2.2m corridor width × 3.4m length',
    ergonomicHighlight: 'Zero corner dead-space with 100% linear drawer efficiency on both elevations.',
    compatibleFinishes: ['Fluted Glass Shutters', 'Smoked Oak Veneer', 'Brushed Limestone'],
    ctaLabel: 'Request Custom Parallel',
    image: '/images/collection-parallel.png',
    imageAlt: 'Parallel Modular Kitchen with facing wet and dry counters',
    width: 1200,
    height: 896,
    homepageGridSpan: 'col-span-4',
    homepageImageHeight: 'h-[320px]',
  },
  {
    slug: 'straight',
    index: '05 / CONFIGURATION',
    title: 'Straight Kitchen',
    shortTitle: 'Straight',
    subtitleTag: 'Minimalist Urban',
    homepageSummary: 'Streamlined single-wall architecture tailored for contemporary urban homes.',
    catalogDescription:
      'A single architectural wall that integrates seamlessly into studio apartments and contemporary open residences with concealed storage.',
    extendedOverview:
      'Built for refined urban living, the Straight Kitchen consolidates appliances, prep, and full-height storage into a single flush architectural plane with pocket doors and seamless shadow reveals.',
    idealFor: 'Compact Urban Homes',
    keyFeatureLabel: 'Storage Feature',
    keyFeatureValue: 'Full-Height Concealed Wall',
    recommendedDimensions: 'Minimum 3.0m linear wall elevation',
    ergonomicHighlight: 'Linear workflow sequenced cleanly from refrigeration to prep, sink, and hob.',
    compatibleFinishes: ['Super-Matte Acrylic', 'Light Oak Veneer', 'Engineered Quartz'],
    ctaLabel: 'Request Custom Straight',
    image: '/images/collection-straight.png',
    imageAlt: 'Straight Modular Kitchen arranged along a single architectural wall',
    width: 1200,
    height: 896,
    homepageGridSpan: 'col-span-4',
    homepageImageHeight: 'h-[320px]',
  },
];
