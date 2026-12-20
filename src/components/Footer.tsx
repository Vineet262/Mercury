import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, PageRoute } from '../data/mercuryData';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <>
      <footer className="border-t border-light-primary-container bg-light-primary text-light-on-primary">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-3">
            <span className="font-headline text-xl font-bold text-light-on-primary">
              {BUSINESS_INFO.name}
            </span>
            <p className="text-sm leading-relaxed text-light-on-primary-container">
              Sales &amp; Services for lithium batteries, home UPS systems, generators, and solar
              energy solutions in Secunderabad.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-headline text-base font-semibold text-light-on-primary">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-1.5 text-sm text-light-on-primary-container">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'home')}
                  className="hover:text-light-on-primary hover:underline"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'about')}
                  className="hover:text-light-on-primary hover:underline"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'products')}
                  className="hover:text-light-on-primary hover:underline"
                >
                  Products
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'services')}
                  className="hover:text-light-on-primary hover:underline"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('brands')}
                  className="hover:text-light-on-primary hover:underline"
                >
                  Brands
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-light-on-primary hover:underline"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-headline text-base font-semibold text-light-on-primary">
              Solutions
            </h3>
            <ul className="flex flex-col gap-1.5 text-sm text-light-on-primary-container">
              <li>Lithium Batteries (LiFePO4)</li>
              <li>Home UPS &amp; Inverters</li>
              <li>Home &amp; Commercial Generators</li>
              <li>Solar Panels &amp; Storage</li>
              <li>Installation &amp; Maintenance</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2.5">
            <h3 className="font-headline text-base font-semibold text-light-on-primary">
              Contact
            </h3>
            <p className="text-sm text-light-on-primary-container">{BUSINESS_INFO.contactPerson}</p>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="font-mono text-sm font-medium text-light-on-primary tabular-nums hover:underline"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
            <p className="text-sm text-light-on-primary-container">{BUSINESS_INFO.addressFull}</p>
            <a
              href={BUSINESS_INFO.defaultWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-light-secondary-container hover:underline"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="border-t border-light-primary-container px-6 pt-5 pb-20 text-center sm:pb-8">
          <p className="text-xs text-light-on-primary-container">
            © 2026 {BUSINESS_INFO.name}. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Action */}
      <a
        href={BUSINESS_INFO.defaultWhatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Mercury Enterprises on WhatsApp"
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-light-secondary px-4 py-2.5 text-sm font-semibold text-light-on-secondary shadow-md transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      {/* Floating Mobile Call Action */}
      <a
        href={BUSINESS_INFO.phoneHref}
        aria-label="Call Mercury Enterprises"
        className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full bg-light-primary px-4 py-2.5 text-sm font-semibold text-light-on-primary shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 md:hidden"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        <span>Call Now</span>
      </a>
    </>
  );
}
