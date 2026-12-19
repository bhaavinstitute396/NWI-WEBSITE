import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { trackEvent } from '../utils/analytics';
import { ResponsiveImage } from './ResponsiveImage';
import { WhatsAppButton } from './WhatsAppButton';

const productFooterLinks = [
  { label: 'Modular Kitchens', to: '/collections' },
  { label: 'Wardrobes', to: '/products/wardrobes' },
  { label: 'Designer Flush Doors', to: '/products/designer-flush-doors' },
  { label: 'Wooden / Panel / Mesh Doors', to: '/products/wooden-panel-wire-mesh-doors' },
  { label: 'Door Frames', to: '/products/door-frames' },
  { label: 'Wire Mesh Shutters', to: '/products/wire-mesh-shutters' },
  { label: 'Vanity Units', to: '/products/vanity-units' },
  { label: 'Office Furniture', to: '/products/office-furniture' },
];

export function Footer() {
  return (
    <footer className="bg-charcoal text-on-charcoal pt-section-sm md:pt-section-lg pb-gutter-xl">
      <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-xl pb-gutter-xl md:pb-gutter-2xl border-b border-warm-taupe/20">
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <Link
              to="/"
              aria-label={`${siteConfig.logoAlt} — Home`}
              className="inline-flex self-start items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-muted-bronze"
            >
              <ResponsiveImage
                src={siteConfig.logoPath}
                alt={siteConfig.logoAlt}
                width={1905}
                height={825}
                loading="lazy"
                decoding="async"
                className="h-12 sm:h-14 w-auto object-contain [filter:drop-shadow(0_0_2px_rgba(247,245,240,0.85))]"
              />
            </Link>
            <p className="font-body text-body-sm text-warm-ivory/80 max-w-sm">
              {siteConfig.footerTagline}
            </p>
            <div className="flex flex-col gap-1 font-mono text-mono-sm text-warm-taupe">
              <span>{siteConfig.companyName} · {siteConfig.brandName} · Est. {siteConfig.establishedYear}</span>
              <span>GST: {siteConfig.gstNumber}</span>
              <span>MSME Udyam: {siteConfig.msmeUdyamNumber}</span>
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-warm-taupe uppercase mb-gutter-xs">
              Company &amp; Credentials
            </span>
            <Link to="/about" className="font-body text-body-sm text-warm-ivory/80 hover:text-off-white">
              About Us
            </Link>
            <Link to="/products" className="font-body text-body-sm text-warm-ivory/80 hover:text-off-white">
              Products &amp; Services
            </Link>
            <Link to="/projects" className="font-body text-body-sm text-warm-ivory/80 hover:text-off-white">
              Projects
            </Link>
            <Link to="/credentials" className="font-body text-body-sm text-warm-ivory/80 hover:text-off-white">
              Certifications &amp; Credentials
            </Link>
            <Link to="/references" className="font-body text-body-sm text-warm-ivory/80 hover:text-off-white">
              Government &amp; Institutional References
            </Link>
            <Link to="/founder" className="font-body text-body-sm text-warm-ivory/80 hover:text-off-white">
              Founder / Designer
            </Link>
            <Link to="/contact" className="font-body text-body-sm text-warm-ivory/80 hover:text-off-white">
              Contact Us
            </Link>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-warm-taupe uppercase mb-gutter-xs">
              Products &amp; Craftsmanship
            </span>
            {productFooterLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="font-body text-body-sm text-warm-ivory/80 hover:text-off-white"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-warm-taupe uppercase mb-gutter-xs">
              Studio &amp; Facility Contact
            </span>
            <address className="not-italic font-body text-body-sm text-warm-ivory/80 flex flex-col gap-gutter-xs">
              <span>{siteConfig.address.full}</span>
              <a
                href={siteConfig.address.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-warm-taupe hover:text-off-white underline self-start"
              >
                Open Directions
              </a>
            </address>
            <div className="flex flex-col gap-1 pt-gutter-xs">
              {siteConfig.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  onClick={() => trackEvent('phone_call_click', { phone: phone.display, location: 'Footer' })}
                  className="font-body text-body-sm text-warm-ivory/90 hover:text-off-white self-start"
                >
                  {phone.display}
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-1">
              {siteConfig.emails.map((email) => (
                <a
                  key={email.href}
                  href={email.href}
                  className="font-body text-body-sm text-warm-ivory/85 hover:text-off-white self-start break-all"
                >
                  {email.display}
                </a>
              ))}
              <span className="font-body text-body-sm text-warm-ivory/75">{siteConfig.displayWebsite}</span>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <WhatsAppButton variant="link" label="WhatsApp" />
              {siteConfig.social.instagram && (
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-label-md text-warm-taupe uppercase hover:text-off-white"
                >
                  Instagram
                </a>
              )}
              {siteConfig.social.pinterest && (
                <a
                  href={siteConfig.social.pinterest}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-label-md text-warm-taupe uppercase hover:text-off-white"
                >
                  Pinterest
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md text-warm-ivory/75 font-body text-body-sm">
          <span>
            © 2026 {siteConfig.companyName} ({siteConfig.brandName}). All rights reserved.
          </span>
          <div className="flex items-center gap-gutter-lg">
            <Link to="/privacy" className="hover:text-off-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-off-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
