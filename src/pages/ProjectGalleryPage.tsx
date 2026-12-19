import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ClosingConsultationBanner } from '../components/ClosingConsultationBanner';
import { IconArrowForward } from '../components/Icons';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { projectCategories, projects, type ProjectCategory } from '../data/projects';
import { siteConfig } from '../data/siteConfig';
import { buildBreadcrumbSchema, buildOrganizationAndLocalBusinessGraph } from '../utils/schema';

export function ProjectGalleryPage() {
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectCategory>('all');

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
        ogImage="/images/project-luxury-villa.webp"
        structuredData={structuredData}
      />

      {/* EDITORIAL GALLERY HERO */}
      <section className="relative pt-32 md:pt-36 pb-section-sm md:pb-section-lg bg-charcoal overflow-hidden">
        <ResponsiveImage
          src="/images/project-luxury-villa.png"
          alt="Completed luxury modular kitchen projects"
          width={1200}
          height={896}
          sizes="100vw"
          loading="eager"
          decoding="async"
          className="af-hero-image absolute inset-0 w-full h-full object-cover"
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
                      width={1200}
                      height={896}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-64 md:h-72 object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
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
    </>
  );
}
