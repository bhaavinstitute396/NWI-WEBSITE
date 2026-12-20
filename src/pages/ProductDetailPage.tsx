import { Link, useParams } from 'react-router-dom';
import { ClosingConsultationBanner } from '../components/ClosingConsultationBanner';
import { IconArrowForward } from '../components/Icons';
import { ProductElevationSvg } from '../components/ProductElevationSvg';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { Reveal } from '../components/Reveal';
import { ScopeOfWorkTimeline } from '../components/ScopeOfWorkTimeline';
import { SeoHead } from '../components/SeoHead';
import { useConsultation } from '../context/ConsultationContext';
import { approvedMakesReferences } from '../data/credentials';
import { productOfferings } from '../data/products';
import { siteConfig } from '../data/siteConfig';
import { buildBreadcrumbSchema, buildOrganizationAndLocalBusinessGraph } from '../utils/schema';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { openModal } = useConsultation();

  const product = productOfferings.find((p) => p.slug === slug);

  if (!product) {
    return (
      <>
        <SeoHead
          title={`Product Not Found — ${siteConfig.brandName}`}
          description="The requested product category could not be located."
          canonicalPath={`/products/${slug || ''}`}
        />
        <section className="bg-warm-ivory pt-36 pb-section-lg">
          <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col gap-gutter-md items-start">
            <span className="font-label text-label-md text-muted-bronze-text uppercase">Catalog Notice</span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal">
              Product Category Not Found
            </h1>
            <Link
              to="/products"
              className="px-gutter-xl py-gutter-md bg-deep-olive text-on-deep-olive font-label text-label-lg uppercase rounded-xs hover:bg-charcoal"
            >
              View All 8 Product Categories
            </Link>
          </div>
        </section>
      </>
    );
  }

  const otherProducts = productOfferings.filter((p) => p.slug !== product.slug);

  const structuredData = buildOrganizationAndLocalBusinessGraph([
    {
      '@type': 'Service',
      name: `${product.title} — ${siteConfig.brandName}`,
      serviceType: product.title,
      description: product.overview,
      provider: { '@id': `${siteConfig.canonicalBaseUrl}/#organization` },
      areaServed: ['New Delhi', 'Delhi NCR'],
      url: `${siteConfig.canonicalBaseUrl}/products/${product.slug}`,
    },
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Products & Services', path: '/products' },
      { name: product.title, path: `/products/${product.slug}` },
    ]),
  ]);

  return (
    <>
      <SeoHead
        title={`${product.title} — ${siteConfig.brandName} (${siteConfig.companyName})`}
        description={`${product.summary} Crafted by ${siteConfig.companyName}, Mundka, New Delhi with authorized channel partner brands (${product.authorizedBrandsUsed.join(', ')}).`}
        canonicalPath={`/products/${product.slug}`}
        ogImage={product.referenceImage ? product.referenceImage.replace(/\.(png|jpg)$/, '.webp') : '/images/gbp/kitchen-granite-hero.webp'}
        structuredData={structuredData}
      />

      {/* DARK HEADER BAND */}
      <section className="bg-charcoal text-on-charcoal pt-28 md:pt-32 pb-section-sm border-b border-warm-taupe/20">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-md text-warm-taupe uppercase">
            <Link to="/" className="hover:text-off-white">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/products" className="hover:text-off-white">Products &amp; Services</Link>
            <span aria-hidden="true">/</span>
            <span className="text-warm-ivory">{product.title}</span>
          </div>
          <span className="font-mono text-mono-sm text-warm-taupe mt-gutter-xs">{product.index} · {product.categoryTag}</span>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-off-white max-w-4xl text-balance">
            {product.title}
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-warm-ivory max-w-2xl text-pretty">
            {product.summary}
          </p>
        </div>
      </section>

      {/* QUICK CATEGORY SWITCHER */}
      <section className="bg-off-white border-b border-outline-subtle sticky top-16 xl:top-20 z-30">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl py-gutter-sm overflow-x-auto">
          <nav aria-label="Product categories" className="flex items-center gap-gutter-lg whitespace-nowrap">
            {productOfferings.map((item) => {
              const current = item.slug === product.slug;
              return (
                <Link
                  key={item.slug}
                  to={`/products/${item.slug}`}
                  aria-current={current ? 'page' : undefined}
                  className={`py-gutter-xs border-b-2 font-label text-label-md uppercase transition-colors duration-state-change ${
                    current
                      ? 'border-charcoal text-charcoal'
                      : 'border-transparent text-ink-muted hover:text-charcoal'
                  }`}
                >
                  {item.shortTitle}
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      {/* ARCHITECTURAL ELEVATION + SPECIFICATIONS */}
      <section className="bg-warm-ivory py-section-sm md:py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-start">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="bg-off-white border border-outline-subtle p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between border-b border-outline-subtle pb-gutter-sm">
                <span className="font-mono text-mono-sm text-muted-bronze-text">TECHNICAL ELEVATION</span>
                <span className="font-label text-label-md text-ink-muted uppercase">{product.shortTitle}</span>
              </div>
              <div className="bg-warm-ivory p-gutter-lg h-64 sm:h-72 flex items-center justify-center">
                <ProductElevationSvg slug={product.slug} />
              </div>
              <p className="font-body text-body-sm text-ink-muted">{product.photographyNotice}</p>
            </div>

            {product.referenceImage && (
              <div className="overflow-hidden border border-outline-subtle bg-ivory-container group">
                <ResponsiveImage
                  src={product.referenceImage}
                  alt={product.referenceImageAlt || product.title}
                  width={product.referenceImageWidth || 1200}
                  height={product.referenceImageHeight || 896}
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  loading="lazy"
                  decoding="async"
                  className={`w-full transition-transform duration-image-zoom ease-image-zoom group-hover:scale-[1.02] ${
                    product.referenceImageFit === 'contain'
                      ? 'h-72 sm:h-96 object-contain p-gutter-sm'
                      : 'h-64 sm:h-80 object-cover object-center'
                  }`}
                />
              </div>
            )}

            {product.secondaryImage && (
              <div className="overflow-hidden border border-outline-subtle bg-ivory-container group">
                <ResponsiveImage
                  src={product.secondaryImage}
                  alt={product.secondaryImageAlt || `${product.title} additional view`}
                  width={product.secondaryImageWidth || 1200}
                  height={product.secondaryImageHeight || 896}
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  loading="lazy"
                  decoding="async"
                  className={`w-full transition-transform duration-image-zoom ease-image-zoom group-hover:scale-[1.02] ${
                    product.referenceImageFit === 'contain'
                      ? 'h-72 sm:h-96 object-contain p-gutter-sm'
                      : 'h-64 sm:h-80 object-cover object-center'
                  }`}
                />
              </div>
            )}
          </div>

          <Reveal className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-muted-bronze-text uppercase">
                Architectural Overview
              </span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal">
                Precision Built for Daily Performance.
              </h2>
              <p className="font-body text-body-md md:text-body-lg text-ink-muted text-pretty">
                {product.overview}
              </p>
              <p className="font-body text-body-md text-ink-muted text-pretty">{product.craftNote}</p>
            </div>

            <div>
              <span className="font-label text-label-md text-charcoal uppercase block mb-gutter-sm">
                Typical Applications
              </span>
              <ul className="flex flex-wrap gap-gutter-sm">
                {product.applications.map((app) => (
                  <li
                    key={app}
                    className="px-gutter-md py-gutter-xs bg-off-white border border-outline-subtle font-body text-body-sm text-charcoal"
                  >
                    {app}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-off-white border border-outline-subtle p-gutter-lg">
              <span className="font-label text-label-md text-muted-bronze-text uppercase block mb-gutter-md">
                Technical Specifications
              </span>
              <dl className="flex flex-col divide-y divide-outline-subtle">
                {product.specifications.map((spec) => (
                  <div key={spec.label} className="py-gutter-sm grid grid-cols-1 sm:grid-cols-12 gap-gutter-xs sm:gap-gutter-md">
                    <dt className="sm:col-span-4 font-label text-label-md text-charcoal uppercase">{spec.label}</dt>
                    <dd className="sm:col-span-8 font-body text-body-sm text-ink-muted">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <button
                type="button"
                onClick={() =>
                  openModal({
                    kitchenType: product.formOptionLabel,
                    requirements: `Requesting design specifications and quotation for ${product.title}.`,
                  })
                }
                className="min-h-[44px] px-gutter-xl py-gutter-md bg-deep-olive text-on-deep-olive font-label text-label-lg uppercase rounded-xs hover:bg-charcoal transition-colors duration-state-change"
              >
                Request {product.shortTitle} Consultation
              </button>
              {product.hasDedicatedLayoutsRoute && (
                <Link
                  to="/collections"
                  className="min-h-[44px] inline-flex items-center justify-center px-gutter-xl py-gutter-md border border-charcoal text-charcoal font-label text-label-lg uppercase rounded-xs hover:bg-charcoal hover:text-off-white transition-colors duration-state-change"
                >
                  Browse 5 Kitchen Layouts
                </Link>
              )}
              <Link
                to="/references#approved-makes"
                className="font-label text-label-md text-charcoal uppercase border-b border-charcoal pb-0.5 hover:text-muted-bronze-text"
              >
                Approved-Makes Clauses ({approvedMakesReferences.length})
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <ScopeOfWorkTimeline bgClass="bg-off-white" />

      {/* OTHER PRODUCT CATEGORIES */}
      <section className="bg-off-white py-section-sm md:py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex items-end justify-between gap-gutter-md">
            <div>
              <span className="font-label text-label-md text-muted-bronze-text uppercase">Complete Offering</span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal mt-gutter-xs">
                Other {siteConfig.brandName} Product Lines.
              </h2>
            </div>
            <Link to="/products" className="font-label text-label-md text-charcoal uppercase border-b border-charcoal pb-0.5 hover:text-muted-bronze-text">
              View All 8 Categories
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            {otherProducts.slice(0, 4).map((item) => (
              <Link
                key={item.slug}
                to={`/products/${item.slug}`}
                className="bg-warm-ivory border border-outline-subtle p-gutter-lg flex flex-col justify-between gap-gutter-sm hover:border-warm-taupe transition-colors duration-state-change group"
              >
                <div>
                  <span className="font-mono text-mono-sm text-muted-bronze-text">{item.index}</span>
                  <h3 className="font-headline text-title-lg text-charcoal mt-gutter-xs group-hover:text-muted-bronze-text">
                    {item.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-gutter-xs font-label text-label-md text-charcoal uppercase">
                  <span>Inspect Category</span>
                  <IconArrowForward className="w-3.5 h-3.5 transition-transform duration-state-change group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ClosingConsultationBanner
        eyebrow={product.title}
        headline={`Custom ${product.title} Tailored to Your Site Dimensions.`}
        description={`Speak directly with ${siteConfig.companyName} (${siteConfig.brandName}) in New Delhi about board selection, hardware, and schedules.`}
        kitchenType={product.formOptionLabel}
        whatsappMessage={`Hello ${siteConfig.brandName}, I am interested in ${product.title} and would like to share dimensions for a consultation.`}
      />
    </>
  );
}
