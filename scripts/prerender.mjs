import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrEntryPath = path.join(rootDir, 'dist-ssr', 'entry-server.js');

const { render } = await import(`file://${ssrEntryPath.replace(/\\/g, '/')}`);

const routes = [
  '/',
  '/about',
  '/products',
  '/products/modular-kitchens',
  '/products/wardrobes',
  '/products/designer-flush-doors',
  '/products/wooden-panel-wire-mesh-doors',
  '/products/door-frames',
  '/products/wire-mesh-shutters',
  '/products/vanity-units',
  '/products/office-furniture',
  '/collections',
  '/collections/l-shaped',
  '/collections/island',
  '/collections/u-shaped',
  '/collections/parallel',
  '/collections/straight',
  '/projects',
  '/projects/modern-island-residence',
  '/projects/luxury-villa-kitchen',
  '/projects/compact-urban-apartment',
  '/projects/contemporary-travertine-suite',
  '/projects/waterfall-island-penthouse',
  '/projects/parallel-smoked-oak-galley',
  '/credentials',
  '/references',
  '/founder',
  '/contact',
  '/privacy',
  '/terms',
];

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
const rawBasePath = (process.env.VITE_BASE_PATH || '/').trim();
const normalizedBasePath = rawBasePath.endsWith('/') ? rawBasePath : `${rawBasePath}/`;
const vercelHost = (
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  process.env.VERCEL_URL ||
  ''
).trim();
const siteUrlInput = (
  process.env.VITE_SITE_URL || (vercelHost ? `https://${vercelHost}` : 'http://localhost:3000')
)
  .trim()
  .replace(/\/+$/, '');
const subpathSuffix = normalizedBasePath === '/' ? '' : normalizedBasePath.slice(0, -1);
const fullBaseUrl = subpathSuffix && !siteUrlInput.endsWith(subpathSuffix)
  ? `${siteUrlInput}${subpathSuffix}`
  : siteUrlInput;

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function withDistBase(assetPath) {
  const trimmed = assetPath.startsWith('/') ? assetPath.slice(1) : assetPath;
  return `${normalizedBasePath}${trimmed}`;
}

function renderRouteToHtml(route) {
  const { html, seo } = render(route);
  let output = template.replace(
    '<div id="root"><!--app-html--></div>',
    `<div id="root" data-ssr-route="${route}">${html}</div>`
  );

  // Prefix root-relative icon & preload assets when deploying under a subpath (e.g. GitHub Pages)
  if (normalizedBasePath !== '/') {
    output = output
      .replace('href="/images/company-logo.png"', `href="${withDistBase('/images/company-logo.png')}"`)
      .replace('href="/images/gbp/kitchen-granite-hero.webp"', `href="${withDistBase('/images/gbp/kitchen-granite-hero.webp')}"`)
      .replace(
        'imagesrcset="/images/gbp/kitchen-granite-hero-768w.webp 768w, /images/gbp/kitchen-granite-hero.webp 1280w"',
        `imagesrcset="${withDistBase('/images/gbp/kitchen-granite-hero-768w.webp')} 768w, ${withDistBase('/images/gbp/kitchen-granite-hero.webp')} 1280w"`
      );
  }

  if (seo) {
    const canonicalUrl = `${fullBaseUrl}${seo.canonicalPath}`;
    const rawOgImg = seo.ogImage || '/images/gbp/kitchen-granite-hero.webp';
    const ogImage = rawOgImg.startsWith('http') ? rawOgImg : `${fullBaseUrl}${rawOgImg}`;

    output = output.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(seo.title)}</title>`);
    output = output.replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${escapeAttr(seo.description)}" />`
    );
    output = output.replace(
      /<link\s+rel="canonical"[\s\S]*?\/>/,
      `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`
    );
    output = output.replace(
      /<meta\s+property="og:type"[\s\S]*?\/>/,
      `<meta property="og:type" content="${escapeAttr(seo.ogType || 'website')}" />`
    );
    output = output.replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/,
      `<meta property="og:title" content="${escapeAttr(seo.title)}" />`
    );
    output = output.replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${escapeAttr(seo.description)}" />`
    );
    output = output.replace(
      /<meta\s+property="og:url"[\s\S]*?\/>/,
      `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`
    );
    output = output.replace(
      /<meta\s+property="og:image"[\s\S]*?\/>/,
      `<meta property="og:image" content="${escapeAttr(ogImage)}" />`
    );
    output = output.replace(
      /<meta\s+name="twitter:title"[\s\S]*?\/>/,
      `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`
    );
    output = output.replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/,
      `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`
    );
    output = output.replace(
      /<meta\s+name="twitter:image"[\s\S]*?\/>/,
      `<meta name="twitter:image" content="${escapeAttr(ogImage)}" />`
    );

    const ldScript = seo.structuredData
      ? `<script type="application/ld+json" data-af-ld="true">${JSON.stringify(seo.structuredData)}</script>`
      : '';
    output = output.replace('<!--app-head-->', ldScript);
  } else {
    output = output.replace('<!--app-head-->', '');
  }

  return output;
}

for (const route of routes) {
  const output = renderRouteToHtml(route);
  const targetPath =
    route === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, route.slice(1), 'index.html');

  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, output, 'utf-8');
}

// Pre-render 404.html fallback for GitHub Pages / static hosts
const notFoundHtml = renderRouteToHtml('/404');
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

// Generate sitemap.xml dynamically matching current environment URL
const indexableRoutes = routes.filter((r) => r !== '/privacy' && r !== '/terms');
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexableRoutes
  .map(
    (route) => `  <url>
    <loc>${escapeXml(`${fullBaseUrl}${route}`)}</loc>
    <changefreq>${route === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${route === '/' ? '1.0' : route.split('/').length === 2 ? '0.9' : '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

// Generate robots.txt pointing to active sitemap URL
const robotsTxt = `User-agent: *
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: PerplexityBot
Allow: /

Sitemap: ${fullBaseUrl}/sitemap.xml
`;
fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');

fs.rmSync(path.join(rootDir, 'dist-ssr'), { recursive: true, force: true });
console.log(`Pre-rendered ${routes.length} routes + 404.html + sitemap.xml (base: ${normalizedBasePath})`);
