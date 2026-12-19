import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { setSsrSeoCollector, type SeoProps } from './components/SeoHead';

export function render(url: string): { html: string; seo: SeoProps | null } {
  let collectedSeo: SeoProps | null = null;
  setSsrSeoCollector((seo) => {
    collectedSeo = seo;
  });

  try {
    const html = renderToString(
      <StrictMode>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </StrictMode>
    );
    return { html, seo: collectedSeo };
  } finally {
    setSsrSeoCollector(null);
  }
}
