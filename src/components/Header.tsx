import { useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';
import { BUSINESS_INFO, PageRoute } from '../data/mercuryData';

interface HeaderProps {
  currentPage: PageRoute;
  activeSection: string;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function Header({ currentPage, activeSection, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (page: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  const navItems: {
    label: string;
    page: PageRoute;
    sectionId?: string;
    isActive: boolean;
  }[] = [
    {
      label: 'Home',
      page: 'home',
      sectionId: 'home',
      isActive: currentPage === 'home' && activeSection === 'home',
    },
    {
      label: 'About Us',
      page: 'home',
      sectionId: 'about',
      isActive: currentPage === 'home' && activeSection === 'about',
    },
    {
      label: 'Products',
      page: 'home',
      sectionId: 'products',
      isActive: currentPage === 'home' && activeSection === 'products',
    },
    {
      label: 'Services',
      page: 'home',
      sectionId: 'services',
      isActive: currentPage === 'home' && activeSection === 'services',
    },
    {
      label: 'Brands',
      page: 'brands',
      isActive: currentPage === 'brands' || (currentPage === 'home' && activeSection === 'brands'),
    },
    {
      label: 'Contact',
      page: 'contact',
      isActive: currentPage === 'contact',
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-light-outline-variant bg-light-surface-container-lowest shadow-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-3.5">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home', 'home')}
          className="flex shrink-0 items-center gap-2.5 rounded text-left whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
        >
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded bg-light-primary text-light-on-primary">
            <Zap className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-headline text-xl font-bold tracking-tight text-light-primary whitespace-nowrap shrink-0">
            {BUSINESS_INFO.name}
          </span>
        </button>

        {/* Zone 2: Primary Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleLinkClick(item.page, item.sectionId)}
              aria-current={item.isActive ? 'page' : undefined}
              className={`relative py-1 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-xs ${
                item.isActive
                  ? 'text-light-secondary after:absolute after:right-0 after:bottom-0 after:left-0 after:h-0.5 after:bg-light-secondary'
                  : 'text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden items-center justify-center rounded bg-light-secondary px-5 py-2.5 text-sm font-semibold text-light-on-secondary whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2 sm:inline-flex"
          >
            Get a Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="flex flex-col gap-1 border-t border-light-outline-variant bg-light-surface-container-lowest px-6 py-4 lg:hidden"
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleLinkClick(item.page, item.sectionId)}
              aria-current={item.isActive ? 'page' : undefined}
              className={`rounded px-3 py-2.5 text-left text-sm font-semibold transition-colors duration-150 ${
                item.isActive
                  ? 'bg-light-secondary-container/50 text-light-secondary'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="mt-2 inline-flex items-center justify-center rounded bg-light-secondary px-5 py-2.5 text-sm font-semibold text-light-on-secondary transition-opacity duration-150 hover:opacity-90"
          >
            Get a Quote
          </button>
        </nav>
      )}
    </header>
  );
}
