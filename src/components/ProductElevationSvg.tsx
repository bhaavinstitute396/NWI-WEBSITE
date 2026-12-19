import type { ProductSlug } from '../data/products';

interface ProductElevationSvgProps {
  slug: ProductSlug;
  className?: string;
}

/**
 * Architectural CAD-style vector elevations tailored to each of the 8 NWI HOMES™
 * product lines, preserving the restrained architectural aesthetic where dedicated
 * site photography is pending supply.
 */
export function ProductElevationSvg({ slug, className = 'w-full h-full' }: ProductElevationSvgProps) {
  switch (slug) {
    case 'modular-kitchens':
      return (
        <svg viewBox="0 0 320 200" className={`stroke-charcoal fill-none ${className}`} strokeWidth="1.25" aria-hidden="true">
          <rect x="24" y="28" width="272" height="144" className="stroke-outline-subtle" />
          <rect x="40" y="42" width="108" height="36" className="fill-off-white stroke-charcoal" />
          <rect x="156" y="42" width="124" height="36" className="fill-olive-container/50 stroke-deep-olive" />
          <rect x="40" y="106" width="240" height="46" className="fill-off-white stroke-charcoal" />
          <line x1="120" y1="106" x2="120" y2="152" className="stroke-warm-taupe" />
          <line x1="200" y1="106" x2="200" y2="152" className="stroke-warm-taupe" />
          <text x="160" y="186" textAnchor="middle" className="fill-ink-muted stroke-none font-label text-[9px] uppercase">
            L-SHAPED / ISLAND / U-SHAPED MODULAR ELEVATION
          </text>
        </svg>
      );

    case 'wardrobes':
      return (
        <svg viewBox="0 0 320 200" className={`stroke-charcoal fill-none ${className}`} strokeWidth="1.25" aria-hidden="true">
          <rect x="40" y="22" width="240" height="148" className="fill-off-white stroke-charcoal" />
          <line x1="40" y1="50" x2="280" y2="50" className="stroke-muted-bronze" />
          <line x1="120" y1="22" x2="120" y2="170" className="stroke-charcoal" />
          <line x1="200" y1="22" x2="200" y2="170" className="stroke-charcoal" />
          <line x1="126" y1="92" x2="126" y2="124" className="stroke-deep-olive" strokeWidth="2" />
          <line x1="194" y1="92" x2="194" y2="124" className="stroke-deep-olive" strokeWidth="2" />
          <text x="160" y="188" textAnchor="middle" className="fill-ink-muted stroke-none font-label text-[9px] uppercase">
            FULL-HEIGHT LOFT &amp; THREE-BAY WARDROBE ELEVATION
          </text>
        </svg>
      );

    case 'designer-flush-doors':
      return (
        <svg viewBox="0 0 320 200" className={`stroke-charcoal fill-none ${className}`} strokeWidth="1.25" aria-hidden="true">
          <rect x="108" y="20" width="104" height="154" className="stroke-charcoal" />
          <rect x="116" y="28" width="88" height="146" className="fill-off-white stroke-muted-bronze" />
          <line x1="132" y1="28" x2="132" y2="174" className="stroke-warm-taupe" />
          <line x1="116" y1="74" x2="204" y2="74" className="stroke-warm-taupe" strokeDasharray="3 2" />
          <line x1="116" y1="124" x2="204" y2="124" className="stroke-warm-taupe" strokeDasharray="3 2" />
          <circle cx="192" cy="100" r="4" className="fill-deep-olive stroke-deep-olive" />
          <text x="160" y="190" textAnchor="middle" className="fill-ink-muted stroke-none font-label text-[9px] uppercase">
            GROOVED VENEER &amp; INLAY FLUSH DOOR LEAF
          </text>
        </svg>
      );

    case 'wooden-panel-wire-mesh-doors':
      return (
        <svg viewBox="0 0 320 200" className={`stroke-charcoal fill-none ${className}`} strokeWidth="1.25" aria-hidden="true">
          <rect x="58" y="22" width="96" height="150" className="fill-off-white stroke-charcoal" />
          <rect x="72" y="36" width="68" height="52" className="stroke-muted-bronze" />
          <rect x="72" y="102" width="68" height="56" className="stroke-muted-bronze" />
          <rect x="166" y="22" width="96" height="150" className="fill-off-white stroke-charcoal" />
          <rect x="180" y="36" width="68" height="72" className="fill-olive-container/40 stroke-deep-olive" />
          <line x1="180" y1="54" x2="248" y2="54" className="stroke-deep-olive/50" />
          <line x1="180" y1="72" x2="248" y2="72" className="stroke-deep-olive/50" />
          <line x1="180" y1="90" x2="248" y2="90" className="stroke-deep-olive/50" />
          <rect x="180" y="118" width="68" height="40" className="stroke-muted-bronze" />
          <text x="160" y="188" textAnchor="middle" className="fill-ink-muted stroke-none font-label text-[9px] uppercase">
            PAIRED PANEL DOOR &amp; WIRE MESH VENTILATION SHUTTER
          </text>
        </svg>
      );

    case 'door-frames':
      return (
        <svg viewBox="0 0 320 200" className={`stroke-charcoal fill-none ${className}`} strokeWidth="1.25" aria-hidden="true">
          <path d="M52,168 L52,32 L268,32 L268,168" className="stroke-charcoal" strokeWidth="2" />
          <path d="M68,168 L68,48 L252,48 L252,168" className="stroke-muted-bronze" />
          <rect x="78" y="60" width="164" height="22" className="fill-olive-container/40 stroke-deep-olive" strokeDasharray="4 3" />
          <text x="160" y="74" textAnchor="middle" className="fill-charcoal stroke-none font-label text-[8px] uppercase">
            DOUBLE-REBATE CHAUKHAT PROFILE
          </text>
          <text x="160" y="186" textAnchor="middle" className="fill-ink-muted stroke-none font-label text-[9px] uppercase">
            SEASONED TIMBER / ENGINEERED DOOR FRAME ELEVATION
          </text>
        </svg>
      );

    case 'wire-mesh-shutters':
      return (
        <svg viewBox="0 0 320 200" className={`stroke-charcoal fill-none ${className}`} strokeWidth="1.25" aria-hidden="true">
          <rect x="106" y="20" width="108" height="152" className="fill-off-white stroke-charcoal" />
          <rect x="120" y="34" width="80" height="82" className="fill-olive-container/35 stroke-deep-olive" />
          <line x1="120" y1="54" x2="200" y2="54" className="stroke-warm-taupe" />
          <line x1="120" y1="75" x2="200" y2="75" className="stroke-warm-taupe" />
          <line x1="120" y1="96" x2="200" y2="96" className="stroke-warm-taupe" />
          <line x1="146" y1="34" x2="146" y2="116" className="stroke-warm-taupe" />
          <line x1="174" y1="34" x2="174" y2="116" className="stroke-warm-taupe" />
          <rect x="120" y="128" width="80" height="30" className="stroke-muted-bronze" />
          <text x="160" y="188" textAnchor="middle" className="fill-ink-muted stroke-none font-label text-[9px] uppercase">
            ANTI-RUST SS MESH &amp; KICK-PANEL SHUTTER
          </text>
        </svg>
      );

    case 'vanity-units':
      return (
        <svg viewBox="0 0 320 200" className={`stroke-charcoal fill-none ${className}`} strokeWidth="1.25" aria-hidden="true">
          <circle cx="160" cy="48" r="24" className="stroke-warm-taupe" />
          <rect x="92" y="82" width="136" height="10" className="fill-olive-container stroke-deep-olive" />
          <rect x="124" y="68" width="72" height="14" className="fill-off-white stroke-charcoal" />
          <rect x="86" y="92" width="148" height="58" className="fill-off-white stroke-charcoal" />
          <line x1="160" y1="92" x2="160" y2="150" className="stroke-warm-taupe" />
          <line x1="86" y1="120" x2="234" y2="120" className="stroke-warm-taupe" />
          <text x="160" y="180" textAnchor="middle" className="fill-ink-muted stroke-none font-label text-[9px] uppercase">
            WALL-HUNG BWP VANITY &amp; STONE TOP CONSOLE
          </text>
        </svg>
      );

    case 'office-furniture':
      return (
        <svg viewBox="0 0 320 200" className={`stroke-charcoal fill-none ${className}`} strokeWidth="1.25" aria-hidden="true">
          <rect x="44" y="66" width="232" height="14" className="fill-off-white stroke-charcoal" />
          <rect x="52" y="80" width="54" height="68" className="fill-olive-container/50 stroke-deep-olive" />
          <line x1="52" y1="104" x2="106" y2="104" className="stroke-warm-taupe" />
          <line x1="52" y1="126" x2="106" y2="126" className="stroke-warm-taupe" />
          <rect x="248" y="80" width="14" height="68" className="stroke-charcoal" />
          <rect x="136" y="32" width="134" height="22" className="stroke-muted-bronze" strokeDasharray="3 2" />
          <text x="160" y="180" textAnchor="middle" className="fill-ink-muted stroke-none font-label text-[9px] uppercase">
            EXECUTIVE WORKSTATION &amp; MODULAR CREDENZA SYSTEM
          </text>
        </svg>
      );
  }
}
