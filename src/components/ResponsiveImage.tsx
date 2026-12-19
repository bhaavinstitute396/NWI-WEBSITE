import type { CSSProperties, ImgHTMLAttributes } from 'react';
import { withBase } from '../utils/assetUrl';

interface ResponsiveImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  hasResponsive768?: boolean;
  pictureClassName?: string;
  imgRef?: React.Ref<HTMLImageElement>;
  style?: CSSProperties;
}

/**
 * Serves modern WebP (+ 768w mobile variant when available) with PNG fallback,
 * honoring Vite BASE_URL so paths resolve on root and GitHub Pages subpaths.
 */
export function ResponsiveImage({
  src,
  alt,
  width,
  height,
  sizes = '100vw',
  hasResponsive768,
  pictureClassName,
  className,
  imgRef,
  loading = 'lazy',
  decoding = 'async',
  ...rest
}: ResponsiveImageProps) {
  const isLocalPng = src.startsWith('/images/') && src.endsWith('.png');
  const isLogo = src === '/images/company-logo.png';
  const basePath = isLocalPng ? src.slice(0, -4) : null;
  const shouldInclude768 =
    typeof hasResponsive768 === 'boolean' ? hasResponsive768 : Boolean(isLocalPng && !isLogo && width > 900);

  const resolvedFallback = withBase(src);

  if (!basePath) {
    return (
      <img
        ref={imgRef}
        src={resolvedFallback}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        className={className}
        {...rest}
      />
    );
  }

  const webpSrcSet = isLogo
    ? `${withBase('/images/company-logo-480w.webp')} 480w, ${withBase('/images/company-logo.webp')} 1905w`
    : shouldInclude768
      ? `${withBase(`${basePath}-768w.webp`)} 768w, ${withBase(`${basePath}.webp`)} ${width}w`
      : withBase(`${basePath}.webp`);

  return (
    <picture className={pictureClassName || 'contents'}>
      <source
        type="image/webp"
        srcSet={webpSrcSet}
        sizes={isLogo ? '(max-width: 1279px) 100px, 130px' : shouldInclude768 ? sizes : undefined}
      />
      <img
        ref={imgRef}
        src={resolvedFallback}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        className={className}
        {...rest}
      />
    </picture>
  );
}
