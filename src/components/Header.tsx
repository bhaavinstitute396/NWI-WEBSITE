import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useConsultation } from '../context/ConsultationContext';
import { siteConfig } from '../data/siteConfig';
import { IconClose, IconMenu } from './Icons';
import { ResponsiveImage } from './ResponsiveImage';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { openModal } = useConsultation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isHome = location.pathname === '/';
  const isAbout = location.pathname === '/about';
  const isProducts =
    location.pathname.startsWith('/products') || location.pathname.startsWith('/collections');
  const isProjects = location.pathname.startsWith('/projects');
  const isCredentials = location.pathname === '/credentials';
  const isReferences = location.pathname === '/references';
  const isFounder = location.pathname === '/founder';
  const isContact = location.pathname === '/contact';

  const activeClass = scrolled ? 'text-muted-bronze-text' : 'text-warm-taupe';

  const inactiveClass = scrolled
    ? 'hover:text-muted-bronze-text transition-colors duration-state-change'
    : 'hover:text-muted-bronze transition-colors duration-state-change';

  const navItems = [
    { label: 'Home', to: '/', active: isHome && !location.hash },
    { label: 'About Us', to: '/about', active: isAbout },
    { label: 'Products', to: '/products', active: isProducts },
    { label: 'Projects', to: '/projects', active: isProjects },
    { label: 'Credentials', to: '/credentials', active: isCredentials },
    { label: 'References', to: '/references', active: isReferences },
    { label: 'Founder', to: '/founder', active: isFounder },
    { label: 'Contact', to: '/contact', active: isContact },
  ];

  return (
    <header
      id="site-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-state-change ease-state-change border-b ${
        scrolled
          ? 'bg-warm-ivory text-charcoal border-outline-subtle'
          : 'bg-charcoal/45 text-off-white border-off-white/20'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-lg min-[1400px]:px-gutter-xl h-16 xl:h-20 flex items-center justify-between gap-gutter-sm min-[1360px]:gap-gutter-md">
        {/* Left: Official Company Logo */}
        <Link
          to="/"
          aria-label={`${siteConfig.logoAlt} — Home`}
          className="inline-flex items-center shrink-0 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-muted-bronze"
        >
          <ResponsiveImage
            src={siteConfig.logoPath}
            alt={siteConfig.logoAlt}
            width={1905}
            height={825}
            loading="eager"
            decoding="async"
            className={`h-8 sm:h-9 xl:h-10 min-[1380px]:h-11 w-auto object-contain transition-[filter,transform] duration-surface-enter ease-surface-enter group-hover:opacity-90 ${
              scrolled ? '' : '[filter:drop-shadow(0_0_2px_rgba(247,245,240,0.85))]'
            }`}
          />
        </Link>

        {/* Center: Desktop Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden xl:flex shrink-0 items-center gap-gutter-sm min-[1360px]:gap-gutter-md">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              aria-current={item.active ? 'page' : undefined}
              className={`font-label text-[11px] min-[1380px]:text-label-md tracking-[0.7px] min-[1380px]:tracking-[1.1px] uppercase whitespace-nowrap af-link-underline ${
                item.active ? activeClass : inactiveClass
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right: Desktop Outlined CTA */}
        <button
          id="nav-cta-btn"
          type="button"
          onClick={() => openModal()}
          className={`hidden xl:inline-flex shrink-0 items-center justify-center px-gutter-md min-[1380px]:px-gutter-lg py-gutter-sm border rounded-xs uppercase transition-all duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-muted-bronze ${
            scrolled
              ? 'bg-transparent border-charcoal text-charcoal hover:bg-charcoal hover:text-on-charcoal'
              : 'bg-charcoal/60 border-off-white text-off-white hover:bg-off-white hover:text-charcoal'
          }`}
        >
          <span className="font-label text-[11px] min-[1380px]:text-label-md tracking-[0.8px] min-[1380px]:tracking-[1.2px] whitespace-nowrap">
            Book a Free Consultation
          </span>
        </button>

        {/* Mobile & Tablet Menu Toggle (< 1280px) */}
        <button
          id="menu-toggle"
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-drawer"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-xs border transition-colors duration-state-change ${
            scrolled ? 'border-charcoal/40 text-charcoal' : 'border-off-white/40 text-off-white'
          }`}
        >
          {mobileOpen ? <IconClose className="w-5 h-5" /> : <IconMenu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile & Tablet Drawer Menu */}
      {mobileOpen && (
        <nav
          id="mobile-drawer"
          aria-label="Mobile Navigation"
          className="xl:hidden af-drawer-enter bg-warm-ivory text-charcoal border-t border-outline-subtle px-page-margin-mobile py-gutter-lg flex flex-col gap-gutter-md max-h-[calc(100vh-4rem)] overflow-y-auto"
        >
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              aria-current={item.active ? 'page' : undefined}
              onClick={() => setMobileOpen(false)}
              className={`font-label text-label-lg uppercase py-gutter-xs border-b border-outline-subtle ${
                item.active ? 'text-muted-bronze-text' : 'text-charcoal'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/collections"
            onClick={() => setMobileOpen(false)}
            className="font-label text-label-lg uppercase py-gutter-xs border-b border-outline-subtle text-charcoal"
          >
            Kitchen Collections
          </Link>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openModal();
            }}
            className="mt-gutter-xs w-full text-center min-h-[44px] py-gutter-md bg-deep-olive text-on-deep-olive font-label text-label-lg uppercase rounded-xs hover:bg-charcoal transition-colors duration-state-change"
          >
            Book a Free Consultation
          </button>
        </nav>
      )}
    </header>
  );
}
