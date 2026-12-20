import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { ClosingConsultationBanner } from '../components/ClosingConsultationBanner';
import { IconArrowBack, IconArrowForward } from '../components/Icons';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { useConsultation } from '../context/ConsultationContext';
import { projects } from '../data/projects';
import { siteConfig } from '../data/siteConfig';
import { buildBreadcrumbSchema, buildOrganizationAndLocalBusinessGraph } from '../utils/schema';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { openModal } = useConsultation();

  const project = projects.find((p) => p.slug === slug);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [slug]);

  if (!project) {
    return (
      <>
        <SeoHead
          title={`Project Not Found — ${siteConfig.brandName}`}
          description="The requested modular kitchen case study could not be located."
          canonicalPath={`/projects/${slug || ''}`}
        />
        <section className="bg-warm-ivory pt-36 pb-section-lg">
          <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col gap-gutter-md items-start">
            <span className="font-label text-label-md text-muted-bronze-text uppercase">
              Archive Notice
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal">
              Project Case Study Not Found
            </h1>
            <p className="font-body text-body-md text-ink-muted max-w-xl">
              The project you are looking for is not in our current archive. Browse our complete project gallery below.
            </p>
            <Link
              to="/projects"
              className="px-gutter-xl py-gutter-md bg-deep-olive text-on-deep-olive font-label text-label-lg uppercase rounded-xs hover:bg-charcoal transition-colors duration-state-change"
            >
              Return to Project Gallery
            </Link>
          </div>
        </section>
      </>
    );
  }

  const activePhoto = project.galleryImages[activeImageIndex] || project.galleryImages[0];
  const relatedProjects = project.relatedSlugs
    .map((relSlug) => projects.find((p) => p.slug === relSlug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const structuredData = buildOrganizationAndLocalBusinessGraph([
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Our Projects', path: '/projects' },
      { name: project.title, path: `/projects/${project.slug}` },
    ]),
  ]);

  return (
    <>
      <SeoHead
        title={`${project.title} — Project Case Study — ${siteConfig.brandName}`}
        description={`${project.narrative} Built by ${siteConfig.brandName} (${project.specs.layout}, ${project.specs.finish}).`}
        canonicalPath={`/projects/${project.slug}`}
        ogImage={project.heroImage.replace(/\.(png|jpg)$/, '.webp')}
        ogType="article"
        structuredData={structuredData}
      />

      {/* DARK HEADER BAND FOR SHARED TRANSPARENT NAV CONTRAST */}
      <section className="bg-charcoal text-on-charcoal pt-28 md:pt-32 pb-gutter-xl border-b border-warm-taupe/20">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-md text-warm-taupe uppercase">
            <Link to="/" className="hover:text-off-white">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/projects" className="hover:text-off-white">
              Our Projects
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-warm-ivory">{project.title}</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md md:text-label-lg text-warm-taupe uppercase">
                {project.detailCategoryLabel}
              </span>
              <h1 className="font-display text-display-xl-mobile md:text-display-lg text-off-white">
                {project.title}
              </h1>
            </div>
            <span className="font-mono text-mono-sm text-warm-ivory/80">{project.location}</span>
          </div>
        </div>
      </section>

      {/* DETAILED PROJECT VIEW PANEL */}
      <section id="project-detail-view" className="bg-warm-ivory py-section-sm md:py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-start">
            {/* Left: Interactive Gallery Navigation */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-md md:gap-gutter-lg">
              <div className="relative bg-ivory-container overflow-hidden">
                <ResponsiveImage
                  key={activePhoto.src}
                  id="detail-hero-img"
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  width={activePhoto.width}
                  height={activePhoto.height}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  loading="eager"
                  decoding="async"
                  className={`af-crossfade w-full h-64 sm:h-[400px] lg:h-[460px] ${
                    activePhoto.height > activePhoto.width ? 'object-contain' : 'object-cover object-center'
                  }`}
                />
                <div className="bg-charcoal/80 text-off-white px-gutter-md py-gutter-xs font-body text-body-sm flex items-center justify-between gap-gutter-md">
                  <span>{activePhoto.caption}</span>
                  <div className="flex items-center gap-gutter-xs">
                    <button
                      type="button"
                      aria-label="Previous project image"
                      onClick={() =>
                        setActiveImageIndex(
                          (i) => (i - 1 + project.galleryImages.length) % project.galleryImages.length
                        )
                      }
                      className="w-8 h-8 inline-flex items-center justify-center border border-off-white/30 hover:bg-off-white hover:text-charcoal transition-colors duration-state-change"
                    >
                      <IconArrowBack className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next project image"
                      onClick={() =>
                        setActiveImageIndex((i) => (i + 1) % project.galleryImages.length)
                      }
                      className="w-8 h-8 inline-flex items-center justify-center border border-off-white/30 hover:bg-off-white hover:text-charcoal transition-colors duration-state-change"
                    >
                      <IconArrowForward className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Thumbnail Strip */}
              <div className="grid grid-cols-3 gap-gutter-sm sm:gap-gutter-lg">
                {project.galleryImages.map((img, idx) => {
                  const selected = idx === activeImageIndex;
                  return (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      aria-label={`View image ${idx + 1}: ${img.caption}`}
                      aria-pressed={selected}
                      className={`overflow-hidden bg-taupe-container border-2 transition-colors duration-state-change ${
                        selected ? 'border-charcoal' : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                    >
                      <ResponsiveImage
                        src={img.src}
                        alt={img.alt}
                        width={img.width}
                        height={img.height}
                        sizes="20vw"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-24 sm:h-40 lg:h-44 object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Project Specifications */}
            <div className="lg:col-span-5 bg-off-white border border-outline-subtle p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
              <h2 className="font-headline text-headline-md text-charcoal border-b border-outline-subtle pb-gutter-md">
                Project Specifications
              </h2>
              <div className="flex flex-col gap-gutter-sm">
                <p id="detail-narrative" className="font-body text-body-md text-ink-muted text-pretty">
                  {project.narrative}
                </p>
                <p className="font-body text-body-sm text-ink-muted text-pretty">
                  {project.designNotes}
                </p>
              </div>

              <dl className="flex flex-col gap-gutter-md border-t border-outline-subtle pt-gutter-md">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-gutter-xs sm:gap-gutter-md border-b border-outline-subtle pb-gutter-sm">
                  <dt className="font-label text-label-md text-ink-muted uppercase shrink-0">Layout</dt>
                  <dd id="detail-layout" className="font-title text-title-md text-charcoal sm:text-right">
                    {project.specs.layout}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-gutter-xs sm:gap-gutter-md border-b border-outline-subtle pb-gutter-sm">
                  <dt className="font-label text-label-md text-ink-muted uppercase shrink-0">
                    Primary Finish
                  </dt>
                  <dd id="detail-finish" className="font-title text-title-md text-charcoal sm:text-right">
                    {project.specs.finish}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-gutter-xs sm:gap-gutter-md border-b border-outline-subtle pb-gutter-sm">
                  <dt className="font-label text-label-md text-ink-muted uppercase shrink-0">Countertop</dt>
                  <dd id="detail-counter" className="font-title text-title-md text-charcoal sm:text-right">
                    {project.specs.countertop}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-gutter-xs sm:gap-gutter-md border-b border-outline-subtle pb-gutter-sm">
                  <dt className="font-label text-label-md text-ink-muted uppercase shrink-0">Hardware</dt>
                  <dd className="font-title text-title-md text-charcoal sm:text-right">
                    {project.specs.hardware}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-gutter-xs sm:gap-gutter-md border-b border-outline-subtle pb-gutter-sm">
                  <dt className="font-label text-label-md text-ink-muted uppercase shrink-0">Scope</dt>
                  <dd id="detail-scope" className="font-title text-title-md text-charcoal sm:text-right">
                    {project.specs.scope}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-gutter-xs sm:gap-gutter-md">
                  <dt className="font-label text-label-md text-ink-muted uppercase shrink-0">Timeline</dt>
                  <dd className="font-title text-title-md text-charcoal sm:text-right">
                    {project.specs.timelinePlaceholder}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() =>
                  openModal({
                    kitchenType: project.categories.includes('island')
                      ? 'Island Kitchen'
                      : 'Custom / Not Sure Yet',
                    requirements: `Inspired by ${project.title} (${project.specs.layout}, ${project.specs.finish}).`,
                  })
                }
                className="w-full min-h-[44px] py-gutter-md bg-deep-olive text-on-deep-olive font-label text-label-lg uppercase rounded-xs hover:bg-charcoal transition-colors duration-state-change"
              >
                Request Similar Kitchen Design
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* BEFORE & AFTER PHOTOGRAPHS */}
      <section className="bg-off-white py-section-sm md:py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md mb-gutter-xl">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-muted-bronze-text uppercase">
                  Before &amp; After Transformation
                </span>
                <h2 className="font-display text-display-lg-mobile md:text-headline-lg text-charcoal">
                  Site Comparison
                </h2>
              </div>
              <p className="font-body text-body-sm md:text-body-md text-ink-muted max-w-md">
                {project.beforeAfter.caption}
              </p>
            </div>
          </Reveal>
          <Reveal delayMs={90}>
            <BeforeAfterSlider
              beforeImage={project.beforeAfter.beforeImage}
              beforeAlt={project.beforeAfter.beforeAlt}
              afterImage={project.beforeAfter.afterImage}
              afterAlt={project.beforeAfter.afterAlt}
              heightClass="h-64 sm:h-[380px] lg:h-[480px]"
            />
          </Reveal>
        </div>
      </section>

      {/* RELATED PROJECTS */}
      <section className="bg-warm-ivory py-section-sm md:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-xl">
              <div>
                <span className="font-label text-label-md text-muted-bronze-text uppercase">
                  Continue Exploring
                </span>
                <h2 className="font-display text-display-lg-mobile md:text-headline-lg text-charcoal mt-gutter-xs">
                  Related Projects
                </h2>
              </div>
              <Link
                to="/projects"
                className="font-label text-label-md text-charcoal uppercase border-b border-charcoal pb-gutter-xs hover:text-muted-bronze-text hover:border-muted-bronze-text"
              >
                View All Projects
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg md:gap-gutter-xl">
            {relatedProjects.map((rel, idx) => (
              <Reveal key={rel.slug} delayMs={idx * 90} className="flex min-w-0">
                <article className="w-full group bg-off-white border border-outline-subtle overflow-hidden flex flex-col transition-colors duration-state-change hover:border-warm-taupe">
                  <Link to={`/projects/${rel.slug}`} className="overflow-hidden bg-taupe-container block">
                    <ResponsiveImage
                      src={rel.heroImage}
                      alt={rel.heroAlt}
                      width={1200}
                      height={896}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-56 object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                    />
                  </Link>
                  <div className="p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-xs flex-1 justify-between min-w-0">
                    <div className="min-w-0">
                      <span className="font-label text-label-md text-muted-bronze-text uppercase">
                        {rel.categoryLabel}
                      </span>
                      <h3 className="font-headline text-headline-md text-charcoal mt-gutter-xs">
                        <Link
                          to={`/projects/${rel.slug}`}
                          className="hover:text-muted-bronze-text transition-colors duration-state-change"
                        >
                          {rel.title}
                        </Link>
                      </h3>
                      <p className="font-body text-body-sm text-ink-muted">{rel.location}</p>
                    </div>
                    <Link
                      to={`/projects/${rel.slug}`}
                      className="mt-gutter-md self-start inline-flex items-center gap-gutter-xs font-label text-label-md text-charcoal uppercase border-b border-charcoal pb-gutter-xs hover:text-muted-bronze-text hover:border-muted-bronze-text"
                    >
                      <span>Open Case Study</span>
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
        description="Schedule a private studio walkthrough to discuss finishes, appliances, and custom dimensions."
        whatsappMessage={`Hello ${siteConfig.brandName}, I am interested in a kitchen design similar to ${project.title}.`}
      />
    </>
  );
}
