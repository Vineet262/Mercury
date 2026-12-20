import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { HomePage } from './pages/HomePage';
import { BrandsPage } from './pages/BrandsPage';
import { ContactPage } from './pages/ContactPage';
import { PageRoute, ProductItem } from './data/mercuryData';

function resolveInitialRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'brands-page' || hash === 'brands-showcase') return 'brands';
  if (hash === 'contact-page' || hash === 'contact-form-section') return 'contact';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(resolveInitialRoute);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [quotePrefill, setQuotePrefill] = useState<{ interest: string; brand: string }>({
    interest: '',
    brand: '',
  });

  const navigate = useCallback((page: PageRoute, sectionId?: string) => {
    setCurrentPage(page);

    if (page === 'home') {
      const target = sectionId || 'home';
      setActiveSection(target);
      window.history.replaceState(null, '', target === 'home' ? '#home' : `#${target}`);
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(target);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 40);
      });
    } else if (page === 'brands') {
      window.history.replaceState(null, '', '#brands-showcase');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (page === 'contact') {
      window.history.replaceState(null, '', '#contact-form-section');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleRequestQuote = useCallback(
    (interest: string, brandName = '') => {
      setQuotePrefill({ interest, brand: brandName });
      navigate('contact');
    },
    [navigate]
  );

  // Highlight active homepage section on scroll
  useEffect(() => {
    if (currentPage !== 'home') return;
    const sectionIds = ['home', 'about', 'products', 'services', 'brands', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [currentPage]);

  return (
    <div className="flex min-h-screen flex-col bg-light-surface text-light-on-surface">
      <Header
        currentPage={currentPage}
        activeSection={activeSection}
        onNavigate={navigate}
      />

      {currentPage === 'home' && (
        <HomePage
          onNavigate={navigate}
          onSelectProduct={setSelectedProduct}
        />
      )}

      {currentPage === 'brands' && (
        <BrandsPage onRequestQuote={handleRequestQuote} />
      )}

      {currentPage === 'contact' && (
        <ContactPage
          preselectedInterest={quotePrefill.interest}
          preselectedBrand={quotePrefill.brand}
        />
      )}

      <Footer onNavigate={navigate} />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
