import { Link, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { SeoHead } from './components/SeoHead';
import { ConsultationProvider } from './context/ConsultationContext';
import { siteConfig } from './data/siteConfig';
import { AboutPage } from './pages/AboutPage';
import { CertificationsPage } from './pages/CertificationsPage';
import { CollectionDetailPage } from './pages/CollectionDetailPage';
import { ContactPage } from './pages/ContactPage';
import { FounderPortfolioPage } from './pages/FounderPortfolioPage';
import { HomePage } from './pages/HomePage';
import { KitchenCollectionsPage } from './pages/KitchenCollectionsPage';
import { LegalPage } from './pages/LegalPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProjectGalleryPage } from './pages/ProjectGalleryPage';
import { ReferencesPage } from './pages/ReferencesPage';

function NotFoundPage() {
  return (
    <>
      <SeoHead
        title={`Page Not Found — ${siteConfig.brandName}`}
        description="The requested page could not be found."
        canonicalPath="/404"
      />
      <section className="bg-charcoal text-on-charcoal pt-32 pb-section-sm">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl">
          <span className="font-label text-label-md text-warm-taupe uppercase">404</span>
          <h1 className="font-display text-display-xl-mobile md:text-display-lg text-off-white mt-gutter-xs">
            Page Not Found
          </h1>
        </div>
      </section>
      <section className="bg-warm-ivory py-section-sm md:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col items-start gap-gutter-md">
          <p className="font-body text-body-md text-ink-muted">
            The route you requested does not exist. Explore our homepage, 8 product lines, credentials, tender references, or contact page.
          </p>
          <div className="flex flex-wrap gap-gutter-md">
            <Link
              to="/"
              className="px-gutter-xl py-gutter-md bg-deep-olive text-on-deep-olive font-label text-label-lg uppercase rounded-xs hover:bg-charcoal"
            >
              Back to Homepage
            </Link>
            <Link
              to="/products"
              className="px-gutter-xl py-gutter-md border border-charcoal text-charcoal font-label text-label-lg uppercase rounded-xs hover:bg-charcoal hover:text-off-white"
            >
              Products &amp; Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export function AppRoutes() {
  return (
    <ConsultationProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/collections" element={<KitchenCollectionsPage />} />
          <Route path="/collections/:category" element={<CollectionDetailPage />} />
          <Route path="/projects" element={<ProjectGalleryPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/credentials" element={<CertificationsPage />} />
          <Route path="/references" element={<ReferencesPage />} />
          <Route path="/founder" element={<FounderPortfolioPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<LegalPage mode="privacy" />} />
          <Route path="/terms" element={<LegalPage mode="terms" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </ConsultationProvider>
  );
}
