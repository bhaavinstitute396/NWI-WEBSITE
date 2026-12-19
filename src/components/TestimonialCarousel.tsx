import { useRef, useState } from 'react';
import { testimonials } from '../data/materials';
import { IconArrowBack, IconArrowForward } from './Icons';
import { ResponsiveImage } from './ResponsiveImage';

export function TestimonialCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const prev = () => setCurrentSlide((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrentSlide((i) => (i + 1) % testimonials.length);

  const current = testimonials[currentSlide];

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-lg mb-gutter-xl md:mb-gutter-2xl">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md md:text-label-lg text-muted-bronze-text uppercase">
            Client Perspectives
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal">
            Experiences That Speak for Themselves.
          </h2>
        </div>

        <div className="flex items-center gap-gutter-sm self-start sm:self-auto">
          <button
            id="testimonial-prev"
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline-subtle bg-off-white text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-on-charcoal transition-colors duration-state-change"
          >
            <IconArrowBack className="w-5 h-5" />
          </button>
          <span className="font-mono text-mono-sm text-ink-muted px-gutter-xs" aria-live="polite">
            0{currentSlide + 1} / 0{testimonials.length}
          </span>
          <button
            id="testimonial-next"
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline-subtle bg-off-white text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-on-charcoal transition-colors duration-state-change"
          >
            <IconArrowForward className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Testimonial Slide Container with touch swipe support and smooth crossfade */}
      <div
        id="testimonial-stage"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
          const diff = endX - touchStartX.current;
          if (Math.abs(diff) > 40) {
            if (diff < 0) next();
            else prev();
          }
          touchStartX.current = null;
        }}
        className="bg-warm-ivory border border-outline-subtle p-gutter-lg md:p-gutter-2xl overflow-hidden"
      >
        <div
          key={currentSlide}
          className="af-crossfade grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-2xl items-center"
        >
          <div className="lg:col-span-7 min-w-0 flex flex-col gap-gutter-md lg:gap-gutter-lg">
            <p id="testimonial-quote" className="font-headline text-title-lg md:text-headline-md text-charcoal text-pretty">
              {current.quote}
            </p>
            <div className="flex flex-col gap-gutter-xs">
              <span id="testimonial-author" className="font-title text-title-md text-charcoal">
                {current.author}
              </span>
              <span id="testimonial-location" className="font-body text-body-sm text-ink-muted">
                {current.location}
              </span>
            </div>
          </div>
          <div className="lg:col-span-5 min-w-0 overflow-hidden bg-taupe-container">
            <ResponsiveImage
              id="testimonial-image"
              src={current.image}
              alt={current.imageAlt}
              width={1200}
              height={896}
              sizes="(max-width: 1024px) 100vw, 40vw"
              loading="lazy"
              decoding="async"
              className="w-full h-56 sm:h-64 object-cover transition-transform duration-image-zoom ease-image-zoom hover:scale-105"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
