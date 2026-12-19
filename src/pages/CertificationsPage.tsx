import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ClosingConsultationBanner } from '../components/ClosingConsultationBanner';
import { DocumentLightbox } from '../components/DocumentLightbox';
import { IconArrowForward } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import {
  companyCertificates,
  companyProfileDocument,
  qualityClauseDocument,
  qualityDocumentationRequirements,
  type DocumentPreviewItem,
} from '../data/credentials';
import { siteConfig } from '../data/siteConfig';
import { withBase } from '../utils/assetUrl';
import { buildBreadcrumbSchema, buildOrganizationAndLocalBusinessGraph } from '../utils/schema';

export function CertificationsPage() {
  const [activeDoc, setActiveDoc] = useState<DocumentPreviewItem | null>(null);

  const publishedCertificates = companyCertificates.filter((c) => c.published);

  const structuredData = buildOrganizationAndLocalBusinessGraph([
    {
      '@type': 'WebPage',
      name: `Certifications, Registrations & Company Credentials — ${siteConfig.brandName}`,
      url: `${siteConfig.canonicalBaseUrl}/credentials`,
    },
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Certifications & Credentials', path: '/credentials' },
    ]),
  ]);

  return (
    <>
      <SeoHead
        title={`Certifications, Registrations & Company Credentials — ${siteConfig.brandName} (${siteConfig.companyName})`}
        description={`Official company credentials, ISO 9001:2015, ISO 14001:2015, ISO 45001:2018, ISO 50001:2018, ANSI/BIFMA, GREEN-GRIHA, Green Guard & AIOTA certificates, GSTIN ${siteConfig.gstNumber}, MSME Udyam ${siteConfig.msmeUdyamNumber}, and Quality Assurance documentation for ${siteConfig.companyName}.`}
        canonicalPath="/credentials"
        ogImage="/documents/certifications/iso-9001-2015-thumb.webp"
        structuredData={structuredData}
      />

      {/* HEADER BAND */}
      <section className="bg-charcoal text-on-charcoal pt-32 md:pt-36 pb-section-sm border-b border-warm-taupe/20">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-md text-warm-taupe uppercase">
            <Link to="/" className="hover:text-off-white">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-warm-ivory">Certifications &amp; Credentials</span>
          </div>
          <span className="font-mono text-mono-sm text-warm-taupe mt-gutter-xs">
            {siteConfig.companyName} · {siteConfig.brandName}
          </span>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-off-white max-w-4xl text-balance">
            Certifications, Registrations &amp; Company Credentials.
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-warm-ivory max-w-2xl text-pretty">
            Verified statutory registrations, authentic management-system &amp; compliance certificates, and structured billing quality documentation held by {siteConfig.companyName}.
          </p>
        </div>
      </section>

      {/* STATUTORY REGISTRATIONS SUMMARY */}
      <section className="bg-warm-ivory py-section-sm md:py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col gap-gutter-xl">
          <Reveal className="max-w-3xl flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-muted-bronze-text uppercase">
              Statutory Entity Records
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal">
              Registered Legal &amp; Tax Identification.
            </h2>
            <p className="font-body text-body-md text-ink-muted">
              Only verified registration numbers are listed below. Original GST and MSME Udyam PDF scans are kept unpublished until original certificates are uploaded.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <div className="bg-off-white border border-outline-subtle p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-muted-bronze-text uppercase">Legal Entity &amp; Trademark</span>
              <h3 className="font-headline text-headline-md text-charcoal">{siteConfig.companyName}</h3>
              <p className="font-body text-body-sm text-ink-muted">
                Consumer Brand: <strong>{siteConfig.brandName}</strong> · Founded {siteConfig.establishedYear} ({siteConfig.experienceStatement})
              </p>
            </div>

            <div className="bg-off-white border border-outline-subtle p-gutter-lg flex flex-col justify-between gap-gutter-sm">
              <div>
                <span className="font-label text-label-md text-muted-bronze-text uppercase">GST Registration Number</span>
                <p className="font-mono text-title-lg text-charcoal mt-gutter-xs">{siteConfig.gstNumber}</p>
                <p className="font-body text-body-sm text-ink-muted mt-gutter-xs">
                  Goods and Services Tax registration on record for {siteConfig.companyName}.
                </p>
              </div>
              <span className="font-label text-[11px] text-ink-muted uppercase border-t border-outline-subtle pt-gutter-xs">
                Certificate Scan Status: Pending Owner Upload
              </span>
            </div>

            <div className="bg-off-white border border-outline-subtle p-gutter-lg flex flex-col justify-between gap-gutter-sm">
              <div>
                <span className="font-label text-label-md text-muted-bronze-text uppercase">MSME Udyam Registration</span>
                <p className="font-mono text-title-lg text-charcoal mt-gutter-xs">{siteConfig.msmeUdyamNumber}</p>
                <p className="font-body text-body-sm text-ink-muted mt-gutter-xs">
                  Ministry of Micro, Small &amp; Medium Enterprises Udyam number on record.
                </p>
              </div>
              <span className="font-label text-[11px] text-ink-muted uppercase border-t border-outline-subtle pt-gutter-xs">
                Certificate Scan Status: Pending Owner Upload
              </span>
            </div>
          </div>

          {/* COMPANY PROFILE BROCHURE DOCUMENT CARD */}
          <div className="bg-off-white border border-outline-subtle p-gutter-lg md:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
            <div className="lg:col-span-3 overflow-hidden border border-outline-subtle bg-ivory-container">
              <img
                src={withBase(companyProfileDocument.thumbSrc)}
                alt={companyProfileDocument.title}
                width={520}
                height={775}
                loading="lazy"
                decoding="async"
                className="w-full h-56 object-cover object-top"
              />
            </div>
            <div className="lg:col-span-9 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-muted-bronze-text uppercase">
                {companyProfileDocument.subtitle}
              </span>
              <h3 className="font-headline text-headline-md text-charcoal">{companyProfileDocument.title}</h3>
              <p className="font-body text-body-md text-ink-muted">{companyProfileDocument.description}</p>
              <div className="flex flex-wrap gap-gutter-md pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => setActiveDoc(companyProfileDocument)}
                  className="px-gutter-lg py-gutter-sm bg-deep-olive text-on-deep-olive font-label text-label-md uppercase rounded-xs hover:bg-charcoal transition-colors duration-state-change"
                >
                  View Document
                </button>
                <a
                  href={withBase(companyProfileDocument.documentSrc)}
                  download={companyProfileDocument.downloadName}
                  className="px-gutter-lg py-gutter-sm border border-charcoal text-charcoal font-label text-label-md uppercase rounded-xs hover:bg-charcoal hover:text-off-white transition-colors duration-state-change"
                >
                  Download Copy
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VERIFIED ISO & COMPLIANCE CERTIFICATES GALLERY */}
      <section className="bg-off-white py-section-sm md:py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col gap-gutter-xl">
          <Reveal className="max-w-3xl flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-muted-bronze-text uppercase">
              Supplied Original Certificate Scans ({publishedCertificates.length})
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal">
              Quality, Safety, Energy &amp; Compliance Certificates.
            </h2>
            <p className="font-body text-body-md text-ink-muted">
              Authentic supplied certificates issued to {siteConfig.companyName} at Khasra No. 584, Village Hiran Kudna, New Delhi – 110041. Click any document to inspect full details or download.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {publishedCertificates.map((cert, idx) => (
              <Reveal key={cert.id} delayMs={(idx % 4) * 60} className="flex min-w-0">
                <article className="w-full bg-warm-ivory border border-outline-subtle flex flex-col justify-between overflow-hidden hover:border-warm-taupe transition-colors duration-state-change">
                  <div>
                    <button
                      type="button"
                      onClick={() => setActiveDoc(cert)}
                      className="w-full bg-ivory-container border-b border-outline-subtle overflow-hidden block group text-left"
                      aria-label={`View full scan of ${cert.title}`}
                    >
                      <img
                        src={withBase(cert.thumbSrc)}
                        alt={`${cert.title} certificate scan`}
                        width={520}
                        height={760}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-64 object-cover object-top transition-transform duration-image-zoom ease-image-zoom group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="p-gutter-md flex flex-col gap-gutter-xs">
                      <span className="font-mono text-[11px] text-muted-bronze-text">
                        Cert. {cert.certificateNumber}
                      </span>
                      <h3 className="font-headline text-title-lg text-charcoal">{cert.title}</h3>
                      <p className="font-body text-body-sm text-ink-muted">{cert.issuingAuthority}</p>
                      <p className="font-body text-[12px] text-ink-muted pt-1">
                        Issued {cert.issueDate} · Valid until {cert.validUntil}
                      </p>
                    </div>
                  </div>

                  <div className="px-gutter-md pb-gutter-md pt-gutter-sm border-t border-outline-subtle/70 flex flex-wrap items-center gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => setActiveDoc(cert)}
                      className="px-gutter-md py-gutter-xs bg-deep-olive text-on-deep-olive font-label text-[11px] uppercase rounded-xs hover:bg-charcoal transition-colors duration-state-change"
                    >
                      View Document
                    </button>
                    <a
                      href={withBase(cert.documentSrc)}
                      download={cert.downloadName}
                      className="px-gutter-md py-gutter-xs border border-charcoal text-charcoal font-label text-[11px] uppercase rounded-xs hover:bg-charcoal hover:text-off-white transition-colors duration-state-change"
                    >
                      Download
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* QUALITY ASSURANCE & CONTRACT-SPECIFIC WARRANTY DOCUMENTATION */}
      <section id="quality-assurance" className="bg-warm-ivory py-section-sm md:py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <Reveal className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-label text-label-md text-muted-bronze-text uppercase">
                Quality Assurance &amp; Contract Clauses
              </span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal">
                Material Verification &amp; Warranty Transparency.
              </h2>
              <p className="font-body text-body-md text-ink-muted text-pretty">
                Institutional contract specifications supplied in our reference documentation establish clear material traceability with every running account (RA) bill submission.
              </p>

              <div className="bg-off-white border border-muted-bronze p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-muted-bronze-text uppercase">
                  Warranty Scope Clarification (Clause 3.6)
                </span>
                <p className="font-body text-body-sm text-charcoal text-pretty">
                  In supplied tender Clause 3.6 (Page 84, Sector-28 Faridabad NIT), a minimum 5-year comprehensive manufacturer’s warranty is specified as a <strong>contract-specific obligation</strong> for that referenced tender work. Product warranties across NWI HOMES™ residential and commercial commissions vary by project specification, core grade, hardware OEM, and written quotation terms.
                </p>
              </div>

              <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => setActiveDoc(qualityClauseDocument)}
                  className="px-gutter-lg py-gutter-sm bg-deep-olive text-on-deep-olive font-label text-label-md uppercase rounded-xs hover:bg-charcoal transition-colors duration-state-change"
                >
                  View Clause Page 84
                </button>
                <a
                  href={withBase(qualityClauseDocument.documentSrc)}
                  download={qualityClauseDocument.downloadName}
                  className="px-gutter-lg py-gutter-sm border border-charcoal text-charcoal font-label text-label-md uppercase rounded-xs hover:bg-charcoal hover:text-off-white transition-colors duration-state-change"
                >
                  Download Page 84
                </a>
              </div>
            </Reveal>

            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              {qualityDocumentationRequirements.map((item, idx) => (
                <Reveal key={item.code} delayMs={idx * 60}>
                  <div className="bg-off-white border border-outline-subtle p-gutter-lg flex flex-col sm:flex-row sm:items-center gap-gutter-md">
                    <span className="font-mono text-mono-sm text-muted-bronze-text shrink-0">{item.code}</span>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-title text-title-md text-charcoal">{item.title}</h3>
                      <p className="font-body text-body-sm text-ink-muted">{item.detail}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="pt-gutter-md border-t border-outline-subtle flex flex-wrap items-center justify-between gap-gutter-md">
            <span className="font-body text-body-sm text-ink-muted">
              Also inspect official NIT notices &amp; Approved-Makes clauses on the dedicated institutional references page.
            </span>
            <Link
              to="/references"
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-charcoal uppercase border-b border-charcoal pb-gutter-xs hover:text-muted-bronze-text hover:border-muted-bronze-text group"
            >
              <span>Government &amp; Institutional References</span>
              <IconArrowForward className="w-4 h-4 transition-transform duration-state-change group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <ClosingConsultationBanner
        eyebrow="NWI HOMES™ · NEELKANTH WOOD INDUSTRIES"
        headline="Verified Documentation. Disciplined Woodwork Execution."
        description="Contact our team for custom manufacturing quotes, material test certificates, or residential & commercial consultations."
        whatsappMessage={`Hello ${siteConfig.brandName} (${siteConfig.companyName}), I reviewed your Certifications & Credentials page and would like to connect with your team.`}
      />

      <DocumentLightbox doc={activeDoc} onClose={() => setActiveDoc(null)} />
    </>
  );
}
