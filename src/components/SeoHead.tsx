import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';
import { withBase } from '../utils/assetUrl';

export interface SeoProps {
  title: string;
  description: string;
  canonicalPath: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'profile';
  structuredData?: Record<string, unknown> | Array<Record<string, unknown>>;
}

let ssrSeoCollector: ((seo: SeoProps) => void) | null = null;

export function setSsrSeoCollector(collector: ((seo: SeoProps) => void) | null) {
  ssrSeoCollector = collector;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead(props: SeoProps) {
  const {
    title,
    description,
    canonicalPath,
    ogImage = '/images/hero-kitchen.webp',
    ogType = 'website',
    structuredData,
  } = props;

  if (typeof window === 'undefined' && ssrSeoCollector) {
    ssrSeoCollector(props);
  }

  useEffect(() => {
    const canonicalUrl = `${siteConfig.canonicalBaseUrl}${canonicalPath}`;
    const resolvedOgPath = withBase(ogImage);
    const fullOgImage = resolvedOgPath.startsWith('http')
      ? resolvedOgPath
      : `${siteConfig.canonicalBaseUrl}${resolvedOgPath}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', `${siteConfig.brandName} — ${siteConfig.companyName}`);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', fullOgImage);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', fullOgImage);

    let canonicalEl = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    const existingLd = document.head.querySelectorAll('script[data-af-ld="true"]');
    existingLd.forEach((node) => node.remove());

    if (structuredData) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-af-ld', 'true');
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }
  }, [title, description, canonicalPath, ogImage, ogType, structuredData]);

  return null;
}
