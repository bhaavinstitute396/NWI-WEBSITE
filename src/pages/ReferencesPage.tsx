import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ClosingConsultationBanner } from '../components/ClosingConsultationBanner';
import { DocumentLightbox } from '../components/DocumentLightbox';
import { IconArrowForward } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import {
  approvedMakesReferences,
  tenderReferences,
  type ApprovedMakeReferenceItem,
  type DocumentPreviewItem,
} from '../data/credentials';
import { siteConfig } from '../data/siteConfig';
import { withBase } from '../utils/assetUrl';
import { buildBreadcrumbSchema, buildOrganizationAndLocalBusinessGraph } from '../utils/schema';

type MakeFilter = 'All' | ApprovedMakeReferenceItem['category'];

const makeCategories: MakeFilter[] = [
  'All',
  'HDHMR Boards',
  'WPC / Doors / Windows / Frames',
  'Modular Kitchen / Cupboards',
  'Wooden Door Frames and Shutters',
  'Modular Kitchen and Wardrobe OEM References',
];

export function ReferencesPage() {
  const [activeMakeFilter, setActiveMakeFilter] = useState<MakeFilter>('All');
  const [activeDoc, setActiveDoc] = useState<DocumentPreviewItem | null>(null);

  const filteredMakes =
    activeMakeFilter === 'All'
      ? approvedMakesReferences
      : approvedMakesReferences.filter((item) => item.category === activeMakeFilter);

  const structuredData = buildOrganizationAndLocalBusinessGraph([
    {
      '@type': 'WebPage',
      name: `Government & Institutional Tender References — ${siteConfig.brandName}`,
      url: `${siteConfig.canonicalBaseUrl}/references`,
    },
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Government & Institutional References', path: '/references' },
    ]),
  ]);

  return (
    <>
      <SeoHead
        title={`Government & Institutional Tender References | Approved Makes — ${siteConfig.brandName}`}
        description={`Factual tender document references (CPWD, NBCC) and Approved-Makes clauses mentioning ${siteConfig.companyName} (${siteConfig.brandName}) across HDHMR boards, wooden door frames, modular kitchens, and wardrobes.`}
        canonicalPath="/references"
        ogImage="/documents/government-references/cpwd-president-estate-hdhmr-p73-thumb.webp"
        structuredData={structuredData}
      />

      {/* DARK HEADER BAND */}
      <section className="bg-charcoal text-on-charcoal pt-32 md:pt-36 pb-section-sm border-b border-warm-taupe/20">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-md text-warm-taupe uppercase">
            <Link to="/" className="hover:text-off-white">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-warm-ivory">Government &amp; Institutional References</span>
          </div>
          <span className="font-mono text-mono-sm text-warm-taupe mt-gutter-xs">
            Tender &amp; Approved-Makes Documentation Archive
          </span>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-off-white max-w-4xl text-balance">
            Government &amp; Institutional Tender References.
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-warm-ivory max-w-3xl text-pretty">
            Structured archive of Notice Inviting Tender (NIT) sheets and Approved-Makes specification clauses referencing {siteConfig.companyName} ({siteConfig.brandName}).
          </p>
        </div>
      </section>

      {/* STRICT FACTUAL DISCLAIMER BANNER */}
      <section className="bg-ivory-container border-b border-outline-subtle py-gutter-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl">
          <div className="bg-off-white border-l-4 border-deep-olive p-gutter-lg flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-muted-bronze-text uppercase">
              Documentation &amp; Representation Notice
            </span>
            <p className="font-body text-body-sm md:text-body-md text-charcoal text-pretty">
              The Notice Inviting Tender (NIT) sheets and Approved-Makes specification clauses presented on this page are factual source references documenting product categories and tender publications only. Listing an NIT or approved-makes extract does <strong>not</strong> constitute proof of contract award, project completion, government endorsement, or universal approval across all departments. Sensitive bank account details, deposit fees, digital signatures, and officer contact numbers have been redacted in public document previews.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 1: TENDER & INSTITUTIONAL REFERENCES */}
      <section className="bg-warm-ivory py-section-sm md:py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col gap-gutter-xl">
          <Reveal className="max-w-3xl flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-muted-bronze-text uppercase">
              Tender &amp; Institutional References ({tenderReferences.length} Documents)
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal">
              Notice Inviting Tender (NIT) References.
            </h2>
            <p className="font-body text-body-md text-ink-muted">
              Includes supplied CPWD and NBCC tender notice extracts covering modular kitchens, wardrobes, vanities, and door-frame scopes in Delhi NCR &amp; Haryana.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
            {tenderReferences.map((refItem, idx) => (
              <Reveal key={refItem.id} delayMs={(idx % 2) * 70} className="flex min-w-0">
                <article className="w-full bg-off-white border border-outline-subtle p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-warm-taupe transition-colors duration-state-change">
                  <div className="flex flex-col sm:flex-row gap-gutter-md items-start">
                    {refItem.document && (
                      <button
                        type="button"
                        onClick={() => setActiveDoc(refItem.document!)}
                        className="w-full sm:w-32 shrink-0 border border-outline-subtle bg-ivory-container overflow-hidden block group"
                        aria-label={`Inspect document preview for ${refItem.workTitle}`}
                      >
                        <img
                          src={withBase(refItem.document.thumbSrc)}
                          alt={refItem.document.title}
                          width={520}
                          height={720}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-44 sm:h-40 object-cover object-top transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                        />
                      </button>
                    )}

                    <div className="min-w-0 flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-muted-bronze-text uppercase">
                        {refItem.authority}
                      </span>
                      <h3 className="font-headline text-title-lg text-charcoal text-pretty">
                        {refItem.workTitle}
                      </h3>
                      <p className="font-mono text-[11px] text-charcoal">
                        Ref: {refItem.referenceNumber}
                      </p>
                      <p className="font-body text-[12px] text-ink-muted">
                        Date / Context: {refItem.dateLabel}
                      </p>
                      <p className="font-body text-body-sm text-ink-muted text-pretty mt-1">
                        {refItem.description}
                      </p>
                    </div>
                  </div>

                  {refItem.document && (
                    <div className="pt-gutter-sm border-t border-outline-subtle flex flex-wrap items-center gap-gutter-sm">
                      <button
                        type="button"
                        onClick={() => setActiveDoc(refItem.document!)}
                        className="px-gutter-md py-gutter-xs bg-deep-olive text-on-deep-olive font-label text-[11px] uppercase rounded-xs hover:bg-charcoal transition-colors duration-state-change"
                      >
                        View Supporting Document
                      </button>
                      <a
                        href={withBase(refItem.document.documentSrc)}
                        download={refItem.document.downloadName}
                        className="px-gutter-md py-gutter-xs border border-charcoal text-charcoal font-label text-[11px] uppercase rounded-xs hover:bg-charcoal hover:text-off-white transition-colors duration-state-change"
                      >
                        Download Scan
                      </a>
                    </div>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: APPROVED MAKES & MATERIAL REFERENCES */}
      <section id="approved-makes" className="bg-off-white py-section-sm md:py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col gap-gutter-xl">
          <Reveal className="max-w-3xl flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-muted-bronze-text uppercase">
              Source-Based Specification Clauses
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal">
              Approved Makes &amp; Material References.
            </h2>
            <p className="font-body text-body-md text-ink-muted text-pretty">
              Exact excerpts from supplied tender specification sheets where <strong>{siteConfig.companyName}</strong> / <strong>NEELKANTH</strong> appears under specified material or OEM clauses. Third-party brands printed within the same table rows are quoted verbatim for accuracy and are not claimed as partners of {siteConfig.brandName}.
            </p>
          </Reveal>

          {/* Category Filter Tabs */}
          <div className="overflow-x-auto">
            <div role="tablist" aria-label="Filter approved makes categories" className="flex flex-wrap items-center gap-gutter-md md:gap-gutter-xl border-b border-outline-subtle">
              {makeCategories.map((cat) => {
                const selected = activeMakeFilter === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveMakeFilter(cat)}
                    className={`pb-gutter-sm border-b-2 font-label text-label-md uppercase transition-colors duration-state-change ${
                      selected
                        ? 'border-charcoal text-charcoal'
                        : 'border-transparent text-ink-muted hover:text-charcoal'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
            {filteredMakes.map((entry, idx) => (
              <Reveal key={entry.id} delayMs={(idx % 2) * 70} className="flex min-w-0">
                <article className="w-full bg-warm-ivory border border-outline-subtle p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-warm-taupe transition-colors duration-state-change">
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-subtle pb-gutter-xs">
                      <span className="font-label text-label-md text-muted-bronze-text uppercase">
                        {entry.category}
                      </span>
                      <span className="font-mono text-mono-sm text-charcoal">{entry.pageReference}</span>
                    </div>

                    <h3 className="font-headline text-title-lg text-charcoal">{entry.materialProductTitle}</h3>
                    <p className="font-body text-body-sm text-ink-muted">
                      <strong>Source Document:</strong> {entry.sourceDocument}
                    </p>

                    <blockquote className="bg-off-white border-l-2 border-muted-bronze p-gutter-md font-mono text-[12px] text-charcoal text-pretty">
                      “{entry.exactWording}”
                    </blockquote>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-outline-subtle/70">
                    <div className="flex flex-wrap gap-gutter-sm">
                      <button
                        type="button"
                        onClick={() => setActiveDoc(entry.document)}
                        className="px-gutter-md py-gutter-xs bg-deep-olive text-on-deep-olive font-label text-[11px] uppercase rounded-xs hover:bg-charcoal transition-colors duration-state-change"
                      >
                        View Supporting Document
                      </button>
                      <a
                        href={withBase(entry.document.documentSrc)}
                        download={entry.document.downloadName}
                        className="px-gutter-md py-gutter-xs border border-charcoal text-charcoal font-label text-[11px] uppercase rounded-xs hover:bg-charcoal hover:text-off-white transition-colors duration-state-change"
                      >
                        Download Page
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="pt-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
            <span className="font-body text-body-sm text-ink-muted">
              Inspect verified ISO certificates and RA-bill quality documentation separately.
            </span>
            <Link
              to="/credentials"
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-charcoal uppercase border-b border-charcoal pb-gutter-xs hover:text-muted-bronze-text hover:border-muted-bronze-text group"
            >
              <span>Certifications &amp; Quality Assurance</span>
              <IconArrowForward className="w-4 h-4 transition-transform duration-state-change group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <ClosingConsultationBanner
        eyebrow="Institutional & Residential Enquiries"
        headline="Specify Tested Cores & Documented Craftsmanship."
        description="Connect directly with Neelkanth Wood Industries (NWI HOMES™) for BOQ-matched woodwork quotes, OEM specifications, or residential consultations."
        whatsappMessage={`Hello ${siteConfig.brandName} (${siteConfig.companyName}), I reviewed your Approved Makes & Tender References page and would like to discuss a project requirement.`}
      />

      <DocumentLightbox doc={activeDoc} onClose={() => setActiveDoc(null)} />
    </>
  );
}
