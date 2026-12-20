import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ClosingConsultationBanner } from '../components/ClosingConsultationBanner';
import { DocumentLightbox } from '../components/DocumentLightbox';
import { IconArrowForward } from '../components/Icons';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import {
  additionalPurchaseOrders,
  completedProjectCertifications,
  type DocumentPreviewItem,
} from '../data/credentials';
import { projectCategories, projects, type ProjectCategory } from '../data/projects';
import { siteConfig } from '../data/siteConfig';
import { withBase } from '../utils/assetUrl';
import { buildBreadcrumbSchema, buildOrganizationAndLocalBusinessGraph } from '../utils/schema';

export function ProjectGalleryPage() {
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectCategory>('all');
  const [activeDoc, setActiveDoc] = useState<DocumentPreviewItem | null>(null);

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.categories.includes(activeFilter));

  const structuredData = buildOrganizationAndLocalBusinessGraph([
    {
      '@type': 'CollectionPage',
      name: `Project Gallery & Case Studies — ${siteConfig.brandName}`,
      description: `Completed architectural commissions by ${siteConfig.companyName} (${siteConfig.brandName}) across modern, luxury, contemporary, compact, and island layouts.`,
      url: `${siteConfig.canonicalBaseUrl}/projects`,
    },
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Project Gallery', path: '/projects' },
    ]),
  ]);

  return (
    <>
      <SeoHead
        title={`Project Gallery & Case Studies — ${siteConfig.brandName}`}
        description={`Explore completed bespoke commissions crafted by ${siteConfig.companyName} (${siteConfig.brandName}). Inspect spatial layouts, architectural materials, and before-and-after transformations.`}
        canonicalPath="/projects"
        ogImage="/images/gbp/kitchen-island-drawers.webp"
        structuredData={structuredData}
      />

      {/* EDITORIAL GALLERY HERO */}
      <section className="relative pt-32 md:pt-36 pb-section-sm md:pb-section-lg bg-charcoal overflow-hidden">
        <ResponsiveImage
          src="/images/gbp/kitchen-island-drawers.jpg"
          alt="Completed NWI HOMES™ modular kitchen island installation"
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
            Company Project Archive
          </span>
          <h1 className="af-hero-stagger-2 font-display text-display-xl-mobile md:text-display-xl text-off-white max-w-3xl text-balance">
            Spaces We&apos;ve Brought to Life.
          </h1>
          <p className="af-hero-stagger-3 font-body text-body-md md:text-body-lg text-warm-ivory max-w-2xl text-pretty">
            Explore completed commissions crafted by {siteConfig.brandName} ({siteConfig.companyName}). Select any project below to open its full architectural case study, specifications, and transformation photographs.
          </p>
        </div>
      </section>

      {/* VERIFIED COMPLETED PROJECTS & CLIENT CERTIFICATIONS */}
      <section id="completed-certifications" className="bg-warm-ivory py-section-sm md:py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col gap-gutter-xl">
          <Reveal className="max-w-3xl flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-muted-bronze-text uppercase">
              Verified Client Execution Records
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal">
              Completed Projects &amp; Client Certifications.
            </h2>
            <p className="font-body text-body-md text-ink-muted text-pretty">
              Original completion certificates issued by principal contracting firms to {siteConfig.companyName}, presented alongside supporting purchase orders and experience assessments. Site photographs are only published where supplied.
            </p>
          </Reveal>

          <div className="flex flex-col gap-gutter-xl">
            {completedProjectCertifications.map((record, idx) => (
              <Reveal key={record.id} delayMs={idx * 70}>
                <article
                  id={`certified-${record.id}`}
                  className="bg-off-white border border-outline-subtle p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                    {/* PROMINENT COMPLETION CERTIFICATE PREVIEW */}
                    <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
                      <button
                        type="button"
                        onClick={() => setActiveDoc(record.primaryCertificate)}
                        className="w-full bg-ivory-container border border-outline-subtle overflow-hidden block group text-left"
                        aria-label={`View Completion Certificate for ${record.shortName}`}
                      >
                        <img
                          src={withBase(record.primaryCertificate.thumbSrc)}
                          alt={record.primaryCertificate.title}
                          width={520}
                          height={720}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-72 object-cover object-top transition-transform duration-image-zoom ease-image-zoom group-hover:scale-[1.03]"
                        />
                      </button>
                      <div className="flex flex-wrap gap-gutter-sm">
                        <button
                          type="button"
                          onClick={() => setActiveDoc(record.primaryCertificate)}
                          className="flex-1 min-w-[140px] px-gutter-md py-gutter-xs bg-deep-olive text-on-deep-olive font-label text-[11px] uppercase rounded-xs hover:bg-charcoal transition-colors duration-state-change"
                        >
                          View Certificate
                        </button>
                        <a
                          href={withBase(record.primaryCertificate.documentSrc)}
                          download={record.primaryCertificate.downloadName}
                          className="px-gutter-md py-gutter-xs border border-charcoal text-charcoal font-label text-[11px] uppercase rounded-xs hover:bg-charcoal hover:text-off-white transition-colors duration-state-change"
                        >
                          Download
                        </a>
                      </div>
                    </div>

                    {/* STRUCTURED PROJECT DETAILS */}
                    <div className="lg:col-span-8 flex flex-col gap-gutter-md min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-subtle pb-gutter-sm">
                        <span className="font-label text-label-md text-muted-bronze-text uppercase">
                          Client / Contractor: {record.issuingContractor}
                        </span>
                        <span className="font-mono text-mono-sm text-charcoal bg-warm-ivory border border-outline-subtle px-2.5 py-1">
                          Certified Value: {record.certifiedWorkValueShort} ({record.certifiedWorkValue})
                        </span>
                      </div>

                      <div>
                        <h3 className="font-headline text-headline-lg md:text-display-lg-mobile text-charcoal">
                          {record.shortName} — {record.projectTitle}
                        </h3>
                        <p className="font-body text-body-md text-ink-muted mt-gutter-xs text-pretty">
                          {record.overview}
                        </p>
                      </div>

                      <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md py-gutter-md border-y border-outline-subtle text-body-sm">
                        <div>
                          <dt className="font-label text-[10px] text-ink-muted uppercase">Work Category</dt>
                          <dd className="font-body font-medium text-charcoal mt-0.5">{record.workCategory}</dd>
                        </div>
                        <div>
                          <dt className="font-label text-[10px] text-ink-muted uppercase">Project Completion</dt>
                          <dd className="font-body text-charcoal mt-0.5">{record.actualCompletionDate}</dd>
                        </div>
                        <div>
                          <dt className="font-label text-[10px] text-ink-muted uppercase">Certificate Issued</dt>
                          <dd className="font-body text-charcoal mt-0.5">{record.completionCertificateDate}</dd>
                        </div>
                        <div>
                          <dt className="font-label text-[10px] text-ink-muted uppercase">Certified Completed Value</dt>
                          <dd className="font-mono font-medium text-charcoal mt-0.5">{record.certifiedWorkValue}</dd>
                        </div>
                      </dl>

                      <p className="font-body text-[12px] text-ink-muted">
                        <strong>Purchase Order Separation Note:</strong> {record.purchaseOrderSummary}. Certified completion amounts reflect verified execution recorded on the issued completion certificate.
                      </p>

                      {record.formGAssessment && (
                        <div className="bg-warm-ivory border border-outline-subtle p-gutter-md flex flex-col gap-gutter-sm">
                          <span className="font-label text-[11px] text-muted-bronze-text uppercase">
                            Documented Quality &amp; Performance Ratings — {record.formGAssessment.issuingAuthority}
                          </span>
                          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-gutter-sm">
                            {record.formGAssessment.ratings.map((item) => (
                              <div key={item.metric} className="bg-off-white border border-outline-subtle px-2.5 py-2">
                                <span className="font-label text-[10px] text-ink-muted uppercase block">{item.metric}</span>
                                <span className="font-headline text-title-md text-charcoal">{item.grade}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* SUPPORTING DOCUMENT GALLERY FOR PROJECT */}
                      <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
                        <span className="font-label text-[11px] text-charcoal uppercase">
                          Project Document Gallery ({record.supportingDocuments.length} Original Records)
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
                          {record.supportingDocuments.map((doc) => (
                            <div
                              key={doc.id}
                              className="bg-warm-ivory border border-outline-subtle p-gutter-sm flex flex-col justify-between gap-gutter-sm"
                            >
                              <div className="flex items-start gap-gutter-sm">
                                <button
                                  type="button"
                                  onClick={() => setActiveDoc(doc)}
                                  className="w-16 h-20 shrink-0 border border-outline-subtle bg-ivory-container overflow-hidden block"
                                  aria-label={`View ${doc.title}`}
                                >
                                  <img
                                    src={withBase(doc.thumbSrc)}
                                    alt={doc.title}
                                    width={200}
                                    height={260}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover object-top"
                                  />
                                </button>
                                <div className="min-w-0 flex-1">
                                  <span className="font-label text-[10px] text-muted-bronze-text uppercase block">
                                    {doc.docRole || 'Supporting Record'}
                                  </span>
                                  <h4 className="font-title text-[14px] text-charcoal leading-snug mt-0.5">
                                    {doc.title}
                                  </h4>
                                  <p className="font-body text-[11px] text-ink-muted mt-0.5">{doc.subtitle}</p>
                                </div>
                              </div>
                              <div className="flex flex-wrap gap-2 border-t border-outline-subtle/70 pt-2">
                                <button
                                  type="button"
                                  onClick={() => setActiveDoc(doc)}
                                  className="px-2.5 py-1 bg-deep-olive text-on-deep-olive font-label text-[10px] uppercase rounded-xs hover:bg-charcoal transition-colors"
                                >
                                  View Document
                                </button>
                                <a
                                  href={withBase(doc.documentSrc)}
                                  download={doc.downloadName}
                                  className="px-2.5 py-1 border border-charcoal text-charcoal font-label text-[10px] uppercase rounded-xs hover:bg-charcoal hover:text-off-white transition-colors"
                                >
                                  Download
                                </a>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* ADDITIONAL PURCHASE ORDER & WORK ORDER REFERENCES */}
          <div id="purchase-orders" className="pt-gutter-lg border-t border-outline-subtle flex flex-col gap-gutter-lg">
            <div className="max-w-3xl flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-muted-bronze-text uppercase">
                Additional Supporting Documents · Non-Completion Records
              </span>
              <h3 className="font-headline text-headline-lg text-charcoal">
                Purchase Orders &amp; Work Order References.
              </h3>
              <p className="font-body text-body-sm text-ink-muted text-pretty">
                The records below are original purchase orders and work orders issued to {siteConfig.companyName}. They are displayed strictly as order records and are not represented as project completion certificates.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
              {additionalPurchaseOrders.map((po) => (
                <article
                  key={po.id}
                  className="bg-off-white border border-outline-subtle p-gutter-md flex flex-col justify-between gap-gutter-md"
                >
                  <div className="flex flex-col gap-gutter-xs">
                    <div className="flex items-start gap-gutter-sm">
                      <button
                        type="button"
                        onClick={() => setActiveDoc(po.document)}
                        className="w-20 h-24 shrink-0 border border-outline-subtle bg-ivory-container overflow-hidden block"
                        aria-label={`View ${po.document.title}`}
                      >
                        <img
                          src={withBase(po.document.thumbSrc)}
                          alt={po.document.title}
                          width={240}
                          height={300}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top"
                        />
                      </button>
                      <div className="min-w-0 flex-1">
                        <span className="font-label text-[10px] text-muted-bronze-text uppercase block">
                          {po.documentType} · {po.orderDate}
                        </span>
                        <h4 className="font-headline text-title-lg text-charcoal mt-0.5">{po.issuingClient}</h4>
                        <p className="font-body text-[12px] text-ink-muted">{po.projectName}</p>
                      </div>
                    </div>
                    <p className="font-mono text-[11px] text-charcoal pt-2 border-t border-outline-subtle">
                      Order Value: {po.orderValue} · {po.referenceNo}
                    </p>
                    <p className="font-body text-body-sm text-ink-muted text-pretty">{po.scopeSummary}</p>
                  </div>

                  <div className="flex flex-wrap gap-gutter-sm border-t border-outline-subtle pt-gutter-sm">
                    <button
                      type="button"
                      onClick={() => setActiveDoc(po.document)}
                      className="px-gutter-md py-gutter-xs bg-deep-olive text-on-deep-olive font-label text-[11px] uppercase rounded-xs hover:bg-charcoal transition-colors"
                    >
                      View Document
                    </button>
                    <a
                      href={withBase(po.document.documentSrc)}
                      download={po.document.downloadName}
                      className="px-gutter-md py-gutter-xs border border-charcoal text-charcoal font-label text-[11px] uppercase rounded-xs hover:bg-charcoal hover:text-off-white transition-colors"
                    >
                      Download
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY FILTERS & GALLERY GRID */}
      <section className="bg-off-white py-section-sm md:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl">
          <div className="mb-gutter-xl overflow-x-auto">
            <div
              role="tablist"
              aria-label="Project categories"
              className="flex flex-wrap items-center gap-gutter-lg md:gap-gutter-xl border-b border-outline-subtle"
            >
              {projectCategories.map((cat) => {
                const selected = activeFilter === cat.key;
                return (
                  <button
                    key={cat.key}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveFilter(cat.key)}
                    className={`pb-gutter-md border-b-2 font-label text-label-md md:text-label-lg uppercase whitespace-nowrap transition-colors duration-state-change ${
                      selected
                        ? 'border-charcoal text-charcoal'
                        : 'border-transparent text-ink-muted hover:text-charcoal'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={activeFilter}
            className="af-crossfade grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg md:gap-gutter-xl"
            id="projects-grid"
          >
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.slug} delayMs={(idx % 3) * 80} className="flex min-w-0">
                <article className="w-full project-card group bg-warm-ivory border border-outline-subtle overflow-hidden flex flex-col transition-colors duration-state-change hover:border-warm-taupe">
                  <Link to={`/projects/${project.slug}`} className="overflow-hidden bg-taupe-container block">
                    <ResponsiveImage
                      src={project.heroImage}
                      alt={project.heroAlt}
                      width={project.heroImageWidth || 1200}
                      height={project.heroImageHeight || 896}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-64 md:h-72 object-cover ${project.heroObjectPosition || 'object-center'} transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105`}
                    />
                  </Link>
                  <div className="p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-xs flex-1 justify-between min-w-0">
                    <div className="min-w-0">
                      <span className="font-label text-label-md text-muted-bronze-text uppercase">
                        {project.categoryLabel}
                      </span>
                      <h2 className="font-headline text-headline-md text-charcoal mt-gutter-xs">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="hover:text-muted-bronze-text transition-colors duration-state-change"
                        >
                          {project.title}
                        </Link>
                      </h2>
                      <p className="font-body text-body-sm text-ink-muted">{project.location}</p>
                    </div>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="mt-gutter-md self-start inline-flex items-center gap-gutter-xs font-label text-label-md text-charcoal uppercase border-b border-charcoal pb-gutter-xs hover:text-muted-bronze-text hover:border-muted-bronze-text transition-colors duration-state-change"
                    >
                      <span>View Project Details</span>
                      <IconArrowForward className="w-4 h-4 transition-transform duration-state-change group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClosingConsultationBanner
        headline="Your Dream Kitchen Starts with a Conversation."
        description="Schedule a private studio walkthrough to review finishes and layouts in person."
      />

      <DocumentLightbox doc={activeDoc} onClose={() => setActiveDoc(null)} />
    </>
  );
}
