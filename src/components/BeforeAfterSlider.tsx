import { useEffect, useRef, useState } from 'react';
import { IconSliderHandle } from './Icons';
import { ResponsiveImage } from './ResponsiveImage';

interface BeforeAfterSliderProps {
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
  heightClass?: string;
}

export function BeforeAfterSlider({
  beforeImage,
  beforeAlt,
  afterImage,
  afterAlt,
  heightClass = 'h-64 sm:h-[400px] lg:h-[540px]',
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const [containerWidth, setContainerWidth] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => setContainerWidth(el.offsetWidth);
    updateWidth();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateWidth);
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(95, Math.max(5, Math.round(rawPercent)));
    setPosition(clamped);
  };

  return (
    <div
      ref={containerRef}
      id="ba-container"
      className={`group relative w-full ${heightClass} overflow-hidden bg-charcoal select-none border border-outline-subtle touch-pan-y`}
      onPointerDown={(e) => {
        draggingRef.current = true;
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (draggingRef.current) {
          updateFromClientX(e.clientX);
        }
      }}
      onPointerUp={() => {
        draggingRef.current = false;
      }}
      onPointerCancel={() => {
        draggingRef.current = false;
      }}
    >
      <ResponsiveImage
        src={afterImage}
        alt={afterAlt}
        width={1376}
        height={768}
        sizes="(max-width: 1024px) 100vw, 1360px"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        id="ba-before-clip"
        className="absolute inset-y-0 left-0 overflow-hidden"
        style={{ width: `${position}%` }}
      >
        <ResponsiveImage
          id="ba-before-img"
          src={beforeImage}
          alt={beforeAlt}
          width={1376}
          height={768}
          sizes="(max-width: 1024px) 100vw, 1360px"
          loading="lazy"
          decoding="async"
          className="h-full max-w-none object-cover"
          style={{ width: containerWidth ? `${containerWidth}px` : '100%' }}
        />
      </div>

      {/* Divider Line + Handle */}
      <div
        id="ba-divider"
        className="absolute top-0 bottom-0 w-px bg-off-white pointer-events-none z-10"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-off-white text-charcoal flex items-center justify-center border border-outline-subtle transition-transform duration-state-change group-hover:scale-105">
          <IconSliderHandle className="w-5 h-5" />
        </div>
      </div>

      <span className="absolute top-4 left-4 sm:top-6 sm:left-6 px-gutter-md py-gutter-xs bg-charcoal/80 text-off-white font-label text-label-md uppercase pointer-events-none z-10">
        Before
      </span>
      <span className="absolute top-4 right-4 sm:top-6 sm:right-6 px-gutter-md py-gutter-xs bg-deep-olive/90 text-off-white font-label text-label-md uppercase pointer-events-none z-10">
        After
      </span>

      <input
        id="ba-range"
        type="range"
        min={5}
        max={95}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Before and after kitchen comparison slider"
        className="ba-slider-range absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
      />
    </div>
  );
}
