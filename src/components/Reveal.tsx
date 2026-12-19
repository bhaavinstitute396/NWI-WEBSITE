import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  delayMs?: number;
  variant?: 'surface' | 'image';
  className?: string;
}

/**
 * SSR-safe, zero-layout-shift scroll reveal component.
 * Renders visibly on SSR and initial paint above the fold; smoothly reveals
 * below-the-fold sections when intersecting or scrolled past.
 */
export function Reveal({
  children,
  delayMs = 0,
  variant = 'surface',
  className = '',
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState<'idle' | 'hidden' | 'visible'>('idle');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setState('visible');
      return;
    }

    const isInOrAboveViewport = () => el.getBoundingClientRect().top < window.innerHeight * 0.96;

    if (isInOrAboveViewport()) {
      setState('visible');
      return;
    }

    setState('hidden');

    let observer: IntersectionObserver | null = null;
    const revealNow = () => {
      setState('visible');
      observer?.disconnect();
      window.removeEventListener('scroll', onScrollFallback);
    };

    const onScrollFallback = () => {
      if (isInOrAboveViewport()) {
        revealNow();
      }
    };

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            revealNow();
            break;
          }
        }
      },
      {
        threshold: 0.01,
        rootMargin: '80px 0px 40px 0px',
      }
    );

    observer.observe(el);
    window.addEventListener('scroll', onScrollFallback, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', onScrollFallback);
    };
  }, []);

  const baseClass = variant === 'image' ? 'af-reveal-image' : 'af-reveal';
  const style = delayMs > 0 ? ({ '--af-reveal-delay': `${delayMs}ms` } as CSSProperties) : undefined;

  return (
    <div
      ref={ref}
      data-reveal={state === 'idle' ? undefined : state}
      style={style}
      className={`${baseClass} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
