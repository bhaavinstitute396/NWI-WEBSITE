import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ClosingConsultationBanner } from '../components/ClosingConsultationBanner';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { useConsultation } from '../context/ConsultationContext';
import { kitchenCollections, type CollectionSlug } from '../data/collections';
import { siteConfig } from '../data/siteConfig';
import { buildBreadcrumbSchema, buildOrganizationAndLocalBusinessGraph } from '../utils/schema';

export function KitchenCollectionsPage() {
  const [activeLayout, setActiveLayout] = useState<'all' | CollectionSlug>('all');
  const { openModal } = useConsultation();

  const visibleCollections =
    activeLayout === 'all'
      ? kitchenCollections
      : kitchenCollections.filter((c) => c.slug === activeLayout);

  const countLabel =
    visibleCollections.length === 1
      ? '01 CONFIGURATION'
      : `0${visibleCollections.length} CONFIGURATIONS`;

  const structuredData = buildOrganizationAndLocalBusinessGraph([
    {
      '@type': 'CollectionPage',
      name: `Kitchen Collections Catalog — ${siteConfig.brandName}`,
      description:
        'Explore L-Shaped, Island, U-Shaped, Parallel, and Straight modular kitchen configurations crafted in custom dimensions by Neelkanth Wood Industries.',
      url: `${siteConfig.canonicalBaseUrl}/collections`,
    },
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Products & Services', path: '/products' },
      { name: 'Modular Kitchen Collections', path: '/collections' },
    ]),
  ]);

  return (
    <>
      <SeoHead
        title={`Modular Kitchen Collections — ${siteConfig.brandName} (${siteConfig.companyName})`}
        description={`Five architectural modular kitchen configurations—L-Shaped, Island, U-Shaped, Parallel, and Straight—engineered by ${siteConfig.companyName} (${siteConfig.brandName}), New Delhi.`}
        canonicalPath="/collections"
        ogImage="/images/gbp/kitchen-granite-hero.webp"
        structuredData={structuredData}
      />

      {/* EDITORIAL CATALOG HERO */}
      <section className="relative pt-32 md:pt-36 pb-section-sm md:pb-section-lg bg-charcoal overflow-hidden">
        <ResponsiveImage
          src="/images/gbp/kitchen-granite-hero.jpg"
          alt="NWI HOMES™ bespoke modular kitchen installations"
          width={1280}
          height={960}
          sizes="100vw"
          loading="eager"
          decoding="async"
          className="af-hero-image absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-charcoal/70" aria-hidden="true" />
        <div className="relative z-10 max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col gap-gutter-md">
          <span className="af-hero-stagger-1 font-label text-label-md md:text-label-lg text-warm-ivory uppercase">
            Kitchen Collections Catalog
          </span>
          <h1 className="af-hero-stagger-2 font-display text-display-xl-mobile md:text-display-xl text-off-white max-w-3xl text-balance">
            Five Architectural Configurations. Tailored to Your Home.
          </h1>
          <p className="af-hero-stagger-3 font-body text-body-md md:text-body-lg text-warm-ivory max-w-2xl text-pretty">
            Every kitchen layout is engineered around room geometry, natural light, and daily cooking ergonomics—crafted in custom dimensions and curated European finishes.
          </p>
        </div>
      </section>

      {/* FILTER & QUICK-JUMP BAR */}
      <section className="bg-off-white border-b border-outline-subtle sticky top-16 xl:top-20 z-30">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl py-gutter-md flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <div
            role="tablist"
            aria-label="Filter kitchen layouts"
            className="flex flex-wrap items-center gap-gutter-md md:gap-gutter-xl"
          >
            <button
              role="tab"
              type="button"
              aria-selected={activeLayout === 'all'}
              onClick={() => setActiveLayout('all')}
              className={`pb-gutter-xs border-b-2 font-label text-label-md md:text-label-lg uppercase transition-colors duration-state-change ${
                activeLayout === 'all'
                  ? 'border-charcoal text-charcoal'
                  : 'border-transparent text-ink-muted hover:text-charcoal'
              }`}
            >
              All Layouts
            </button>
            {kitchenCollections.map((col) => {
              const selected = activeLayout === col.slug;
              return (
                <button
                  key={col.slug}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveLayout(col.slug)}
                  className={`pb-gutter-xs border-b-2 font-label text-label-md md:text-label-lg uppercase transition-colors duration-state-change ${
                    selected
                      ? 'border-charcoal text-charcoal'
                      : 'border-transparent text-ink-muted hover:text-charcoal'
                  }`}
                >
                  {col.shortTitle}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-mono-sm text-ink-muted shrink-0" id="layout-count">
            {countLabel}
          </span>
        </div>
      </section>

      {/* COLLECTION BANDS */}
      {visibleCollections.map((collection, idx) => {
        const isEvenBand = idx % 2 === 0;
        const bgClass = isEvenBand ? 'bg-warm-ivory' : 'bg-off-white';
        const cardBgClass = isEvenBand ? 'bg-off-white' : 'bg-warm-ivory';
        const imageFirstOnDesktop = idx % 2 === 0;

        const imageOrder = imageFirstOnDesktop ? 'lg:order-1' : 'lg:order-2';
        const textOrder = imageFirstOnDesktop ? 'lg:order-2' : 'lg:order-1';

        return (
          <article
            key={collection.slug}
            id={collection.slug}
            className={`collection-band ${bgClass} py-section-sm md:py-section-lg border-b border-outline-subtle`}
          >
            <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-center">
              <div className={`lg:col-span-7 min-w-0 overflow-hidden bg-taupe-container order-1 ${imageOrder}`}>
                <Reveal variant="image">
                  <Link to={`/collections/${collection.slug}`} className="block group">
                    <ResponsiveImage
                      src={collection.image}
                      alt={collection.imageAlt}
                      width={collection.width}
                      height={collection.height}
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-64 sm:h-[380px] lg:h-[500px] object-cover ${collection.imageObjectPosition || 'object-center'} transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105`}
                    />
                  </Link>
                </Reveal>
              </div>

              <div className={`lg:col-span-5 min-w-0 order-2 ${textOrder}`}>
                <Reveal delayMs={100} className="flex flex-col gap-gutter-md md:gap-gutter-lg">
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-subtle pb-gutter-sm">
                    <span className="font-mono text-mono-sm text-muted-bronze-text">{collection.index}</span>
                    <span className="font-label text-label-md text-ink-muted uppercase">
                      {collection.subtitleTag}
                    </span>
                  </div>
                  <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal">
                    <Link
                      to={`/collections/${collection.slug}`}
                      className="hover:text-muted-bronze-text transition-colors duration-state-change"
                    >
                      {collection.title}
                    </Link>
                  </h2>
                  <p className="font-body text-body-md md:text-body-lg text-ink-muted text-pretty">
                    {collection.catalogDescription}
                  </p>
                  <div className={`grid grid-cols-1 sm:grid-cols-2 gap-gutter-md ${cardBgClass} p-gutter-md md:p-gutter-lg border border-outline-subtle`}>
                    <div className="min-w-0">
                      <span className="font-label text-label-md text-ink-muted uppercase block">
                        Ideal For
                      </span>
                      <span className="font-title text-title-md text-charcoal">{collection.idealFor}</span>
                    </div>
                    <div className="min-w-0">
                      <span className="font-label text-label-md text-ink-muted uppercase block">
                        {collection.keyFeatureLabel}
                      </span>
                      <span className="font-title text-title-md text-charcoal">
                        {collection.keyFeatureValue}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                    <button
                      type="button"
                      onClick={() =>
                        openModal({
                          kitchenType: collection.title,
                          requirements: `Interested in a bespoke ${collection.title} configuration.`,
                        })
                      }
                      className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg sm:px-gutter-xl py-gutter-md bg-deep-olive text-on-deep-olive border border-deep-olive rounded-xs uppercase hover:bg-charcoal hover:border-charcoal transition-colors duration-state-change"
                    >
                      <span className="font-label text-label-lg">{collection.ctaLabel}</span>
                    </button>
                    <Link
                      to={`/collections/${collection.slug}`}
                      className="font-label text-label-lg text-charcoal uppercase border-b border-charcoal pb-gutter-xs hover:text-muted-bronze-text hover:border-muted-bronze-text"
                    >
                      Explore Layout Specs
                    </Link>
                    <Link
                      to="/projects"
                      className="font-label text-label-lg text-ink-muted uppercase border-b border-transparent pb-gutter-xs hover:text-charcoal hover:border-charcoal"
                    >
                      View Projects
                    </Link>
                  </div>
                </Reveal>
              </div>
            </div>
          </article>
        );
      })}

      {/* INTERIOR ARCHITECTURE & HARDWARE SHOWCASE */}
      <section className="bg-off-white py-section-sm md:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md md:text-label-lg text-muted-bronze-text uppercase">
              Interior Architecture
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal text-balance">
              Precision Inside Every Cabinet.
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-ink-muted text-pretty">
              Every collection is equipped with tailored internal dividers, full-extension soft-close runners, and moisture-resilient carcass construction.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
            <ResponsiveImage
              src="/images/interior-walnut-organizers.png"
              alt="Custom walnut drawer organizers"
              width={1200}
              height={896}
              sizes="(max-width: 1024px) 100vw, 35vw"
              loading="lazy"
              decoding="async"
              className="w-full h-64 md:h-72 object-cover bg-taupe-container"
            />
            <ResponsiveImage
              src="/images/material-wood-bronze.png"
              alt="Natural wood veneer and brushed bronze hardware"
              width={1024}
              height={1024}
              sizes="(max-width: 1024px) 100vw, 35vw"
              loading="lazy"
              decoding="async"
              className="w-full h-64 md:h-72 object-cover bg-taupe-container"
            />
          </div>
        </div>
      </section>

      <ClosingConsultationBanner
        eyebrow="Bespoke Planning"
        headline="Unsure Which Layout Fits Your Space?"
        description="Share your floor plan with our architectural team for a tailored layout recommendation."
      />
    </>
  );
}
