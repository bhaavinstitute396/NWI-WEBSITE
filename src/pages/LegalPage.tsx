import { Link } from 'react-router-dom';
import { IconArrowBack } from '../components/Icons';
import { SeoHead } from '../components/SeoHead';
import { siteConfig } from '../data/siteConfig';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export function LegalPage({ mode }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';

  return (
    <>
      <SeoHead
        title={`${title} — ${siteConfig.brandName} (${siteConfig.companyName})`}
        description={`${title} documentation for ${siteConfig.companyName} (${siteConfig.brandName}), ${siteConfig.address.cityPostal}.`}
        canonicalPath={isPrivacy ? '/privacy' : '/terms'}
      />

      <section className="bg-charcoal text-on-charcoal pt-32 pb-section-sm">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl">
          <span className="font-label text-label-md text-warm-taupe uppercase">
            Legal Documentation · Pre-Launch Draft
          </span>
          <h1 className="font-display text-display-xl-mobile md:text-display-lg text-off-white mt-gutter-xs">
            {title}
          </h1>
          <p className="font-body text-body-md text-warm-ivory/80 mt-gutter-sm max-w-2xl">
            {siteConfig.companyName} ({siteConfig.brandName}) · {siteConfig.address.full}
          </p>
        </div>
      </section>

      <section className="bg-warm-ivory py-section-sm md:py-section-lg">
        <div className="max-w-[840px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col gap-gutter-lg">
          <div className="border border-muted-bronze bg-ivory-container p-gutter-md font-body text-body-sm text-charcoal">
            <strong>Pre-Launch Legal Verification Notice:</strong> The structured policy sections below align with Indian Digital Personal Data Protection (DPDP) Act 2023 practices for consultation forms, and must be reviewed and approved by legal counsel along with your official Grievance Officer email prior to production launch.
          </div>

          {isPrivacy ? (
            <>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md text-charcoal">1. Data Fiduciary Identity</h2>
                <p className="font-body text-body-md text-ink-muted">
                  This website is operated by <strong>{siteConfig.companyName}</strong> under the brand <strong>{siteConfig.brandName}</strong> (GSTIN: {siteConfig.gstNumber}, MSME Udyam: {siteConfig.msmeUdyamNumber}), located at {siteConfig.address.full}.
                </p>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md text-charcoal">2. Personal Data Collected &amp; Purpose</h2>
                <p className="font-body text-body-md text-ink-muted">
                  When you submit a consultation or quote request, we collect your Full Name, Phone / WhatsApp Number, Email Address, City / Location, selected Product / Service Category, and Project Requirements solely to respond to your enquiry, arrange measurements or showroom visits, and prepare architectural quotations.
                </p>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md text-charcoal">3. Consent, Retention &amp; Rights (DPDP Act 2023)</h2>
                <p className="font-body text-body-md text-ink-muted">
                  Enquiries require explicit affirmative consent via the form checkbox. You may withdraw consent, request correction, or request erasure of your enquiry data at any time by contacting us on {siteConfig.phones[0].display} / {siteConfig.phones[1].display} or via{' '}
                  <a href={siteConfig.emails[0].href} className="underline text-charcoal hover:text-muted-bronze-text">
                    {siteConfig.emails[0].display}
                  </a>{' '}
                  /{' '}
                  <a href={siteConfig.emails[1].href} className="underline text-charcoal hover:text-muted-bronze-text">
                    {siteConfig.emails[1].display}
                  </a>
                  .
                </p>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md text-charcoal">4. Cookies &amp; Analytics</h2>
                <p className="font-body text-body-md text-ink-muted">
                  In local and essential-only mode, no advertising cookies are loaded. Any optional measurement scripts enabled during production deployment will be disclosed and governed by your cookie settings.
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md text-charcoal">1. Scope of Services</h2>
                <p className="font-body text-body-md text-ink-muted">
                  <strong>{siteConfig.companyName} ({siteConfig.brandName})</strong> manufactures and supplies custom modular kitchens, wardrobes, designer flush doors, wooden/panel/wire mesh doors, door frames, wire mesh shutters, vanity units, and office furniture made to agreed site dimensions and approved quotations.
                </p>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md text-charcoal">2. Timber, Veneer &amp; Material Variations</h2>
                <p className="font-body text-body-md text-ink-muted">
                  Natural timber veneers and wood products carry organic grain and colour variations that form part of their authentic character. Authorized channel partner brands (Kitply, Greenply, Archidply, Duroply, Hettich, Action Tesa, and Hafele) remain the trademarks of their respective owners and carry warranties strictly per respective manufacturer terms and agreed quotation sheets.
                </p>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md text-charcoal">3. Quotations, Site Readiness &amp; Handover</h2>
                <p className="font-body text-body-md text-ink-muted">
                  Final pricing, manufacturing schedules, payment milestones, and installation timelines take effect only upon written technical sign-off following final site measurements.
                </p>
              </div>
            </>
          )}

          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-gutter-xs font-label text-label-md text-charcoal uppercase border-b border-charcoal pb-gutter-xs hover:text-muted-bronze-text hover:border-muted-bronze-text"
            >
              <IconArrowBack className="w-4 h-4" />
              <span>Return Home</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
