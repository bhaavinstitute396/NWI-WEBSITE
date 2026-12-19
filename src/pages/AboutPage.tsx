import { Link } from 'react-router-dom';
import { ClosingConsultationBanner } from '../components/ClosingConsultationBanner';
import { IconArrowForward, IconMapPin, IconPhone } from '../components/Icons';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { productOfferings } from '../data/products';
import { siteConfig } from '../data/siteConfig';
import { buildBreadcrumbSchema, buildOrganizationAndLocalBusinessGraph } from '../utils/schema';

export function AboutPage() {
  const structuredData = buildOrganizationAndLocalBusinessGraph([
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ]),
  ]);

  return (
    <>
      <SeoHead
        title={`About Us — ${siteConfig.companyName} (${siteConfig.brandName})`}
        description={`${siteConfig.companyName} (${siteConfig.brandName}) — established in ${siteConfig.establishedYear} and backed by ${siteConfig.experienceStatement}. Custom modular kitchens, wardrobes, doors, door frames, vanity units & office furniture in Mundka, New Delhi.`}
        canonicalPath="/about"
        ogImage="/images/brand-intro.webp"
        structuredData={structuredData}
      />

      {/* HERO */}
      <section className="relative pt-32 md:pt-36 pb-section-sm md:pb-section-lg bg-charcoal overflow-hidden">
        <ResponsiveImage
          src="/images/brand-intro.png"
          alt="NEELKANTH WOOD INDUSTRIES — NWI HOMES architectural woodwork"
          width={896}
          height={1200}
          sizes="100vw"
          loading="eager"
          decoding="async"
          className="af-hero-image absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/75" aria-hidden="true" />
        <div className="relative z-10 max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col gap-gutter-md">
          <div className="af-hero-stagger-1 flex flex-wrap items-center gap-gutter-sm font-label text-label-md text-warm-taupe uppercase">
            <Link to="/" className="hover:text-off-white">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-warm-ivory">About Us</span>
          </div>
          <h1 className="af-hero-stagger-2 font-display text-display-xl-mobile md:text-display-xl text-off-white max-w-4xl text-balance">
            {siteConfig.companyName} — Crafting Interiors as {siteConfig.brandName}
          </h1>
          <p className="af-hero-stagger-3 font-body text-body-md md:text-body-lg text-warm-ivory max-w-2xl text-pretty">
            Formally established in {siteConfig.establishedYear} and rooted in {siteConfig.experienceStatement}, we engineer bespoke modular kitchens, wardrobes, doors, frames, vanities, and office furniture from our New Delhi facility.
          </p>
        </div>
      </section>

      {/* HERITAGE & VERIFIED CREDENTIALS */}
      <section className="bg-warm-ivory py-section-sm md:py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-center">
          <Reveal variant="image" className="lg:col-span-5 min-w-0 overflow-hidden bg-taupe-container">
            <ResponsiveImage
              src="/images/interior-walnut-organizers.png"
              alt="Precision interior woodwork joinery at NWI HOMES"
              width={1200}
              height={896}
              sizes="(max-width: 1024px) 100vw, 42vw"
              loading="lazy"
              decoding="async"
              className="w-full h-80 sm:h-[440px] object-cover"
            />
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-7 min-w-0 flex flex-col gap-gutter-md md:gap-gutter-lg">
            <span className="font-label text-label-md md:text-label-lg text-muted-bronze-text uppercase">
              Timber Heritage · Modular Execution
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal text-balance">
              Two Decades of Timber &amp; Plywood Discipline.
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-ink-muted text-pretty">
              Every enduring modular installation begins below the surface—with core board grading, moisture resistance, kiln seasoning, and hardware tolerance. With {siteConfig.experienceStatement} before expanding into turnkey interior solutions under {siteConfig.brandName} in {siteConfig.establishedYear}, {siteConfig.companyName} unites authentic material knowledge with tailored modern fabrication.
            </p>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md border-t border-b border-outline-subtle py-gutter-lg">
              <div>
                <dt className="font-label text-label-md text-ink-muted uppercase">Legal Entity</dt>
                <dd className="font-title text-title-md text-charcoal mt-1">{siteConfig.companyName}</dd>
              </div>
              <div>
                <dt className="font-label text-label-md text-ink-muted uppercase">Brand Identity</dt>
                <dd className="font-title text-title-md text-charcoal mt-1">{siteConfig.brandName} (Est. {siteConfig.establishedYear})</dd>
              </div>
              <div>
                <dt className="font-label text-label-md text-ink-muted uppercase">GST Identification Number</dt>
                <dd className="font-mono text-mono-sm text-charcoal mt-1">{siteConfig.gstNumber}</dd>
              </div>
              <div>
                <dt className="font-label text-label-md text-ink-muted uppercase">MSME Udyam Registration</dt>
                <dd className="font-mono text-mono-sm text-charcoal mt-1">{siteConfig.msmeUdyamNumber}</dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <Link
                to="/products"
                className="inline-flex items-center justify-center min-h-[44px] px-gutter-xl py-gutter-md bg-deep-olive text-on-deep-olive font-label text-label-lg uppercase rounded-xs hover:bg-charcoal transition-colors duration-state-change"
              >
                Explore All 8 Products
              </Link>
              <Link
                to="/founder"
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-charcoal uppercase border-b border-charcoal pb-gutter-xs hover:text-muted-bronze-text hover:border-muted-bronze-text transition-colors duration-state-change group"
              >
                <span>View Founder Portfolio</span>
                <IconArrowForward className="w-4 h-4 transition-transform duration-state-change group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* AUTHORIZED CHANNEL PARTNER BRANDS */}
      <section className="bg-off-white py-section-sm md:py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col gap-gutter-xl">
          <Reveal className="max-w-2xl flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md md:text-label-lg text-muted-bronze-text uppercase">
              Material Provenance
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal">
              Authorized Channel Partner Brands.
            </h2>
            <p className="font-body text-body-md text-ink-muted">
              We source core boards, plywoods, structural panels, and architectural hardware directly through authorized channel relationships:
            </p>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-gutter-md">
            {siteConfig.authorizedPartners.map((brand) => (
              <div
                key={brand}
                className="bg-warm-ivory border border-outline-subtle p-gutter-md flex items-center justify-center text-center min-h-[84px]"
              >
                <span className="font-headline text-title-md text-charcoal">{brand}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EIGHT SPECIALIZED PRODUCT LINES */}
      <section className="bg-warm-ivory py-section-sm md:py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col gap-gutter-xl">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="max-w-2xl flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-muted-bronze-text uppercase">Manufacturing Scope</span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal">
                Eight Core Architectural Offerings.
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-charcoal uppercase border-b border-charcoal pb-gutter-xs hover:text-muted-bronze-text hover:border-muted-bronze-text shrink-0"
            >
              <span>Full Products Catalog</span>
              <IconArrowForward className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            {productOfferings.map((item) => (
              <Link
                key={item.slug}
                to={item.hasDedicatedLayoutsRoute ? '/collections' : `/products/${item.slug}`}
                className="bg-off-white border border-outline-subtle p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-warm-taupe transition-colors duration-state-change group"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-muted-bronze-text">{item.index}</span>
                  <h3 className="font-headline text-headline-md text-charcoal group-hover:text-muted-bronze-text transition-colors duration-state-change">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-sm text-ink-muted">{item.summary}</p>
                </div>
                <span className="inline-flex items-center gap-gutter-xs font-label text-label-md text-charcoal uppercase">
                  <span>View Specifications</span>
                  <IconArrowForward className="w-3.5 h-3.5 transition-transform duration-state-change group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FACILITY & REGISTERED ADDRESS */}
      <section className="bg-off-white py-section-sm md:py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-center">
          <div className="flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-muted-bronze-text uppercase">Registered Facility</span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal">
              Visit Our Mundka Workshop &amp; Office.
            </h2>
            <div className="flex items-start gap-gutter-sm font-body text-body-md text-ink-muted">
              <IconMapPin className="w-5 h-5 text-deep-olive shrink-0 mt-1" />
              <span>{siteConfig.address.full}</span>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-xs">
              {siteConfig.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-md text-charcoal uppercase hover:text-muted-bronze-text"
                >
                  <IconPhone className="w-4 h-4 text-deep-olive" />
                  <span>{phone.display}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="bg-warm-ivory border border-outline-subtle p-gutter-lg flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-muted-bronze-text uppercase">Direct Connections</span>
            <p className="font-body text-body-sm text-ink-muted">
              Discuss modular kitchen layouts, full-home wardrobes, bulk flush doors, or custom timber door frames directly with the {siteConfig.companyName} team.
            </p>
            <div className="flex flex-wrap gap-gutter-md">
              <a
                href={siteConfig.address.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-gutter-lg py-gutter-sm border border-charcoal text-charcoal font-label text-label-md uppercase rounded-xs hover:bg-charcoal hover:text-off-white transition-colors duration-state-change"
              >
                Open Google Maps Directions
              </a>
              <Link
                to="/contact"
                className="px-gutter-lg py-gutter-sm bg-deep-olive text-on-deep-olive font-label text-label-md uppercase rounded-xs hover:bg-charcoal transition-colors duration-state-change"
              >
                Contact Us Page
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ClosingConsultationBanner
        eyebrow="Work With NWI HOMES™"
        headline="Built on Two Decades of Material Integrity."
        description="Speak with our team about modular kitchens, wardrobes, designer doors, door frames, vanities, or commercial office fit-outs."
        whatsappMessage={`Hello ${siteConfig.brandName} (${siteConfig.companyName}), I reviewed your About Us page and would like to discuss my interior woodwork requirements.`}
      />
    </>
  );
}
