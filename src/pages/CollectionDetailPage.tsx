import { Link, useParams } from 'react-router-dom';
import { ClosingConsultationBanner } from '../components/ClosingConsultationBanner';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { useConsultation } from '../context/ConsultationContext';
import { kitchenCollections } from '../data/collections';
import { projects } from '../data/projects';
import { siteConfig } from '../data/siteConfig';
import { buildBreadcrumbSchema, buildOrganizationAndLocalBusinessGraph } from '../utils/schema';

export function CollectionDetailPage() {
  const { category } = useParams<{ category: string }>();
  const { openModal } = useConsultation();

  const collection =
    kitchenCollections.find((c) => c.slug === category) || kitchenCollections[0];
  const otherCollections = kitchenCollections.filter((c) => c.slug !== collection.slug);
  const matchingProjects = projects.slice(0, 3);

  const structuredData = buildOrganizationAndLocalBusinessGraph([
    {
      '@type': 'Service',
      name: `${collection.title} — ${siteConfig.brandName}`,
      serviceType: `Modular Kitchens — ${collection.title}`,
      description: collection.extendedOverview,
      provider: { '@id': `${siteConfig.canonicalBaseUrl}/#organization` },
      url: `${siteConfig.canonicalBaseUrl}/collections/${collection.slug}`,
    },
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Kitchen Collections', path: '/collections' },
      { name: collection.title, path: `/collections/${collection.slug}` },
    ]),
  ]);

  return (
    <>
      <SeoHead
        title={`${collection.title} — Kitchen Collections — ${siteConfig.brandName}`}
        description={`${collection.catalogDescription} Engineered by ${siteConfig.companyName} (${siteConfig.brandName}) in custom dimensions.`}
        canonicalPath={`/collections/${collection.slug}`}
        ogImage={collection.image.replace(/\.(png|jpg)$/, '.webp')}
        structuredData={structuredData}
      />

      {/* CATEGORY HERO */}
      <section className="relative pt-32 md:pt-36 pb-section-sm md:pb-section-lg bg-charcoal overflow-hidden">
        <ResponsiveImage
          src={collection.image}
          alt={collection.imageAlt}
          width={collection.width}
          height={collection.height}
          sizes="100vw"
          loading="eager"
          decoding="async"
          className={`af-hero-image absolute inset-0 w-full h-full object-cover ${collection.imageObjectPosition || 'object-center'}`}
        />
        <div className="absolute inset-0 bg-charcoal/70" aria-hidden="true" />
        <div className="relative z-10 max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col gap-gutter-md">
          <div className="af-hero-stagger-1 flex flex-wrap items-center gap-gutter-sm font-label text-label-md text-warm-taupe uppercase">
            <Link to="/" className="hover:text-off-white">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/collections" className="hover:text-off-white">
              Kitchen Collections
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-warm-ivory">{collection.title}</span>
          </div>
          <h1 className="af-hero-stagger-2 font-display text-display-xl-mobile md:text-display-xl text-off-white max-w-3xl text-balance">
            {collection.title}
          </h1>
          <p className="af-hero-stagger-3 font-body text-body-md md:text-body-lg text-warm-ivory max-w-2xl text-pretty">
            {collection.catalogDescription}
          </p>
        </div>
      </section>

      {/* CATEGORY NAVIGATION BAR */}
      <section className="bg-off-white border-b border-outline-subtle sticky top-16 xl:top-20 z-30">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
          <nav aria-label="Kitchen categories" className="flex flex-wrap items-center gap-gutter-md md:gap-gutter-xl">
            <Link
              to="/collections"
              className="pb-gutter-xs border-b-2 border-transparent font-label text-label-md md:text-label-lg text-ink-muted hover:text-charcoal uppercase"
            >
              All Layouts
            </Link>
            {kitchenCollections.map((item) => {
              const isCurrent = item.slug === collection.slug;
              return (
                <Link
                  key={item.slug}
                  to={`/collections/${item.slug}`}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`pb-gutter-xs border-b-2 font-label text-label-md md:text-label-lg uppercase transition-colors duration-state-change ${
                    isCurrent
                      ? 'border-charcoal text-charcoal'
                      : 'border-transparent text-ink-muted hover:text-charcoal'
                  }`}
                >
                  {item.shortTitle}
                </Link>
              );
            })}
          </nav>
          <span className="font-mono text-mono-sm text-ink-muted">{collection.index}</span>
        </div>
      </section>

      {/* ARCHITECTURAL OVERVIEW & SPECIFICATIONS */}
      <section className="bg-warm-ivory py-section-sm md:py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="overflow-hidden bg-taupe-container">
              <ResponsiveImage
                src={collection.image}
                alt={collection.imageAlt}
                width={collection.width}
                height={collection.height}
                sizes="(max-width: 1024px) 100vw, 58vw"
                loading="lazy"
                decoding="async"
                className="w-full h-64 sm:h-[400px] lg:h-[480px] object-cover"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
              <ResponsiveImage
                src="/images/interior-walnut-organizers.png"
                alt="Custom interior drawer organization"
                width={1200}
                height={896}
                sizes="(max-width: 640px) 100vw, 28vw"
                loading="lazy"
                decoding="async"
                className="w-full h-56 object-cover bg-taupe-container"
              />
              <ResponsiveImage
                src="/images/material-wood-bronze.png"
                alt="Architectural veneer and brushed bronze hardware"
                width={1024}
                height={1024}
                sizes="(max-width: 640px) 100vw, 28vw"
                loading="lazy"
                decoding="async"
                className="w-full h-56 object-cover bg-taupe-container"
              />
            </div>
          </div>

          <div className="lg:col-span-5 bg-off-white border border-outline-subtle p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
            <div>
              <span className="font-label text-label-md text-muted-bronze-text uppercase">
                {collection.subtitleTag}
              </span>
              <h2 className="font-headline text-headline-md text-charcoal mt-gutter-xs">
                Architectural Overview
              </h2>
            </div>
            <p className="font-body text-body-md text-ink-muted text-pretty">
              {collection.extendedOverview}
            </p>

            <dl className="flex flex-col gap-gutter-md border-t border-outline-subtle pt-gutter-md">
              <div className="flex flex-col sm:flex-row sm:justify-between gap-gutter-xs sm:gap-gutter-md border-b border-outline-subtle pb-gutter-sm">
                <dt className="font-label text-label-md text-ink-muted uppercase shrink-0">Ideal For</dt>
                <dd className="font-title text-title-md text-charcoal sm:text-right">{collection.idealFor}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-gutter-xs sm:gap-gutter-md border-b border-outline-subtle pb-gutter-sm">
                <dt className="font-label text-label-md text-ink-muted uppercase shrink-0">
                  {collection.keyFeatureLabel}
                </dt>
                <dd className="font-title text-title-md text-charcoal sm:text-right">
                  {collection.keyFeatureValue}
                </dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-gutter-xs sm:gap-gutter-md border-b border-outline-subtle pb-gutter-sm">
                <dt className="font-label text-label-md text-ink-muted uppercase shrink-0">Footprint</dt>
                <dd className="font-title text-title-md text-charcoal sm:text-right">
                  {collection.recommendedDimensions}
                </dd>
              </div>
              <div className="flex flex-col gap-gutter-xs border-b border-outline-subtle pb-gutter-sm">
                <dt className="font-label text-label-md text-ink-muted uppercase">
                  Ergonomic Highlight
                </dt>
                <dd className="font-body text-body-sm text-charcoal">
                  {collection.ergonomicHighlight}
                </dd>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <dt className="font-label text-label-md text-ink-muted uppercase">
                  Recommended Finishes
                </dt>
                <dd className="font-body text-body-sm text-charcoal">
                  {collection.compatibleFinishes.join(' · ')}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() =>
                openModal({
                  kitchenType: collection.title,
                  requirements: `Requesting a custom floor plan consultation for ${collection.title}.`,
                })
              }
              className="w-full min-h-[44px] py-gutter-md bg-deep-olive text-on-deep-olive font-label text-label-lg uppercase rounded-xs hover:bg-charcoal transition-colors duration-state-change"
            >
              {collection.ctaLabel}
            </button>
          </div>
        </div>
      </section>

      {/* COMPLETED INSPIRATION & OTHER CONFIGURATIONS */}
      <section className="bg-off-white py-section-sm md:py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <span className="font-label text-label-md text-muted-bronze-text uppercase">
                Other Configurations
              </span>
              <h2 className="font-display text-display-lg-mobile md:text-headline-lg text-charcoal mt-gutter-xs">
                Explore All Kitchen Layouts
              </h2>
            </div>
            <Link
              to="/projects"
              className="font-label text-label-md text-charcoal uppercase border-b border-charcoal pb-gutter-xs hover:text-muted-bronze-text hover:border-muted-bronze-text"
            >
              Browse Completed Projects
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {otherCollections.map((item, idx) => (
              <Reveal key={item.slug} delayMs={idx * 80} className="flex min-w-0">
                <Link
                  to={`/collections/${item.slug}`}
                  className="w-full group bg-warm-ivory border border-outline-subtle overflow-hidden flex flex-col transition-colors duration-state-change hover:border-warm-taupe"
                >
                  <div className="overflow-hidden bg-taupe-container">
                    <ResponsiveImage
                      src={item.image}
                      alt={item.imageAlt}
                      width={item.width}
                      height={item.height}
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-48 object-cover ${item.imageObjectPosition || 'object-center'} transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105`}
                    />
                  </div>
                  <div className="p-gutter-md flex flex-col gap-gutter-xs min-w-0">
                    <span className="font-mono text-mono-sm text-muted-bronze-text">{item.index}</span>
                    <h3 className="font-headline text-title-lg text-charcoal">{item.title}</h3>
                    <span className="font-body text-body-sm text-ink-muted">{item.idealFor}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-gutter-2xl pt-gutter-xl border-t border-outline-subtle">
            <span className="font-label text-label-md text-muted-bronze-text uppercase block mb-gutter-md">
              Featured Studio Case Studies
            </span>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg">
              {matchingProjects.map((project, idx) => (
                <Reveal key={project.slug} delayMs={idx * 80} className="flex min-w-0">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="w-full group bg-warm-ivory border border-outline-subtle p-gutter-md flex items-center gap-gutter-md hover:border-charcoal transition-colors duration-state-change"
                  >
                    <ResponsiveImage
                      src={project.heroImage}
                      alt={project.heroAlt}
                      width={1200}
                      height={896}
                      sizes="80px"
                      loading="lazy"
                      decoding="async"
                      className="w-20 h-20 shrink-0 object-cover bg-taupe-container"
                    />
                    <div className="min-w-0 break-words">
                      <span className="font-label text-label-md text-muted-bronze-text uppercase block">
                        {project.categoryLabel}
                      </span>
                      <span className="font-headline text-title-lg text-charcoal block">
                        {project.title}
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ClosingConsultationBanner
        eyebrow="Bespoke Planning"
        headline={`Planning a ${collection.title}?`}
        description="Share your floor plan with our design team for custom layout sizing, finish samples, and budget guidance."
        kitchenType={collection.title}
        whatsappMessage={`Hello ${siteConfig.brandName}, I would like to discuss a custom ${collection.title}.`}
      />
    </>
  );
}
