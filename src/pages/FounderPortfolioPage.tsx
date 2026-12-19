import { ResponsiveImage } from '../components/ResponsiveImage';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { useConsultation } from '../context/ConsultationContext';
import { founderProfile } from '../data/founder';
import { siteConfig } from '../data/siteConfig';
import { buildBreadcrumbSchema, buildOrganizationAndLocalBusinessGraph } from '../utils/schema';

export function FounderPortfolioPage() {
  const { openModal } = useConsultation();

  const structuredData = buildOrganizationAndLocalBusinessGraph([
    {
      '@type': 'ProfilePage',
      mainEntity: {
        '@type': 'Person',
        name: founderProfile.namePlaceholder,
        jobTitle: founderProfile.roleTitle,
        worksFor: { '@id': `${siteConfig.canonicalBaseUrl}/#organization` },
      },
      url: `${siteConfig.canonicalBaseUrl}/founder`,
    },
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Founder & Principal Designer', path: '/founder' },
    ]),
  ]);

  return (
    <>
      <SeoHead
        title={`Founder & Principal Designer Portfolio — ${siteConfig.brandName}`}
        description={`Personal architectural portfolio of the Founder & Principal Designer of ${siteConfig.brandName} (${siteConfig.companyName})—biography, design philosophy, milestones, and signature commissions.`}
        canonicalPath="/founder"
        ogImage={founderProfile.portraitImage.replace('.png', '.webp')}
        ogType="profile"
        structuredData={structuredData}
      />

      {/* FOUNDER PORTFOLIO HERO */}
      <section className="relative pt-32 md:pt-36 pb-section-sm md:pb-section-lg bg-charcoal overflow-hidden">
        <ResponsiveImage
          src={founderProfile.heroImage}
          alt={founderProfile.heroAlt}
          width={1376}
          height={768}
          sizes="100vw"
          loading="eager"
          decoding="async"
          className="af-hero-image absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/70" aria-hidden="true" />
        <div className="relative z-10 max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col gap-gutter-md">
          <span className="af-hero-stagger-1 font-label text-label-md md:text-label-lg text-warm-ivory uppercase">
            Personal Portfolio · {founderProfile.roleTitle}
          </span>
          <h1 className="af-hero-stagger-2 font-display text-display-xl-mobile md:text-display-xl text-off-white max-w-3xl text-balance">
            {founderProfile.namePlaceholder}
          </h1>
          <p className="af-hero-stagger-3 font-body text-body-md md:text-body-lg text-warm-ivory max-w-2xl text-pretty">
            An independent architectural archive of personal commissions, material studies, and spatial philosophy—maintained separately from {siteConfig.brandName}&apos;s company portfolio.
          </p>
        </div>
      </section>

      {/* BIOGRAPHY & PORTRAIT */}
      <section className="bg-warm-ivory py-section-sm md:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-center">
          <div className="lg:col-span-5">
            <ResponsiveImage
              src={founderProfile.portraitImage}
              alt={founderProfile.portraitAlt}
              width={896}
              height={1200}
              sizes="(max-width: 1024px) 100vw, 42vw"
              loading="lazy"
              decoding="async"
              className="w-full h-96 sm:h-[500px] lg:h-[600px] object-cover bg-taupe-container"
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7 flex flex-col gap-gutter-md md:gap-gutter-lg">
            <span className="font-label text-label-md md:text-label-lg text-muted-bronze-text uppercase">
              Professional Biography
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal text-balance">
              Architecture Shaped by Ritual and Material Honesty.
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-ink-muted text-pretty">
              {founderProfile.portfolioBioParagraph1}
            </p>
            <p className="font-body text-body-md text-ink-muted text-pretty">
              {founderProfile.portfolioBioParagraph2}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md lg:gap-gutter-lg border-t border-b border-outline-subtle py-gutter-md">
              <div>
                <span className="font-label text-label-md text-ink-muted uppercase block">
                  Experience
                </span>
                <span className="font-title text-title-md text-charcoal">
                  {founderProfile.experiencePlaceholder}
                </span>
              </div>
              <div>
                <span className="font-label text-label-md text-ink-muted uppercase block">
                  Specialization
                </span>
                <span className="font-title text-title-md text-charcoal">
                  {founderProfile.specializationPlaceholder}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PERSONAL DESIGN PHILOSOPHY */}
      <section className="bg-deep-olive text-on-deep-olive py-section-sm md:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl">
          <div className="max-w-2xl mb-gutter-xl md:mb-gutter-2xl flex flex-col gap-gutter-xs md:gap-gutter-sm">
            <span className="font-label text-label-md md:text-label-lg text-olive-container uppercase">
              Design Philosophy
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-off-white">
              Principles That Guide Every Line.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl border-t border-olive-container/30 pt-gutter-xl md:pt-gutter-2xl">
            {founderProfile.philosophyPrinciples.map((item) => (
              <div key={item.index} className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm text-olive-container">{item.index}</span>
                <h3 className="font-headline text-headline-md text-off-white">{item.title}</h3>
                <p className="font-body text-body-md text-warm-ivory">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAREER JOURNEY */}
      <section className="bg-off-white py-section-sm md:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl">
          <div className="max-w-2xl mb-gutter-xl md:mb-gutter-2xl flex flex-col gap-gutter-xs md:gap-gutter-sm">
            <span className="font-label text-label-md md:text-label-lg text-muted-bronze-text uppercase">
              Career Journey
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal">
              Milestones in Practice.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl border-t border-outline-subtle pt-gutter-xl">
            {founderProfile.milestones.map((m) => (
              <div key={m.title} className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-muted-bronze-text">
                  {m.yearPlaceholder}
                </span>
                <h3 className="font-title text-title-lg text-charcoal">{m.title}</h3>
                <p className="font-body text-body-sm text-ink-muted">{m.detailPlaceholder}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED SIGNATURE PROJECTS (PERSONAL ARCHIVE) */}
      <section className="bg-warm-ivory py-section-sm md:py-section-lg border-t border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md md:gap-gutter-xl mb-gutter-xl md:mb-gutter-2xl">
            <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
              <span className="font-label text-label-md md:text-label-lg text-muted-bronze-text uppercase">
                Personal Signature Works
              </span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal">
                Selected Signature Projects.
              </h2>
            </div>
            <span className="font-body text-body-sm text-ink-muted">
              Distinct from the {siteConfig.brandName} company catalog
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
            {founderProfile.signatureProjects.map((sig, idx) => (
              <Reveal key={sig.indexLabel} delayMs={idx * 90} className="min-w-0">
                <article className="group flex flex-col gap-gutter-md">
                  <div className="overflow-hidden bg-taupe-container">
                    <ResponsiveImage
                      src={sig.image}
                      alt={sig.imageAlt}
                      width={1200}
                      height={896}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-72 md:h-80 object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="font-label text-label-md text-muted-bronze-text uppercase">
                      {sig.indexLabel}
                    </span>
                    <h3 className="font-headline text-headline-md text-charcoal mt-gutter-xs">
                      {sig.titlePlaceholder}
                    </h3>
                    <p className="font-body text-body-sm text-ink-muted mt-gutter-xs">
                      {sig.rolePlaceholder}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AWARDS, RECOGNITION & MEDIA (PLACEHOLDERS) */}
      <section className="bg-off-white py-section-sm md:py-section-lg border-t border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl">
          <div className="lg:col-span-6 min-w-0 flex flex-col gap-gutter-lg">
            <span className="font-label text-label-lg text-muted-bronze-text uppercase">
              Recognition
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal">
              Awards &amp; Achievements
            </h2>
            <ul className="flex flex-col gap-gutter-md border-t border-outline-subtle pt-gutter-md">
              {founderProfile.awards.map((award) => (
                <li
                  key={award.titlePlaceholder}
                  className="flex flex-col sm:flex-row sm:justify-between gap-gutter-xs sm:gap-gutter-md border-b border-outline-subtle pb-gutter-sm"
                >
                  <span className="font-title text-title-md text-charcoal">
                    {award.titlePlaceholder}
                  </span>
                  <span className="font-mono text-mono-sm text-ink-muted shrink-0">
                    {award.yearPlaceholder}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 min-w-0 flex flex-col gap-gutter-lg">
            <span className="font-label text-label-lg text-muted-bronze-text uppercase">
              Press &amp; Features
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal">
              Media Appearances
            </h2>
            <ul className="flex flex-col gap-gutter-md border-t border-outline-subtle pt-gutter-md">
              {founderProfile.mediaAppearances.map((media) => (
                <li
                  key={media.titlePlaceholder}
                  className="flex flex-col sm:flex-row sm:justify-between gap-gutter-xs sm:gap-gutter-md border-b border-outline-subtle pb-gutter-sm"
                >
                  <span className="font-title text-title-md text-charcoal">
                    {media.titlePlaceholder}
                  </span>
                  <span className="font-mono text-mono-sm text-ink-muted shrink-0">
                    {media.yearPlaceholder}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PERSONAL CONTACT */}
      <section id="personal-contact" className="bg-warm-ivory py-section-sm md:py-section-lg border-t border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg text-muted-bronze-text uppercase">
              Direct Studio Inquiries
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal">
              Connect With the Principal Designer.
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-ink-muted">
              For private architectural commissions, press features, or speaking invitations.
            </p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 bg-off-white border border-outline-subtle p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <div>
              <span className="font-label text-label-md text-ink-muted uppercase block">
                Personal Studio Email
              </span>
              <span className="font-title text-title-md text-charcoal break-all">
                {founderProfile.personalContact.emailPlaceholder}
              </span>
            </div>
            <div>
              <span className="font-label text-label-md text-ink-muted uppercase block">
                Direct Office Line
              </span>
              <span className="font-title text-title-md text-charcoal">
                {founderProfile.personalContact.phonePlaceholder}
              </span>
            </div>
            <button
              type="button"
              onClick={() =>
                openModal({
                  kitchenType: 'Custom / Not Sure Yet',
                  requirements: 'Private design review request with the Principal Designer.',
                })
              }
              className="mt-gutter-xs w-full min-h-[44px] py-gutter-md bg-deep-olive text-on-deep-olive font-label text-label-lg uppercase rounded-xs hover:bg-charcoal transition-colors duration-state-change"
            >
              Request Private Design Review
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
