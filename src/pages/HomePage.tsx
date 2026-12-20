import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { ConsultationForm } from '../components/ConsultationForm';
import { DocumentLightbox } from '../components/DocumentLightbox';
import { FaqSection } from '../components/FaqSection';
import { IconArrowForward } from '../components/Icons';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { TestimonialCarousel } from '../components/TestimonialCarousel';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { useConsultation } from '../context/ConsultationContext';
import { kitchenCollections } from '../data/collections';
import { founderProfile } from '../data/founder';
import { materialCategories } from '../data/materials';
import {
  companyWhyChooseUsPillars,
  completedProjectCertifications,
  scopeOfWorkSteps,
  type DocumentPreviewItem,
} from '../data/credentials';
import { generalFaqs, productOfferings } from '../data/products';
import { projectCategories, projects, type ProjectCategory } from '../data/projects';
import { siteConfig } from '../data/siteConfig';
import { withBase } from '../utils/assetUrl';
import { buildFaqSchema, buildOrganizationAndLocalBusinessGraph } from '../utils/schema';

function clamp01(val: number): number {
  return Math.min(1, Math.max(0, val));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Computes normalized 0 -> 1 progress as a section enters from bottom of viewport (0)
 * through leaving past top of viewport (1).
 */
function getSectionProgress(el: HTMLElement, vh: number): number {
  const rect = el.getBoundingClientRect();
  const total = vh + rect.height;
  if (total <= 0) return 0;
  return clamp01((vh - rect.top) / total);
}

export function HomePage() {
  const { openModal } = useConsultation();
  const [activeProjectFilter, setActiveProjectFilter] = useState<'all' | ProjectCategory>('all');
  const [activeDoc, setActiveDoc] = useState<DocumentPreviewItem | null>(null);

  // Hero sticky refs
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroHeadingGroupRef = useRef<HTMLDivElement | null>(null);
  const heroSupportGroupRef = useRef<HTMLDivElement | null>(null);
  const heroScrollCueRef = useRef<HTMLDivElement | null>(null);
  const heroOverlayRef = useRef<HTMLDivElement | null>(null);

  // Below-hero scroll storytelling refs (Homepage only)
  const aboutSectionRef = useRef<HTMLElement | null>(null);
  const aboutImageWrapRef = useRef<HTMLDivElement | null>(null);
  const aboutTextRef = useRef<HTMLDivElement | null>(null);

  const collectionsSectionRef = useRef<HTMLElement | null>(null);
  const collectionsHeaderRef = useRef<HTMLDivElement | null>(null);
  const collectionImgWrapRefs = useRef<Array<HTMLDivElement | null>>([]);
  const collectionTextRefs = useRef<Array<HTMLDivElement | null>>([]);

  const materialImg1WrapRef = useRef<HTMLDivElement | null>(null);
  const materialImg2WrapRef = useRef<HTMLDivElement | null>(null);
  const materialsSectionRef = useRef<HTMLElement | null>(null);

  const baSectionRef = useRef<HTMLElement | null>(null);
  const baStageRef = useRef<HTMLDivElement | null>(null);

  const projectsSectionRef = useRef<HTMLElement | null>(null);
  const projectsHeaderRef = useRef<HTMLDivElement | null>(null);
  const projectImgWrapRefs = useRef<Array<HTMLDivElement | null>>([]);
  const projectTextRefs = useRef<Array<HTMLDivElement | null>>([]);

  const founderSectionRef = useRef<HTMLElement | null>(null);
  const founderImgWrapRef = useRef<HTMLDivElement | null>(null);
  const founderTextRef = useRef<HTMLDivElement | null>(null);

  const testimonialSectionRef = useRef<HTMLElement | null>(null);
  const testimonialWrapRef = useRef<HTMLDivElement | null>(null);

  const contactSectionRef = useRef<HTMLElement | null>(null);
  const contactBgRef = useRef<HTMLImageElement | null>(null);
  const contactLeftRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const updateAllScrollStory = () => {
      rafId = 0;
      const vh = window.innerHeight || 900;
      const isMobile = window.innerWidth < 768;
      const isDesktop = window.innerWidth >= 1024;

      // 1. HERO: Sticky stationary image + upward text glide & fade
      const hero = heroSectionRef.current;
      if (hero) {
        const rect = hero.getBoundingClientRect();
        const stickyTravel = Math.max(1, hero.offsetHeight - vh);
        const scrolled = Math.min(stickyTravel, Math.max(0, -rect.top));
        const p = scrolled / stickyTravel;

        const headingShift = isMobile ? -56 : -120;
        const supportShift = isMobile ? -42 : -92;

        if (heroHeadingGroupRef.current) {
          const opacity = 1 - smoothstep(0.28, 0.88, p);
          heroHeadingGroupRef.current.style.transform = `translate3d(0, ${p * headingShift}px, 0)`;
          heroHeadingGroupRef.current.style.opacity = String(opacity);
        }

        if (heroSupportGroupRef.current) {
          const opacity = 1 - smoothstep(0.18, 0.74, p);
          heroSupportGroupRef.current.style.transform = `translate3d(0, ${p * supportShift}px, 0)`;
          heroSupportGroupRef.current.style.opacity = String(opacity);
          heroSupportGroupRef.current.style.pointerEvents = opacity < 0.15 ? 'none' : 'auto';
        }

        if (heroScrollCueRef.current) {
          const opacity = 1 - smoothstep(0.0, 0.28, p);
          heroScrollCueRef.current.style.transform = `translate3d(0, ${p * -24}px, 0)`;
          heroScrollCueRef.current.style.opacity = String(opacity);
          heroScrollCueRef.current.style.pointerEvents = opacity < 0.15 ? 'none' : 'auto';
        }

        if (heroOverlayRef.current) {
          const baseAlpha =
            0.65 - smoothstep(0, 0.45, p) * 0.1 + smoothstep(0.55, 1, p) * 0.12;
          heroOverlayRef.current.style.backgroundColor = `rgba(37, 37, 37, ${baseAlpha.toFixed(3)})`;
        }
      }

      // 2. BRAND INTRODUCTION: Subtle sticky portrait + gentle editorial drift
      const about = aboutSectionRef.current;
      if (about) {
        const p = getSectionProgress(about, vh);
        if (aboutImageWrapRef.current) {
          const scale = 1.045 - smoothstep(0.05, 0.55, p) * 0.045;
          aboutImageWrapRef.current.style.transform = `scale(${scale.toFixed(4)})`;
        }
        if (aboutTextRef.current) {
          const y = isDesktop ? (0.48 - p) * 40 : (0.45 - p) * 14;
          aboutTextRef.current.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
        }
      }

      // 3. KITCHEN COLLECTIONS: Scroll-driven header lift + per-card staggered image settle & text rise
      const collections = collectionsSectionRef.current;
      if (collections) {
        const p = getSectionProgress(collections, vh);
        if (collectionsHeaderRef.current) {
          const y = isMobile ? 0 : (0.35 - clamp01(p * 1.4)) * 22;
          collectionsHeaderRef.current.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
        }
        collectionImgWrapRefs.current.forEach((wrap, idx) => {
          if (!wrap) return;
          const cardEl = wrap.closest('article');
          if (!cardEl) return;
          const cp = getSectionProgress(cardEl, vh);
          const settle = smoothstep(0.04 + (idx % 3) * 0.03, 0.52, cp);
          const scale = 1.055 - settle * 0.055;
          wrap.style.transform = `scale(${scale.toFixed(4)})`;
        });
        collectionTextRefs.current.forEach((txt, idx) => {
          if (!txt) return;
          const cardEl = txt.closest('article');
          if (!cardEl) return;
          const cp = getSectionProgress(cardEl, vh);
          const factor = isMobile ? 10 : 22 + (idx % 2) * 6;
          const y = (0.45 - smoothstep(0.05, 0.72, cp) * 0.45) * factor;
          txt.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
        });
      }

      // 4. MATERIALS: Subtle macro depth settle
      const materials = materialsSectionRef.current;
      if (materials) {
        const p = getSectionProgress(materials, vh);
        const settle = smoothstep(0.08, 0.58, p);
        const scale = 1.045 - settle * 0.045;
        if (materialImg1WrapRef.current) {
          materialImg1WrapRef.current.style.transform = `scale(${scale.toFixed(4)})`;
        }
        if (materialImg2WrapRef.current) {
          const scale2 = 1.06 - smoothstep(0.12, 0.64, p) * 0.06;
          materialImg2WrapRef.current.style.transform = `scale(${scale2.toFixed(4)})`;
        }
      }

      // 5. BEFORE & AFTER: Progressive aperture reveal (leaves slider 100% functional)
      const ba = baSectionRef.current;
      if (ba && baStageRef.current) {
        const p = getSectionProgress(ba, vh);
        const reveal = smoothstep(0.04, 0.36, p);
        const scale = 0.965 + reveal * 0.035;
        const insetPct = (1 - reveal) * (isMobile ? 1.2 : 2.2);
        baStageRef.current.style.transform = `scale(${scale.toFixed(4)})`;
        baStageRef.current.style.opacity = String((0.72 + reveal * 0.28).toFixed(3));
        baStageRef.current.style.clipPath = `inset(${insetPct.toFixed(2)}% round 2px)`;
      }

      // 6. FEATURED PROJECTS: Cinematic image reveal + scroll-progress text drift
      const projectsSec = projectsSectionRef.current;
      if (projectsSec) {
        const p = getSectionProgress(projectsSec, vh);
        if (projectsHeaderRef.current) {
          const y = isMobile ? 0 : (0.38 - clamp01(p * 1.4)) * 20;
          projectsHeaderRef.current.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
        }
        projectImgWrapRefs.current.forEach((wrap, idx) => {
          if (!wrap) return;
          const cardEl = wrap.closest('article');
          if (!cardEl) return;
          const cp = getSectionProgress(cardEl, vh);
          const settle = smoothstep(0.06 + idx * 0.04, 0.56, cp);
          const scale = 1.06 - settle * 0.06;
          wrap.style.transform = `scale(${scale.toFixed(4)})`;
        });
        projectTextRefs.current.forEach((txt, idx) => {
          if (!txt) return;
          const cardEl = txt.closest('article');
          if (!cardEl) return;
          const cp = getSectionProgress(cardEl, vh);
          const y = isMobile
            ? (0.4 - smoothstep(0.05, 0.6, cp) * 0.4) * 8
            : (0.5 - smoothstep(0.08, 0.72, cp) * 0.5) * (20 + idx * 6);
          txt.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
        });
      }

      // 7. FOUNDER: Sticky portrait + upward gliding editorial biography
      const founder = founderSectionRef.current;
      if (founder) {
        const p = getSectionProgress(founder, vh);
        if (founderImgWrapRef.current) {
          const scale = 1.05 - smoothstep(0.06, 0.54, p) * 0.05;
          founderImgWrapRef.current.style.transform = `scale(${scale.toFixed(4)})`;
        }
        if (founderTextRef.current) {
          const y = isDesktop ? (0.48 - p) * 48 : (0.4 - smoothstep(0.05, 0.55, p) * 0.4) * 14;
          founderTextRef.current.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
        }
      }

      // 8. TESTIMONIALS: Subtle scale/fade settle on scroll entrance
      const testimonials = testimonialSectionRef.current;
      if (testimonials && testimonialWrapRef.current) {
        const p = getSectionProgress(testimonials, vh);
        const reveal = smoothstep(0.04, 0.35, p);
        const scale = 0.98 + reveal * 0.02;
        testimonialWrapRef.current.style.transform = `scale(${scale.toFixed(4)})`;
        testimonialWrapRef.current.style.opacity = String((0.75 + reveal * 0.25).toFixed(3));
      }

      // 9. FINAL CONSULTATION CTA: Cinematic dusk kitchen parallax & scale settle
      const contact = contactSectionRef.current;
      if (contact) {
        const p = getSectionProgress(contact, vh);
        if (contactBgRef.current) {
          const scale = 1.07 - smoothstep(0.05, 0.65, p) * 0.05;
          const y = isMobile ? 0 : (p - 0.5) * -26;
          contactBgRef.current.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        }
        if (contactLeftRef.current) {
          const y = isMobile ? 0 : (0.45 - smoothstep(0.05, 0.6, p) * 0.45) * 24;
          contactLeftRef.current.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
        }
      }
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateAllScrollStory);
      }
    };

    updateAllScrollStory();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [activeProjectFilter]);

  const featuredProjects = projects.filter((p) => p.featuredOnHomepage);
  const filteredProjects =
    activeProjectFilter === 'all'
      ? featuredProjects
      : featuredProjects.filter((p) => p.categories.includes(activeProjectFilter));

  const structuredData = buildOrganizationAndLocalBusinessGraph([buildFaqSchema(generalFaqs)]);

  return (
    <>
      <SeoHead
        title={`${siteConfig.brandName} — Modular Kitchens, Wardrobes & Doors | ${siteConfig.companyName}`}
        description={`Bespoke modular kitchens, wardrobes, designer flush doors, wooden & panel doors, door frames, wire mesh shutters, vanity units & office furniture by ${siteConfig.brandName} (${siteConfig.companyName}), Mundka, New Delhi.`}
        canonicalPath="/"
        ogImage="/images/gbp/kitchen-granite-hero.webp"
        structuredData={structuredData}
      />

      {/* SECTION 02 – FULL-SCREEN STICKY HERO (HOMEPAGE ONLY) */}
      <section
        id="home"
        ref={heroSectionRef}
        className="af-hero-sticky-track relative w-full bg-charcoal overflow-x-clip"
      >
        {/* Stationary Sticky Kitchen Image Stage */}
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
          <ResponsiveImage
            src="/images/gbp/kitchen-granite-hero.jpg"
            alt="Bespoke NWI HOMES™ modular kitchen site installation with granite waterfall island and handleless cabinetry"
            width={1280}
            height={960}
            sizes="100vw"
            loading="eager"
            decoding="async"
            className="af-hero-image w-full h-full object-cover object-center"
          />
          <div
            ref={heroOverlayRef}
            className="absolute inset-0 bg-charcoal/65"
            aria-hidden="true"
          />
        </div>

        {/* Scroll-Driven Sticky Hero Copy & CTA Layer (Glides upward over stationary image) */}
        <div className="sticky top-0 -mt-[100svh] h-[100svh] z-10 flex items-end pb-gutter-2xl pt-section-sm md:pt-section-lg pointer-events-none">
          <div className="max-w-[1360px] w-full mx-auto px-page-margin-mobile xl:px-gutter-xl pb-gutter-md md:pb-gutter-xl">
            <div className="max-w-3xl min-w-0 flex flex-col gap-gutter-md md:gap-gutter-lg">
              <div ref={heroHeadingGroupRef} className="flex flex-col gap-gutter-md md:gap-gutter-lg will-change-transform">
                <span className="af-hero-stagger-1 font-label text-label-md md:text-label-lg text-warm-ivory uppercase">
                  Bespoke Modular Kitchens
                </span>
                <h1 className="af-hero-stagger-2 font-display text-display-xl-mobile md:text-display-xl text-off-white text-balance">
                  Designed Around You. Crafted for Life.
                </h1>
              </div>

              <div ref={heroSupportGroupRef} className="flex flex-col gap-gutter-md md:gap-gutter-lg will-change-transform pointer-events-auto">
                <p className="af-hero-stagger-3 font-body text-body-md md:text-body-lg text-warm-ivory max-w-xl text-pretty">
                  Thoughtfully designed modular kitchens that bring together timeless aesthetics, intelligent functionality and exceptional craftsmanship.
                </p>
                <div className="af-hero-stagger-4 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-gutter-sm sm:gap-gutter-md pt-gutter-sm">
                  <a
                    href="#collections"
                    className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg sm:px-gutter-xl py-gutter-md bg-deep-olive text-on-deep-olive border border-deep-olive rounded-xs uppercase transition-all duration-state-change hover:bg-charcoal hover:border-charcoal"
                  >
                    <span className="font-label text-label-lg">Explore Our Kitchens</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => openModal()}
                    className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg sm:px-gutter-xl py-gutter-md bg-charcoal/50 text-off-white border border-off-white rounded-xs uppercase transition-all duration-state-change hover:bg-off-white hover:text-charcoal"
                  >
                    <span className="font-label text-label-lg">Book a Consultation</span>
                  </button>
                </div>
              </div>
            </div>

            <div ref={heroScrollCueRef} className="mt-gutter-xl md:mt-gutter-2xl will-change-transform">
              <a
                href="#about"
                className="af-hero-stagger-5 inline-flex items-center gap-gutter-sm text-warm-ivory hover:text-warm-taupe transition-colors duration-state-change pointer-events-auto"
              >
                <span className="af-hairline-pulse w-6 md:w-8 h-px bg-current inline-block" aria-hidden="true" />
                <span className="font-label text-label-md uppercase">Scroll to Explore</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 – BRAND INTRODUCTION (Sticky portrait + scroll-gliding narrative) */}
      <section ref={aboutSectionRef} id="about" className="bg-warm-ivory py-section-sm md:py-section-lg overflow-x-clip">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-2xl items-start lg:min-h-[760px]">
          <div className="lg:col-span-6 lg:sticky lg:top-28 min-w-0">
            <Reveal variant="image">
              <div className="overflow-hidden bg-taupe-container group">
                <div ref={aboutImageWrapRef} className="will-change-transform">
                  <ResponsiveImage
                    src="/images/brand-intro.png"
                    alt="Minimalist architectural modular woodwork by NWI HOMES"
                    width={896}
                    height={1200}
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-80 sm:h-[480px] lg:h-[620px] object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:py-24 min-w-0">
            <div ref={aboutTextRef} className="will-change-transform">
              <Reveal delayMs={120} className="flex flex-col gap-gutter-md md:gap-gutter-lg">
                <span className="font-label text-label-md md:text-label-lg text-muted-bronze-text uppercase">
                  {siteConfig.companyName} · Est. {siteConfig.establishedYear}
                </span>
                <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal text-balance">
                  More Than a Kitchen. Woodwork Crafted Around You.
                </h2>
                <p className="font-body text-body-md md:text-body-lg text-ink-muted text-pretty">
                  Backed by {siteConfig.experienceStatement}, {siteConfig.brandName} manufactures modular kitchens, wardrobes, designer flush doors, door frames, wire mesh shutters, vanity units, and office furniture from Mundka, New Delhi.
                </p>
                <div className="pt-gutter-xs md:pt-gutter-sm flex flex-wrap items-center gap-gutter-lg">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-charcoal uppercase border-b border-charcoal pb-gutter-xs hover:text-muted-bronze-text hover:border-muted-bronze-text transition-colors duration-state-change group"
                  >
                    <span>Discover Our Story</span>
                    <IconArrowForward className="w-4 h-4 transition-transform duration-state-change group-hover:translate-x-1" />
                  </Link>
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-gutter-sm font-label text-label-md text-ink-muted uppercase border-b border-transparent pb-gutter-xs hover:text-charcoal hover:border-charcoal transition-colors duration-state-change"
                  >
                    <span>All 8 Product Lines</span>
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 – KITCHEN COLLECTIONS (Staggered reveal + scroll-synced image settle & text rise) */}
      <section ref={collectionsSectionRef} id="collections" className="bg-off-white py-section-sm md:py-section-lg overflow-x-clip">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl">
          <div ref={collectionsHeaderRef} className="will-change-transform">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-end mb-gutter-xl md:mb-gutter-2xl">
                <div className="lg:col-span-7 min-w-0 flex flex-col gap-gutter-xs md:gap-gutter-sm">
                  <span className="font-label text-label-md md:text-label-lg text-muted-bronze-text uppercase">
                    Kitchen Collections
                  </span>
                  <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal text-balance">
                    Find Your Perfect Kitchen Layout
                  </h2>
                </div>
                <div className="lg:col-span-5 min-w-0 flex flex-col items-start lg:items-end gap-gutter-md">
                  <p className="font-body text-body-md md:text-body-lg text-ink-muted text-pretty">
                    Every home is different. Explore kitchen configurations designed around your space and lifestyle.
                  </p>
                  <Link
                    to="/collections"
                    className="inline-flex items-center gap-gutter-xs font-label text-label-md text-charcoal uppercase border-b border-charcoal pb-gutter-xs hover:text-muted-bronze-text hover:border-muted-bronze-text transition-colors duration-state-change group"
                  >
                    <span>View Full Catalog</span>
                    <IconArrowForward className="w-4 h-4 transition-transform duration-state-change group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Editorial Varied Grid on Desktop: Row 1 (7 + 5), Row 2 (4 + 4 + 4) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl">
            {kitchenCollections.map((collection, idx) => {
              const isRowOne = idx < 2;
              const lgSpan = collection.homepageGridSpan;
              const topPad = isRowOne ? '' : 'lg:pt-gutter-lg';
              const imgHeight = isRowOne ? 'h-56 sm:h-72 lg:h-[420px]' : 'h-56 sm:h-72 lg:h-[320px]';
              const delayMs = isRowOne ? idx * 110 : (idx - 2) * 100;

              return (
                <article
                  key={collection.slug}
                  className={`lg:${lgSpan} ${topPad} min-w-0 group flex flex-col gap-gutter-sm md:gap-gutter-md`}
                >
                  <Reveal delayMs={delayMs} className="flex flex-col gap-gutter-sm md:gap-gutter-md">
                    <Link to={`/collections/${collection.slug}`} className="overflow-hidden bg-taupe-container block">
                      <div
                        ref={(el) => {
                          collectionImgWrapRefs.current[idx] = el;
                        }}
                        className="will-change-transform"
                      >
                        <ResponsiveImage
                          src={collection.image}
                          alt={collection.imageAlt}
                          width={collection.width}
                          height={collection.height}
                          sizes={isRowOne ? '(max-width: 1024px) 100vw, 55vw' : '(max-width: 1024px) 100vw, 33vw'}
                          loading="lazy"
                          decoding="async"
                          className={`w-full ${imgHeight} object-cover ${collection.imageObjectPosition || 'object-center'} transition-transform duration-image-zoom ease-image-zoom group-hover:scale-[1.035]`}
                        />
                      </div>
                    </Link>
                    <div
                      ref={(el) => {
                        collectionTextRefs.current[idx] = el;
                      }}
                      className="will-change-transform"
                    >
                      {isRowOne ? (
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-gutter-sm md:gap-gutter-md">
                          <div className="min-w-0">
                            <h3 className="font-headline text-headline-md text-charcoal">
                              <Link
                                to={`/collections/${collection.slug}`}
                                className="hover:text-muted-bronze-text transition-colors duration-state-change"
                              >
                                {collection.title}
                              </Link>
                            </h3>
                            <p className="font-body text-body-sm md:text-body-md text-ink-muted mt-gutter-xs">
                              {collection.homepageSummary}
                            </p>
                          </div>
                          <Link
                            to={`/collections/${collection.slug}`}
                            className="shrink-0 self-start inline-flex items-center gap-gutter-xs font-label text-label-md text-charcoal uppercase border-b border-charcoal pb-gutter-xs hover:text-muted-bronze-text hover:border-muted-bronze-text transition-colors duration-state-change"
                          >
                            <span>Explore Collection</span>
                            <IconArrowForward className="w-4 h-4 transition-transform duration-state-change group-hover:translate-x-1" />
                          </Link>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-gutter-xs min-w-0">
                          <h3 className="font-headline text-headline-md text-charcoal">
                            <Link
                              to={`/collections/${collection.slug}`}
                              className="hover:text-muted-bronze-text transition-colors duration-state-change"
                            >
                              {collection.title}
                            </Link>
                          </h3>
                          <p className="font-body text-body-sm md:text-body-md text-ink-muted">
                            {collection.homepageSummary}
                          </p>
                          <Link
                            to={`/collections/${collection.slug}`}
                            className="mt-gutter-xs self-start inline-flex items-center gap-gutter-xs font-label text-label-md text-charcoal uppercase border-b border-charcoal pb-gutter-xs hover:text-muted-bronze-text hover:border-muted-bronze-text transition-colors duration-state-change"
                          >
                            <span>Explore Collection</span>
                            <IconArrowForward className="w-4 h-4 transition-transform duration-state-change group-hover:translate-x-1" />
                          </Link>
                        </div>
                      )}
                    </div>
                  </Reveal>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 05 – DESIGN PHILOSOPHY / SMART PLANNING */}
      <section id="philosophy" className="bg-warm-ivory py-section-sm md:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl">
          <Reveal>
            <div className="max-w-2xl mb-gutter-xl md:mb-gutter-2xl flex flex-col gap-gutter-xs md:gap-gutter-sm">
              <span className="font-label text-label-md md:text-label-lg text-muted-bronze-text uppercase">
                Ergonomic Architecture
              </span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal text-balance">
                Beautiful Design. Intelligent Functionality.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-md lg:gap-gutter-xl items-stretch">
            {/* Principle 1: Work Triangle */}
            <Reveal delayMs={0} className="flex min-w-0">
              <article className="w-full bg-off-white border border-outline-subtle p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-md lg:gap-gutter-lg transition-colors duration-state-change hover:border-warm-taupe">
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between gap-gutter-sm border-b border-outline-subtle pb-gutter-md">
                    <span className="font-mono text-mono-sm text-muted-bronze-text">01 / FLOW</span>
                    <span className="font-label text-label-md text-ink-muted uppercase">Ergonomics</span>
                  </div>
                  <div className="bg-warm-ivory p-gutter-lg flex items-center justify-center h-40 sm:h-44">
                    <svg
                      viewBox="0 0 220 120"
                      className="w-full h-full stroke-charcoal fill-none"
                      strokeWidth="1.25"
                      aria-label="Kitchen Work Triangle architectural diagram"
                    >
                      <polygon points="110,20 35,98 185,98" className="stroke-muted-bronze" strokeDasharray="4 3" />
                      <circle cx="110" cy="20" r="10" className="fill-deep-olive stroke-deep-olive" />
                      <circle cx="35" cy="98" r="10" className="fill-off-white stroke-charcoal" />
                      <circle cx="185" cy="98" r="10" className="fill-off-white stroke-charcoal" />
                      <text x="110" y="42" textAnchor="middle" className="fill-charcoal stroke-none font-label text-[9px] uppercase">
                        Cooktop
                      </text>
                      <text x="35" y="116" textAnchor="middle" className="fill-charcoal stroke-none font-label text-[9px] uppercase">
                        Sink
                      </text>
                      <text x="185" y="116" textAnchor="middle" className="fill-charcoal stroke-none font-label text-[9px] uppercase">
                        Fridge
                      </text>
                    </svg>
                  </div>
                  <h3 className="font-headline text-headline-md text-charcoal">The Kitchen Work Triangle</h3>
                  <p className="font-body text-body-sm md:text-body-md text-ink-muted text-pretty">
                    Calibrated spatial geometry connecting the sink, cooktop, and refrigerator so daily preparation flows naturally without wasted steps or crowding.
                  </p>
                </div>
              </article>
            </Reveal>

            {/* Principle 2: Intelligent Storage Planning */}
            <Reveal delayMs={100} className="flex min-w-0">
              <article className="w-full bg-off-white border border-outline-subtle p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-md lg:gap-gutter-lg transition-colors duration-state-change hover:border-warm-taupe">
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between gap-gutter-sm border-b border-outline-subtle pb-gutter-md">
                    <span className="font-mono text-mono-sm text-muted-bronze-text">02 / STORAGE</span>
                    <span className="font-label text-label-md text-ink-muted uppercase">Organization</span>
                  </div>
                  <div className="bg-warm-ivory p-gutter-lg flex items-center justify-center h-40 sm:h-44">
                    <svg
                      viewBox="0 0 220 120"
                      className="w-full h-full stroke-charcoal fill-none"
                      strokeWidth="1.25"
                      aria-label="Intelligent Storage architectural elevation"
                    >
                      <rect x="25" y="16" width="52" height="88" className="stroke-charcoal" />
                      <line x1="25" y1="45" x2="77" y2="45" className="stroke-warm-taupe" />
                      <line x1="25" y1="74" x2="77" y2="74" className="stroke-warm-taupe" />
                      <rect x="87" y="16" width="108" height="28" className="stroke-muted-bronze" />
                      <rect x="87" y="52" width="108" height="52" className="stroke-charcoal" />
                      <line x1="141" y1="52" x2="141" y2="104" className="stroke-warm-taupe" />
                      <text x="51" y="116" textAnchor="middle" className="fill-charcoal stroke-none font-label text-[9px] uppercase">
                        Tall Pantry
                      </text>
                      <text x="141" y="116" textAnchor="middle" className="fill-charcoal stroke-none font-label text-[9px] uppercase">
                        Pull-Out &amp; Corner
                      </text>
                    </svg>
                  </div>
                  <h3 className="font-headline text-headline-md text-charcoal">Intelligent Storage Planning</h3>
                  <p className="font-body text-body-sm md:text-body-md text-ink-muted text-pretty">
                    Full-extension pull-out drawers, tall larder pantry units, articulated corner mechanisms, and concealed appliance garages keep every counter serene.
                  </p>
                </div>
              </article>
            </Reveal>

            {/* Principle 3: Wet & Dry Zone Planning */}
            <Reveal delayMs={200} className="flex min-w-0">
              <article className="w-full bg-off-white border border-outline-subtle p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-md lg:gap-gutter-lg transition-colors duration-state-change hover:border-warm-taupe">
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between gap-gutter-sm border-b border-outline-subtle pb-gutter-md">
                    <span className="font-mono text-mono-sm text-muted-bronze-text">03 / ZONING</span>
                    <span className="font-label text-label-md text-ink-muted uppercase">Longevity</span>
                  </div>
                  <div className="bg-warm-ivory p-gutter-lg flex items-center justify-center h-40 sm:h-44">
                    <svg
                      viewBox="0 0 220 120"
                      className="w-full h-full stroke-charcoal fill-none"
                      strokeWidth="1.25"
                      aria-label="Wet and Dry Zone plan diagram"
                    >
                      <rect x="20" y="22" width="84" height="74" className="fill-olive-container stroke-deep-olive" />
                      <rect x="116" y="22" width="84" height="74" className="fill-off-white stroke-muted-bronze" />
                      <text x="62" y="56" textAnchor="middle" className="fill-charcoal stroke-none font-label text-[9px] uppercase">
                        Wet Zone
                      </text>
                      <text x="62" y="70" textAnchor="middle" className="fill-ink-muted stroke-none font-body text-[8px]">
                        Wash &amp; Prep
                      </text>
                      <text x="158" y="56" textAnchor="middle" className="fill-charcoal stroke-none font-label text-[9px] uppercase">
                        Dry Zone
                      </text>
                      <text x="158" y="70" textAnchor="middle" className="fill-ink-muted stroke-none font-body text-[8px]">
                        Cook &amp; Pantry
                      </text>
                    </svg>
                  </div>
                  <h3 className="font-headline text-headline-md text-charcoal">Wet &amp; Dry Zone Planning</h3>
                  <p className="font-body text-body-sm md:text-body-md text-ink-muted text-pretty">
                    Dedicated separation between moisture-heavy washing zones and dry cooking, spice, and pantry storage preserves cabinet longevity and daily hygiene.
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 06 – MATERIALS & FINISHES */}
      <section ref={materialsSectionRef} id="materials" className="bg-off-white py-section-sm md:py-section-lg overflow-x-clip">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-start">
            <Reveal className="lg:col-span-5 min-w-0 flex flex-col gap-gutter-md md:gap-gutter-lg">
              <span className="font-label text-label-md md:text-label-lg text-muted-bronze-text uppercase">
                Material Library
              </span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal text-balance">
                Every Detail Makes a Difference.
              </h2>
              <p className="font-body text-body-md md:text-body-lg text-ink-muted text-pretty">
                Curated architectural surfaces selected for tactile warmth, colour stability, and effortless daily care.
              </p>
              <div className="grid grid-cols-2 gap-gutter-sm sm:gap-gutter-md pt-gutter-xs sm:pt-gutter-sm">
                <div className="overflow-hidden bg-taupe-container group">
                  <div ref={materialImg1WrapRef} className="will-change-transform">
                    <ResponsiveImage
                      src="/images/material-wood-bronze.png"
                      alt="Macro view of natural wood veneer and brushed bronze hardware"
                      width={1024}
                      height={1024}
                      sizes="(max-width: 1024px) 50vw, 22vw"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-36 sm:h-52 object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
                <div className="overflow-hidden bg-taupe-container group">
                  <div ref={materialImg2WrapRef} className="will-change-transform">
                    <ResponsiveImage
                      src="/images/material-stone-slab.png"
                      alt="Macro view of honed natural stone and matte architectural laminate"
                      width={1024}
                      height={1024}
                      sizes="(max-width: 1024px) 50vw, 22vw"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-36 sm:h-52 object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>
              <div className="pt-gutter-xs sm:pt-gutter-sm">
                <button
                  type="button"
                  onClick={() =>
                    openModal({
                      requirements: 'Requesting a material & finish sample walkthrough at the studio.',
                    })
                  }
                  className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-gutter-xl py-gutter-md bg-transparent text-charcoal border border-charcoal rounded-xs uppercase transition-colors duration-state-change hover:bg-charcoal hover:text-on-charcoal"
                >
                  <span className="font-label text-label-lg">Explore Materials</span>
                </button>
              </div>
            </Reveal>

            <div className="lg:col-span-7 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm sm:gap-gutter-lg">
              {materialCategories.map((mat, idx) => (
                <Reveal key={mat.title} delayMs={idx * 70} className="flex min-w-0">
                  <div className="w-full bg-warm-ivory p-gutter-md sm:p-gutter-lg border border-outline-subtle flex flex-col gap-gutter-sm transition-colors duration-state-change hover:border-charcoal">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-title text-title-md text-charcoal">{mat.title}</span>
                      <span
                        className={`w-5 h-5 shrink-0 rounded-full ${mat.swatchClass} border border-outline-subtle`}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="font-body text-body-sm text-ink-muted">{mat.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Complete 8 Product Lines + Authorized Channel Partner Brands */}
          <div className="mt-gutter-2xl pt-gutter-xl border-t border-outline-subtle flex flex-col gap-gutter-lg">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
              <div>
                <span className="font-label text-label-md text-muted-bronze-text uppercase">
                  Complete Interior Woodwork · Authorized Channel Partners
                </span>
                <h3 className="font-headline text-headline-md text-charcoal mt-gutter-xs">
                  All 8 NWI HOMES™ Offerings &amp; Brand Ecosystem
                </h3>
              </div>
              <Link
                to="/products"
                className="inline-flex items-center gap-gutter-xs font-label text-label-md text-charcoal uppercase border-b border-charcoal pb-gutter-xs hover:text-muted-bronze-text hover:border-muted-bronze-text shrink-0"
              >
                <span>Explore Full Product Scope</span>
                <IconArrowForward className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-sm sm:gap-gutter-md">
              {productOfferings.map((item) => (
                <Link
                  key={item.slug}
                  to={item.hasDedicatedLayoutsRoute ? '/collections' : `/products/${item.slug}`}
                  className="bg-warm-ivory border border-outline-subtle p-gutter-md flex items-center justify-between gap-gutter-sm hover:border-charcoal transition-colors duration-state-change group"
                >
                  <span className="font-title text-body-md text-charcoal group-hover:text-muted-bronze-text">
                    {item.title}
                  </span>
                  <IconArrowForward className="w-3.5 h-3.5 text-ink-muted shrink-0 transition-transform duration-state-change group-hover:translate-x-1" />
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
              <span className="font-label text-label-md text-ink-muted uppercase mr-gutter-xs">
                Authorized Channel Partner:
              </span>
              {siteConfig.authorizedPartners.map((brand) => (
                <span
                  key={brand}
                  className="px-gutter-md py-1 bg-warm-ivory border border-outline-subtle font-label text-label-md text-charcoal uppercase"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07 – BEFORE & AFTER TRANSFORMATION (Progressive scroll-driven aperture reveal) */}
      <section ref={baSectionRef} id="transformation" className="bg-warm-ivory py-section-sm md:py-section-lg overflow-x-clip">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md lg:gap-gutter-xl mb-gutter-lg md:mb-gutter-xl">
              <div className="min-w-0 flex flex-col gap-gutter-xs md:gap-gutter-sm">
                <span className="font-label text-label-md md:text-label-lg text-muted-bronze-text uppercase">
                  The Transformation
                </span>
                <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal">
                  See the Transformation.
                </h2>
              </div>
              <p className="font-body text-body-sm md:text-body-md text-ink-muted max-w-md">
                Drag the slider across the space to compare an ordinary dated layout with a bespoke modular kitchen transformation.
              </p>
            </div>
          </Reveal>

          <div ref={baStageRef} className="will-change-transform">
            <BeforeAfterSlider
              beforeImage="/images/transformation-before.png"
              beforeAlt="Before modular kitchen transformation"
              afterImage="/images/transformation-after.png"
              afterAlt="After modular kitchen transformation"
            />
          </div>
        </div>
      </section>

      {/* SECTION 08 – FEATURED PROJECTS (Cinematic image reveal + scroll-progress text drift) */}
      <section ref={projectsSectionRef} id="projects" className="bg-off-white py-section-sm md:py-section-lg overflow-x-clip">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl">
          <div ref={projectsHeaderRef} className="will-change-transform">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-lg mb-gutter-xl">
                <div className="min-w-0 flex flex-col gap-gutter-xs md:gap-gutter-sm">
                  <span className="font-label text-label-md md:text-label-lg text-muted-bronze-text uppercase">
                    Company Portfolio
                  </span>
                  <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal">
                    Spaces We&apos;ve Brought to Life.
                  </h2>
                </div>
                <Link
                  to="/projects"
                  className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-gutter-xl py-gutter-md bg-transparent text-charcoal border border-charcoal rounded-xs uppercase transition-colors duration-state-change hover:bg-charcoal hover:text-on-charcoal shrink-0"
                >
                  <span className="font-label text-label-lg">View All Projects</span>
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Category Filter Tabs */}
          <div className="mb-gutter-xl">
            <div
              role="tablist"
              aria-label="Project categories"
              className="flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-sm md:gap-gutter-xl border-b border-outline-subtle"
            >
              {projectCategories.map((cat) => {
                const isSelected = activeProjectFilter === cat.key;
                return (
                  <button
                    key={cat.key}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveProjectFilter(cat.key)}
                    className={`pb-gutter-sm md:pb-gutter-md border-b-2 font-label text-label-md md:text-label-lg uppercase whitespace-nowrap transition-colors duration-state-change ${
                      isSelected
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

          {/* Editorial Project Grid */}
          <div
            key={activeProjectFilter}
            className="af-crossfade grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg md:gap-gutter-xl"
            id="projects-grid"
          >
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.slug} delayMs={idx * 90} className="flex min-w-0">
                <article className="w-full group bg-warm-ivory border border-outline-subtle overflow-hidden flex flex-col transition-colors duration-state-change hover:border-warm-taupe">
                  <Link to={`/projects/${project.slug}`} className="overflow-hidden bg-taupe-container block">
                    <div
                      ref={(el) => {
                        projectImgWrapRefs.current[idx] = el;
                      }}
                      className="will-change-transform"
                    >
                      <ResponsiveImage
                        src={project.heroImage}
                        alt={project.heroAlt}
                        width={project.heroImageWidth || 1200}
                        height={project.heroImageHeight || 896}
                        sizes="(max-width: 768px) 100vw, 33vw"
                        loading="lazy"
                        decoding="async"
                        className={`w-full h-56 sm:h-72 object-cover ${project.heroObjectPosition || 'object-center'} transition-transform duration-image-zoom ease-image-zoom group-hover:scale-[1.035]`}
                      />
                    </div>
                  </Link>
                  <div
                    ref={(el) => {
                      projectTextRefs.current[idx] = el;
                    }}
                    className="p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-xs flex-1 justify-between min-w-0 will-change-transform"
                  >
                    <div className="min-w-0">
                      <span className="font-label text-label-md text-muted-bronze-text uppercase">
                        {project.categoryLabel}
                      </span>
                      <h3 className="font-headline text-headline-md text-charcoal mt-gutter-xs">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="hover:text-muted-bronze-text transition-colors duration-state-change"
                        >
                          {project.title}
                        </Link>
                      </h3>
                      <p className="font-body text-body-sm text-ink-muted">{project.location}</p>
                    </div>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="mt-gutter-sm self-start inline-flex items-center gap-gutter-xs font-label text-label-md text-charcoal uppercase border-b border-charcoal pb-gutter-xs hover:text-muted-bronze-text hover:border-muted-bronze-text transition-colors duration-state-change"
                    >
                      <span>View Project</span>
                      <IconArrowForward className="w-4 h-4 transition-transform duration-state-change group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 09 – WHY CHOOSE US */}
      <section id="why-us" className="bg-warm-ivory py-section-sm md:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl md:mb-gutter-2xl">
              <div className="max-w-2xl flex flex-col gap-gutter-xs md:gap-gutter-sm">
                <span className="font-label text-label-md md:text-label-lg text-muted-bronze-text uppercase">
                  Our Commitment
                </span>
                <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal">
                  Thoughtful Design. Reliable Execution.
                </h2>
              </div>
              <div className="flex flex-wrap gap-gutter-md shrink-0">
                <Link
                  to="/credentials"
                  className="inline-flex items-center gap-gutter-xs font-label text-label-md text-charcoal uppercase border-b border-charcoal pb-gutter-xs hover:text-muted-bronze-text hover:border-muted-bronze-text"
                >
                  <span>Certifications &amp; Credentials</span>
                  <IconArrowForward className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/references"
                  className="inline-flex items-center gap-gutter-xs font-label text-label-md text-charcoal uppercase border-b border-charcoal pb-gutter-xs hover:text-muted-bronze-text hover:border-muted-bronze-text"
                >
                  <span>Tender &amp; Approved-Makes Refs</span>
                  <IconArrowForward className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-gutter-2xl gap-y-gutter-lg md:gap-y-gutter-xl border-t border-outline-subtle pt-gutter-lg md:pt-gutter-2xl">
            {companyWhyChooseUsPillars.map((item, idx) => (
              <Reveal key={item.index} delayMs={(idx % 3) * 80} className="min-w-0">
                <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-muted-bronze-text">{item.index}</span>
                  <h3 className="font-title text-title-md md:text-title-lg text-charcoal">{item.title}</h3>
                  <p className="font-body text-body-sm md:text-body-md text-ink-muted">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 – COMPLETE 10-STEP SCOPE OF WORK */}
      <section id="process" className="bg-deep-olive text-on-deep-olive py-section-sm md:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl md:mb-gutter-2xl">
              <div className="max-w-2xl flex flex-col gap-gutter-xs md:gap-gutter-sm">
                <span className="font-label text-label-md md:text-label-lg text-olive-container uppercase">
                  Complete Scope of Work
                </span>
                <h2 className="font-display text-display-lg-mobile md:text-display-lg text-off-white">
                  Ten Disciplined Stages From Inspection to Handover.
                </h2>
              </div>
              <Link
                to="/credentials#quality-assurance"
                className="inline-flex items-center gap-gutter-xs font-label text-label-md text-olive-container uppercase border-b border-olive-container/60 pb-gutter-xs hover:text-off-white hover:border-off-white shrink-0"
              >
                <span>Quality Assurance &amp; Certificates</span>
                <IconArrowForward className="w-3.5 h-3.5" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-lg md:gap-gutter-xl border-t border-olive-container/30 pt-gutter-lg md:pt-gutter-2xl">
            {scopeOfWorkSteps.map((step, idx) => (
              <Reveal key={step.stepNumber} delayMs={(idx % 5) * 60} className="min-w-0">
                <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-olive-container">{step.stepNumber}</span>
                  <h3 className="font-title text-title-md text-off-white">{step.title}</h3>
                  <p className="font-body text-body-sm text-warm-ivory/90">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11 – MEET THE FOUNDER / DESIGNER (Sticky portrait + gliding biography) */}
      <section ref={founderSectionRef} id="founder" className="bg-warm-ivory py-section-sm md:py-section-lg overflow-x-clip">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-2xl items-start lg:min-h-[820px]">
          <div className="lg:col-span-5 lg:sticky lg:top-28 min-w-0">
            <Reveal variant="image">
              <div className="overflow-hidden bg-taupe-container group">
                <div ref={founderImgWrapRef} className="will-change-transform">
                  <ResponsiveImage
                    src={founderProfile.portraitImage}
                    alt={founderProfile.portraitAlt}
                    width={896}
                    height={1200}
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-96 sm:h-[480px] lg:h-[580px] object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:py-16 min-w-0">
            <div ref={founderTextRef} className="will-change-transform">
              <Reveal delayMs={120} className="flex flex-col gap-gutter-md md:gap-gutter-lg">
                <span className="font-label text-label-md md:text-label-lg text-muted-bronze-text uppercase">
                  {founderProfile.roleTitle}
                </span>
                <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal text-balance">
                  The Vision Behind Every Design.
                </h2>
                <div className="flex flex-col gap-gutter-xs border-l-2 border-muted-bronze pl-gutter-lg">
                  <p className="font-headline text-headline-md text-charcoal">{founderProfile.namePlaceholder}</p>
                  <p className="font-body text-body-sm text-ink-muted">{founderProfile.roleTitle}</p>
                </div>
                <p className="font-body text-body-md md:text-body-lg text-ink-muted text-pretty">
                  {founderProfile.homepageBioPlaceholder}
                </p>
                <blockquote className="font-headline italic text-title-lg text-charcoal">
                  {founderProfile.homepageQuotePlaceholder}
                </blockquote>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md lg:gap-gutter-lg border-t border-b border-outline-subtle py-gutter-md">
                  <div className="min-w-0">
                    <span className="font-label text-label-md text-ink-muted uppercase block">Experience</span>
                    <span className="font-title text-title-md text-charcoal">
                      {founderProfile.homepageExperiencePlaceholder}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="font-label text-label-md text-ink-muted uppercase block">Specialization</span>
                    <span className="font-title text-title-md text-charcoal">
                      {founderProfile.specializationPlaceholder}
                    </span>
                  </div>
                </div>
                <div>
                  <Link
                    to="/founder"
                    className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-gutter-xl py-gutter-md bg-transparent text-charcoal border border-charcoal rounded-xs uppercase transition-colors duration-state-change hover:bg-charcoal hover:text-on-charcoal"
                  >
                    <span className="font-label text-label-lg">Explore Personal Portfolio</span>
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11B – TRUSTED PROJECT EXPERIENCE (Verified AIIMS Jodhpur & IISER Bhopal Credentials) */}
      <section id="trusted-experience" className="bg-warm-ivory py-section-sm md:py-section-lg border-t border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <Reveal className="max-w-2xl flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md md:text-label-lg text-muted-bronze-text uppercase">
                Verified Completion Records
              </span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal text-balance">
                Trusted Project Experience.
              </h2>
              <p className="font-body text-body-md text-ink-muted text-pretty">
                Documented modular kitchen, wardrobe, and vanity execution backed by original completion certificates from principal contracting firms.
              </p>
            </Reveal>
            <Reveal delayMs={100}>
              <Link
                to="/projects#completed-certifications"
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-charcoal uppercase border-b border-charcoal pb-gutter-xs hover:text-muted-bronze-text hover:border-muted-bronze-text group"
              >
                <span>Explore Our Project Credentials</span>
                <IconArrowForward className="w-4 h-4 transition-transform duration-state-change group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
            {completedProjectCertifications
              .filter((item) => item.featuredOnHomepage)
              .map((project, idx) => (
                <Reveal key={project.id} delayMs={idx * 90} className="flex min-w-0">
                  <article className="w-full bg-off-white border border-outline-subtle p-gutter-lg flex flex-col sm:flex-row gap-gutter-lg items-start justify-between">
                    <button
                      type="button"
                      onClick={() => setActiveDoc(project.primaryCertificate)}
                      className="w-full sm:w-40 shrink-0 border border-outline-subtle bg-ivory-container overflow-hidden group text-left"
                      aria-label={`Inspect Completion Certificate for ${project.shortName}`}
                    >
                      <img
                        src={withBase(project.primaryCertificate.thumbSrc)}
                        alt={`${project.shortName} Completion Certificate`}
                        width={400}
                        height={540}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-52 object-cover object-top transition-transform duration-image-zoom ease-image-zoom group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-gutter-md">
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-[11px] text-muted-bronze-text uppercase">
                          Completion Year: {project.completionYear} · Client: {project.issuingContractor}
                        </span>
                        <h3 className="font-headline text-headline-md text-charcoal">
                          {project.shortName}
                        </h3>
                        <p className="font-body text-body-sm text-charcoal font-medium">
                          {project.workCategory}
                        </p>
                        <p className="font-body text-[13px] text-ink-muted text-pretty">
                          Certified Completed Value: <strong>{project.certifiedWorkValueShort}</strong> (Certificate dated {project.completionCertificateDate}).
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs border-t border-outline-subtle">
                        <button
                          type="button"
                          onClick={() => setActiveDoc(project.primaryCertificate)}
                          className="px-gutter-md py-gutter-xs bg-deep-olive text-on-deep-olive font-label text-[11px] uppercase rounded-xs hover:bg-charcoal transition-colors duration-state-change"
                        >
                          View Certificate
                        </button>
                        <Link
                          to="/projects#completed-certifications"
                          className="px-gutter-md py-gutter-xs border border-charcoal text-charcoal font-label text-[11px] uppercase rounded-xs hover:bg-charcoal hover:text-off-white transition-colors duration-state-change"
                        >
                          Explore Credentials
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
          </div>
        </div>
      </section>

      {/* SECTION 12 – CLIENT TESTIMONIALS (Scroll-based entrance + crossfade carousel) */}
      <section ref={testimonialSectionRef} id="testimonials" className="bg-off-white py-section-sm md:py-section-lg overflow-x-clip">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl">
          <div ref={testimonialWrapRef} className="will-change-transform">
            <Reveal>
              <TestimonialCarousel />
            </Reveal>
          </div>
        </div>
      </section>

      <FaqSection headline="Answers Before Your Consultation." items={generalFaqs} bgClass="bg-warm-ivory" />

      <DocumentLightbox doc={activeDoc} onClose={() => setActiveDoc(null)} />

      {/* SECTION 13 – CONSULTATION CTA (Cinematic backdrop parallax + staggered finishing entrance) */}
      <section ref={contactSectionRef} id="contact" className="relative py-section-sm md:py-section-lg bg-charcoal overflow-hidden">
        <ResponsiveImage
          imgRef={contactBgRef}
          src="/images/closing-cta-kitchen.png"
          alt="Warm luxury modular kitchen at dusk"
          width={1376}
          height={768}
          sizes="100vw"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover will-change-transform"
        />
        <div className="absolute inset-0 bg-charcoal/65" aria-hidden="true" />

        <div className="relative z-10 max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-center">
          <div ref={contactLeftRef} className="lg:col-span-6 min-w-0 will-change-transform">
            <Reveal className="flex flex-col gap-gutter-md md:gap-gutter-lg">
              <span className="font-label text-label-md md:text-label-lg text-warm-taupe uppercase">
                Private Consultation
              </span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-off-white text-balance">
                Your Dream Kitchen Starts with a Conversation.
              </h2>
              <p className="font-body text-body-md md:text-body-lg text-warm-ivory text-pretty">
                Let&apos;s create a kitchen that feels uniquely yours.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-gutter-sm sm:gap-gutter-md pt-gutter-xs sm:pt-gutter-sm">
                <button
                  type="button"
                  onClick={() => document.getElementById('consult-name')?.focus()}
                  className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg sm:px-gutter-xl py-gutter-md bg-deep-olive text-on-deep-olive border border-deep-olive rounded-xs uppercase hover:bg-charcoal hover:border-off-white transition-colors duration-state-change"
                >
                  <span className="font-label text-label-lg">Book Your Free Consultation</span>
                </button>
                <WhatsAppButton />
              </div>
            </Reveal>
          </div>

          <Reveal delayMs={140} className="lg:col-span-5 lg:col-start-8 min-w-0 bg-warm-ivory p-gutter-lg md:p-gutter-xl border border-outline-subtle">
            <h3 className="font-headline text-headline-md text-charcoal mb-gutter-md">
              Request a Studio Consultation
            </h3>
            <ConsultationForm
              sourcePage="Homepage Consultation Form"
              submitLabel="Submit Enquiry"
              focusTriggerId="consult-name"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
