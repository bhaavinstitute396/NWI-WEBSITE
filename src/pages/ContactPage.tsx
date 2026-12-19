import { Link } from 'react-router-dom';
import { ConsultationForm } from '../components/ConsultationForm';
import { FaqSection } from '../components/FaqSection';
import { IconArrowForward, IconMapPin, IconPhone } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { generalFaqs } from '../data/products';
import { siteConfig } from '../data/siteConfig';
import { trackEvent } from '../utils/analytics';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildOrganizationAndLocalBusinessGraph,
} from '../utils/schema';

export function ContactPage() {
  const structuredData = buildOrganizationAndLocalBusinessGraph([
    {
      '@type': 'ContactPage',
      name: `Contact Us — ${siteConfig.brandName} (${siteConfig.companyName})`,
      url: `${siteConfig.canonicalBaseUrl}/contact`,
    },
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Contact Us', path: '/contact' },
    ]),
    buildFaqSchema(generalFaqs),
  ]);

  return (
    <>
      <SeoHead
        title={`Contact Us — ${siteConfig.brandName} (${siteConfig.companyName}) | Mundka, New Delhi`}
        description={`Contact ${siteConfig.companyName} (${siteConfig.brandName}) at ${siteConfig.address.full}. Call ${siteConfig.phones[0].display} / ${siteConfig.phones[1].display}, email info@neelkanthwood.com, or book a consultation.`}
        canonicalPath="/contact"
        ogImage="/images/closing-cta-kitchen.webp"
        structuredData={structuredData}
      />

      {/* DARK HERO HEADER */}
      <section className="bg-charcoal text-on-charcoal pt-32 md:pt-36 pb-section-sm border-b border-warm-taupe/20">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-md text-warm-taupe uppercase">
            <Link to="/" className="hover:text-off-white">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-warm-ivory">Contact Us</span>
          </div>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-off-white max-w-3xl text-balance">
            Speak With {siteConfig.brandName}.
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-warm-ivory max-w-2xl text-pretty">
            Book a consultation for bespoke modular kitchens, wardrobes, designer doors, door frames, wire mesh shutters, vanity units, or office furniture.
          </p>
        </div>
      </section>

      {/* CONTACT INFO + ENQUIRY FORM */}
      <section className="bg-warm-ivory py-section-sm md:py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-start">
          <Reveal className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="bg-off-white border border-outline-subtle p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-label text-label-md text-muted-bronze-text uppercase">
                Verified Business Information
              </span>
              <h2 className="font-headline text-headline-md text-charcoal">
                {siteConfig.companyName}
              </h2>
              <p className="font-body text-body-sm text-ink-muted">
                Brand: <strong>{siteConfig.brandName}</strong> · Founded {siteConfig.establishedYear} ({siteConfig.experienceStatement})
              </p>

              <div className="flex items-start gap-gutter-sm border-t border-outline-subtle pt-gutter-md">
                <IconMapPin className="w-5 h-5 text-deep-olive shrink-0 mt-1" />
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-charcoal uppercase">Facility Address</span>
                  <address className="not-italic font-body text-body-md text-ink-muted">
                    {siteConfig.address.full}
                  </address>
                  <a
                    href={siteConfig.address.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label text-label-md text-deep-olive uppercase underline hover:text-charcoal self-start"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-gutter-sm border-t border-outline-subtle pt-gutter-md">
                <IconPhone className="w-5 h-5 text-deep-olive shrink-0 mt-1" />
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-charcoal uppercase">Direct Telephone</span>
                  {siteConfig.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      onClick={() => trackEvent('phone_call_click', { phone: phone.display, location: 'Contact Page' })}
                      className="font-body text-body-md text-charcoal hover:text-muted-bronze-text self-start"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>

              <div className="border-t border-outline-subtle pt-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-charcoal uppercase">Email &amp; Website</span>
                {siteConfig.emails.map((email) => (
                  <a
                    key={email.href}
                    href={email.href}
                    className="font-body text-body-md text-charcoal hover:text-muted-bronze-text self-start break-all"
                  >
                    {email.display}
                  </a>
                ))}
                <span className="font-body text-body-sm text-ink-muted pt-1">{siteConfig.displayWebsite}</span>
              </div>

              <div className="border-t border-outline-subtle pt-gutter-md grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm font-mono text-mono-sm text-ink-muted">
                <div>GST: {siteConfig.gstNumber}</div>
                <div>MSME: {siteConfig.msmeUdyamNumber}</div>
              </div>

              <div className="pt-gutter-xs">
                <WhatsAppButton
                  variant="full"
                  message={`Hello ${siteConfig.brandName} (${siteConfig.companyName}), I would like to request a quote / site measurement.`}
                />
              </div>

              <div className="border-t border-outline-subtle pt-gutter-md flex flex-wrap gap-gutter-md">
                <Link
                  to="/credentials"
                  className="inline-flex items-center gap-gutter-xs font-label text-label-md text-charcoal uppercase hover:text-muted-bronze-text"
                >
                  <span>Certifications</span>
                  <IconArrowForward className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/references"
                  className="inline-flex items-center gap-gutter-xs font-label text-label-md text-charcoal uppercase hover:text-muted-bronze-text"
                >
                  <span>Institutional References</span>
                  <IconArrowForward className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-7 bg-off-white border border-outline-subtle p-gutter-lg md:p-gutter-2xl">
            <span className="font-label text-label-md text-muted-bronze-text uppercase">
              Direct Enquiry
            </span>
            <h2 className="font-headline text-headline-md text-charcoal mt-gutter-xs mb-gutter-lg">
              Request a Consultation or Quotation
            </h2>
            <ConsultationForm
              sourcePage="Dedicated Contact Page"
              submitLabel="Submit Enquiry"
              focusTriggerId="contact-page-name"
            />
          </Reveal>
        </div>
      </section>

      <FaqSection headline="Consultation &amp; Location Questions." items={generalFaqs} bgClass="bg-off-white" />
    </>
  );
}
