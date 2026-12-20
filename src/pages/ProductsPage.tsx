import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ClosingConsultationBanner } from '../components/ClosingConsultationBanner';
import { FaqSection } from '../components/FaqSection';
import { IconArrowForward } from '../components/Icons';
import { ProductElevationSvg } from '../components/ProductElevationSvg';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { Reveal } from '../components/Reveal';
import { ScopeOfWorkTimeline } from '../components/ScopeOfWorkTimeline';
import { SeoHead } from '../components/SeoHead';
import { useConsultation } from '../context/ConsultationContext';
import { generalFaqs, productGroups, productOfferings, type ProductGroup } from '../data/products';
import { siteConfig } from '../data/siteConfig';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildOrganizationAndLocalBusinessGraph,
} from '../utils/schema';

export function ProductsPage() {
  const [activeGroup, setActiveGroup] = useState<ProductGroup>('All');
  const { openModal } = useConsultation();

  const visibleProducts =
    activeGroup === 'All'
      ? productOfferings
      : productOfferings.filter((item) => item.group === activeGroup);

  const structuredData = buildOrganizationAndLocalBusinessGraph([
    {
      '@type': 'CollectionPage',
      name: `Products & Services — ${siteConfig.brandName} (${siteConfig.companyName})`,
      description:
        'Eight bespoke modular woodwork categories: Modular Kitchens, Wardrobes, Designer Flush Doors, Wooden/Flush/Panel/Wire Mesh Doors, Door Frames, Wire Mesh Shutters, Vanity Units, and Office Furniture.',
      url: `${siteConfig.canonicalBaseUrl}/products`,
    },
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Products & Services', path: '/products' },
    ]),
    buildFaqSchema(generalFaqs),
  ]);

  return (
    <>
      <SeoHead
        title={`Products & Services — Kitchens, Wardrobes, Doors & More | ${siteConfig.brandName}`}
        description={`Explore all 8 bespoke woodwork categories crafted by ${siteConfig.companyName} (${siteConfig.brandName}): Modular Kitchens, Wardrobes, Designer Flush Doors, Door Frames, Wire Mesh Shutters, Vanity Units & Office Furniture.`}
        canonicalPath="/products"
        ogImage="/images/gbp/kitchen-granite-hero.webp"
        structuredData={structuredData}
      />

      {/* HERO */}
      <section className="relative pt-32 md:pt-36 pb-section-sm md:pb-section-lg bg-charcoal overflow-hidden">
        <ResponsiveImage
          src="/images/gbp/kitchen-granite-hero.jpg"
          alt="NWI HOMES™ modular woodwork and bespoke cabinetry site installation"
          width={1280}
          height={960}
          sizes="100vw"
          loading="eager"
          decoding="async"
          className="af-hero-image absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-charcoal/75" aria-hidden="true" />
        <div className="relative z-10 max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col gap-gutter-md">
          <div className="af-hero-stagger-1 flex flex-wrap items-center gap-gutter-sm font-label text-label-md text-warm-taupe uppercase">
            <Link to="/" className="hover:text-off-white">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-warm-ivory">Products &amp; Services</span>
          </div>
          <h1 className="af-hero-stagger-2 font-display text-display-xl-mobile md:text-display-xl text-off-white max-w-4xl text-balance">
            Eight Bespoke Interior &amp; Architectural Woodwork Categories.
          </h1>
          <p className="af-hero-stagger-3 font-body text-body-md md:text-body-lg text-warm-ivory max-w-2xl text-pretty">
            Manufactured by {siteConfig.companyName} ({siteConfig.brandName}) using authorized timber, plywood, and hardware systems from {siteConfig.authorizedPartners.join(', ')}.
          </p>
        </div>
      </section>

      {/* FILTER BAR */}
      <section className="bg-off-white border-b border-outline-subtle sticky top-16 xl:top-20 z-30">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl py-gutter-md flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <div role="tablist" aria-label="Filter product categories" className="flex flex-wrap items-center gap-gutter-md md:gap-gutter-xl">
            {productGroups.map((group) => {
              const selected = activeGroup === group;
              return (
                <button
                  key={group}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveGroup(group)}
                  className={`pb-gutter-xs border-b-2 font-label text-label-md md:text-label-lg uppercase transition-colors duration-state-change ${
                    selected
                      ? 'border-charcoal text-charcoal'
                      : 'border-transparent text-ink-muted hover:text-charcoal'
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-mono-sm text-ink-muted shrink-0">
            0{visibleProducts.length} CATEGORIES
          </span>
        </div>
      </section>

      {/* PRODUCT CARDS GRID */}
      <section className="bg-warm-ivory py-section-sm md:py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          {visibleProducts.map((product, idx) => (
            <Reveal key={product.slug} delayMs={(idx % 2) * 80} className="flex min-w-0">
              <article className="w-full bg-off-white border border-outline-subtle flex flex-col justify-between overflow-hidden hover:border-warm-taupe transition-colors duration-state-change group">
                <div>
                  <Link
                    to={`/products/${product.slug}`}
                    className={`block bg-ivory-container border-b border-outline-subtle h-64 sm:h-72 flex items-center justify-center relative overflow-hidden ${
                      product.referenceImage && product.referenceImageFit === 'cover' ? '' : 'p-gutter-md'
                    }`}
                  >
                    {product.referenceImage && product.slug !== 'vanity-units' ? (
                      <ResponsiveImage
                        src={product.referenceImage}
                        alt={product.referenceImageAlt || product.title}
                        width={product.referenceImageWidth || 1200}
                        height={product.referenceImageHeight || 896}
                        sizes="(max-width: 768px) 100vw, 45vw"
                        loading="lazy"
                        decoding="async"
                        className={`w-full h-full transition-transform duration-image-zoom ease-image-zoom group-hover:scale-[1.03] ${
                          product.referenceImageFit === 'cover' ? 'object-cover object-center' : 'object-contain'
                        }`}
                      />
                    ) : (
                      <ProductElevationSvg
                        slug={product.slug}
                        className="w-full h-full max-h-56 transition-transform duration-image-zoom ease-image-zoom group-hover:scale-[1.03]"
                      />
                    )}
                  </Link>
                  <div className="p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-mono text-mono-sm text-muted-bronze-text">{product.index}</span>
                      <span className="font-label text-label-md text-ink-muted uppercase">{product.categoryTag}</span>
                    </div>
                    <h2 className="font-headline text-headline-md text-charcoal">
                      <Link
                        to={`/products/${product.slug}`}
                        className="hover:text-muted-bronze-text transition-colors duration-state-change"
                      >
                        {product.title}
                      </Link>
                    </h2>
                    <p className="font-body text-body-md text-ink-muted text-pretty">{product.summary}</p>
                    <div className="flex flex-wrap gap-1.5 pt-gutter-xs">
                      {product.authorizedBrandsUsed.map((brand) => (
                        <span
                          key={brand}
                          className="px-gutter-sm py-1 bg-warm-ivory border border-outline-subtle font-label text-[10px] text-charcoal uppercase"
                        >
                          {brand}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-gutter-lg md:px-gutter-xl pb-gutter-lg md:pb-gutter-xl pt-gutter-sm flex flex-wrap items-center gap-gutter-md border-t border-outline-subtle/60">
                  <Link
                    to={`/products/${product.slug}`}
                    className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm bg-deep-olive text-on-deep-olive font-label text-label-md uppercase rounded-xs hover:bg-charcoal transition-colors duration-state-change"
                  >
                    <span>Explore {product.shortTitle}</span>
                    <IconArrowForward className="w-4 h-4" />
                  </Link>
                  {product.hasDedicatedLayoutsRoute && (
                    <Link
                      to="/collections"
                      className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm border border-charcoal text-charcoal font-label text-label-md uppercase rounded-xs hover:bg-charcoal hover:text-off-white transition-colors duration-state-change"
                    >
                      <span>5 Kitchen Layouts</span>
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      openModal({
                        kitchenType: product.formOptionLabel,
                        requirements: `Requesting specifications & quote for ${product.title}.`,
                      })
                    }
                    className="font-label text-label-md text-charcoal uppercase border-b border-charcoal pb-0.5 hover:text-muted-bronze-text hover:border-muted-bronze-text ml-auto"
                  >
                    Request Quote
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <ScopeOfWorkTimeline bgClass="bg-off-white" />

      <FaqSection headline="Products, Boards &amp; Execution Questions." items={generalFaqs} bgClass="bg-warm-ivory" />

      <ClosingConsultationBanner
        eyebrow="Custom Fabrication · New Delhi"
        headline="Specify One Category or Full-Home Woodwork."
        description="Book a technical consultation or send your site floor plan for Modular Kitchens, Wardrobes, Doors, Frames, Vanities, or Office Furniture."
        whatsappMessage={`Hello ${siteConfig.brandName}, I would like to discuss product specifications and pricing for my project.`}
      />
    </>
  );
}
