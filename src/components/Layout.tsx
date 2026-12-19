import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { captureUtmParams } from '../utils/analytics';
import { ConsultationModal } from './ConsultationModal';
import { Footer } from './Footer';
import { Header } from './Header';

export function Layout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  const prevPathRef = useRef(pathname);
  const [transitionKey, setTransitionKey] = useState<string | null>(null);

  useEffect(() => {
    captureUtmParams();
  }, [pathname]);

  useEffect(() => {
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      setTransitionKey(pathname);
    }
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-gutter-lg focus:py-gutter-sm focus:bg-charcoal focus:text-off-white focus:font-label focus:text-label-md focus:uppercase focus:rounded-xs"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-1 min-w-0">
        <div key={transitionKey || 'initial'} className={transitionKey ? 'af-crossfade' : undefined}>
          {children}
        </div>
      </main>
      <Footer />
      <ConsultationModal />
    </div>
  );
}
