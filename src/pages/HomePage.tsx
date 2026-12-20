import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BatteryCharging,
  BatteryPlus,
  CheckCircle2,
  Handshake,
  HardHat,
  Headphones,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  Plug,
  Power,
  RefreshCw,
  Search,
  Settings,
  ShoppingBag,
  Sun,
  User,
  Wrench,
  Zap,
} from 'lucide-react';
import {
  BRANDS,
  BUSINESS_INFO,
  PRODUCTS,
  PRODUCT_CATEGORIES,
  PageRoute,
  ProductCategory,
  ProductItem,
  SERVICES,
  ServiceItem,
  WHY_CHOOSE_ITEMS,
  WhyChooseItem,
  buildWhatsAppUrl,
} from '../data/mercuryData';
import { SmartImage } from '../components/SmartImage';
import { EnquiryForm } from '../components/EnquiryForm';

interface HomePageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onSelectProduct: (product: ProductItem) => void;
}

function ServiceIcon({ iconKey }: { iconKey: ServiceItem['iconKey'] }) {
  const cls = 'h-6 w-6 text-light-secondary';
  switch (iconKey) {
    case 'shopping-bag':
      return <ShoppingBag className={cls} aria-hidden="true" />;
    case 'battery-plus':
      return <BatteryPlus className={cls} aria-hidden="true" />;
    case 'settings-power':
      return <Settings className={cls} aria-hidden="true" />;
    case 'zap':
      return <Zap className={cls} aria-hidden="true" />;
    case 'sun':
      return <Sun className={cls} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={cls} aria-hidden="true" />;
    case 'refresh':
      return <RefreshCw className={cls} aria-hidden="true" />;
    case 'hard-hat':
      return <HardHat className={cls} aria-hidden="true" />;
  }
}

function WhyChooseIcon({ iconKey }: { iconKey: WhyChooseItem['iconKey'] }) {
  const cls = 'h-6 w-6 text-light-secondary-container';
  switch (iconKey) {
    case 'check-circle':
      return <CheckCircle2 className={cls} aria-hidden="true" />;
    case 'zap':
      return <Zap className={cls} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={cls} aria-hidden="true" />;
    case 'map-pin':
      return <MapPin className={cls} aria-hidden="true" />;
  }
}

export function HomePage({ onNavigate, onSelectProduct }: HomePageProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCat = activeCategory === 'all' || product.category === activeCategory;
      const matchesQuery =
        !query ||
        product.title.toLowerCase().includes(query) ||
        product.shortTitle.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.categoryLabel.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section id="home" className="relative overflow-hidden bg-light-primary text-light-on-primary">
        <SmartImage
          src={BUSINESS_INFO.heroImage}
          alt="Modern solar panel and battery energy installation"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-light-primary via-light-primary/90 to-light-primary/55"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 py-16 lg:grid-cols-12 lg:py-24">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <p className="text-sm font-semibold tracking-wide text-light-secondary-container">
              {BUSINESS_INFO.addressShort} · {BUSINESS_INFO.tagline}
            </p>

            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-light-on-primary text-balance md:text-5xl lg:text-[52px] lg:leading-[1.12]">
              Powering Your Home. Energizing Your Future.
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-light-on-primary-container text-pretty">
              Reliable Battery, UPS, Generator and Solar Energy Solutions for Every Need.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection('products')}
                className="inline-flex items-center justify-center gap-2 rounded bg-light-secondary px-6 py-3 text-sm font-semibold text-light-on-secondary whitespace-nowrap transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-light-primary"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 rounded border border-light-on-primary-container/70 bg-light-primary-container/80 px-6 py-3 text-sm font-semibold text-light-on-primary whitespace-nowrap transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary"
              >
                <span>Contact Us</span>
              </button>
            </div>
          </div>

          {/* Direct Consultation Card */}
          <div className="lg:col-span-5">
            <div className="flex flex-col gap-5 rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-6 text-light-on-surface shadow-lg md:p-7">
              <div className="flex items-start justify-between gap-3 border-b border-light-outline-variant pb-4">
                <div>
                  <h2 className="font-headline text-xl font-semibold text-light-primary">
                    Direct Energy Consultation
                  </h2>
                  <p className="mt-0.5 text-sm text-light-on-surface-variant">
                    Speak with {BUSINESS_INFO.contactPerson} for product guidance
                  </p>
                </div>
                <Headphones className="h-6 w-6 shrink-0 text-light-secondary" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('lithium');
                    scrollToSection('products');
                  }}
                  className="flex flex-col items-start gap-2 rounded-lg bg-light-surface-container-low p-4 text-left transition-colors duration-150 hover:bg-light-surface-container"
                >
                  <BatteryCharging className="h-5 w-5 text-light-secondary" aria-hidden="true" />
                  <span className="text-sm font-semibold text-light-primary">Lithium &amp; UPS</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('solar');
                    scrollToSection('products');
                  }}
                  className="flex flex-col items-start gap-2 rounded-lg bg-light-surface-container-low p-4 text-left transition-colors duration-150 hover:bg-light-surface-container"
                >
                  <Sun className="h-5 w-5 text-light-secondary" aria-hidden="true" />
                  <span className="text-sm font-semibold text-light-primary">Solar Systems</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('generators');
                    scrollToSection('products');
                  }}
                  className="flex flex-col items-start gap-2 rounded-lg bg-light-surface-container-low p-4 text-left transition-colors duration-150 hover:bg-light-surface-container"
                >
                  <Power className="h-5 w-5 text-light-secondary" aria-hidden="true" />
                  <span className="text-sm font-semibold text-light-primary">Generators</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('services')}
                  className="flex flex-col items-start gap-2 rounded-lg bg-light-surface-container-low p-4 text-left transition-colors duration-150 hover:bg-light-surface-container"
                >
                  <Wrench className="h-5 w-5 text-light-secondary" aria-hidden="true" />
                  <span className="text-sm font-semibold text-light-primary">
                    Installation &amp; AMC
                  </span>
                </button>
              </div>

              <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded bg-light-primary px-4 py-2.5 text-sm font-semibold text-light-on-primary whitespace-nowrap transition-colors duration-150 hover:bg-light-primary-container"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hello Mercury Enterprises, I would like to enquire about your power solutions.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded bg-light-secondary px-4 py-2.5 text-sm font-semibold text-light-on-secondary whitespace-nowrap transition-opacity duration-150 hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section
        id="about"
        className="border-b border-light-outline-variant bg-light-surface-container-lowest py-16 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SmartImage
              src={BUSINESS_INFO.aboutImage}
              alt="Mercury Enterprises power backup and solar energy equipment"
              fallbackLabel={BUSINESS_INFO.name}
              className="h-72 w-full rounded-xl border border-light-outline-variant object-cover shadow-xs lg:h-full lg:min-h-[340px]"
            />
          </div>

          <div className="flex flex-col justify-center gap-5 lg:col-span-7">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-light-primary text-balance md:text-[34px]">
              About {BUSINESS_INFO.name}
            </h2>
            <p className="max-w-prose text-base leading-relaxed text-light-on-surface-variant md:text-[17px]">
              {BUSINESS_INFO.name} provides battery, backup power, generator and solar energy
              products and services. We aim to help residential and commercial customers find
              reliable power solutions according to their requirements.
            </p>

            <div className="grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <Package className="mt-0.5 h-5 w-5 shrink-0 text-light-secondary" aria-hidden="true" />
                <div>
                  <h3 className="font-headline text-base font-semibold text-light-primary">
                    Product Availability
                  </h3>
                  <p className="mt-0.5 text-sm text-light-on-surface-variant">
                    Ready access to trusted batteries, UPS, generators, and solar systems.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Handshake
                  className="mt-0.5 h-5 w-5 shrink-0 text-light-secondary"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-headline text-base font-semibold text-light-primary">
                    Customer-Focused Service
                  </h3>
                  <p className="mt-0.5 text-sm text-light-on-surface-variant">
                    Guidance tailored to your home or commercial load requirements.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Plug className="mt-0.5 h-5 w-5 shrink-0 text-light-secondary" aria-hidden="true" />
                <div>
                  <h3 className="font-headline text-base font-semibold text-light-primary">
                    Power Backup Solutions
                  </h3>
                  <p className="mt-0.5 text-sm text-light-on-surface-variant">
                    Uninterrupted backup systems for homes, offices, and commercial sites.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Sun className="mt-0.5 h-5 w-5 shrink-0 text-light-secondary" aria-hidden="true" />
                <div>
                  <h3 className="font-headline text-base font-semibold text-light-primary">
                    Solar &amp; Technical Support
                  </h3>
                  <p className="mt-0.5 text-sm text-light-on-surface-variant">
                    Clean solar installations backed by responsive technical assistance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Catalogue Section */}
      <section id="products" className="bg-light-surface py-16 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-3xl font-bold tracking-tight text-light-primary md:text-[34px]">
                Our Product Catalogue
              </h2>
              <p className="max-w-prose text-base text-light-on-surface-variant">
                Explore lithium batteries, home UPS and inverter systems, generators, and solar
                energy solutions. Contact us for pricing and availability.
              </p>
            </div>

            <div className="w-full md:w-80">
              <label className="relative flex items-center">
                <span className="sr-only">Search Products</span>
                <Search
                  className="pointer-events-none absolute left-3 h-4 w-4 text-light-on-surface-variant"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search batteries, UPS, solar..."
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest py-2.5 pr-4 pl-10 text-sm text-light-on-surface placeholder:text-light-on-surface-variant/80 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </label>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-col gap-6">
            <div
              role="tablist"
              aria-label="Product categories"
              className="flex flex-wrap items-center gap-2"
            >
              {PRODUCT_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category.id)}
                    className={`rounded-md px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                      isSelected
                        ? 'bg-light-primary text-light-on-primary'
                        : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="flex h-full flex-col overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-lowest shadow-xs transition-shadow duration-150 hover:shadow-md"
                  >
                    <SmartImage
                      src={product.image}
                      alt={product.imageAlt}
                      fallbackLabel={product.shortTitle}
                      className="h-44 w-full object-cover"
                    />
                    <div className="flex flex-1 flex-col gap-3 p-5">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-light-on-surface-variant">
                          <span className="text-light-secondary">{product.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{product.priceLabel}</span>
                        </div>
                        <h3 className="font-headline text-lg font-semibold leading-snug text-light-primary">
                          {product.shortTitle}
                        </h3>
                      </div>

                      <p className="flex-1 text-sm leading-relaxed text-light-on-surface-variant">
                        {product.description}
                      </p>

                      <div className="flex items-center gap-2 border-t border-light-outline-variant/70 pt-3.5">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="flex-1 rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-xs font-semibold text-light-primary whitespace-nowrap transition-colors duration-150 hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                        >
                          View Details
                        </button>
                        <a
                          href={buildWhatsAppUrl(product.whatsappText)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 rounded bg-light-secondary px-3 py-2 text-center text-xs font-semibold text-light-on-secondary whitespace-nowrap transition-opacity duration-150 hover:opacity-90"
                        >
                          Enquire Now
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-6 py-12 text-center">
                <p className="text-sm text-light-on-surface-variant">
                  No matching products found. Try clearing your search or contact us directly for
                  assistance.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('all');
                    setSearchQuery('');
                  }}
                  className="rounded border border-light-outline-variant bg-light-surface px-4 py-2 text-sm font-semibold text-light-primary hover:bg-light-surface-container-low"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        className="border-t border-b border-light-outline-variant bg-light-surface-container-lowest py-16 lg:py-20"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6">
          <div className="flex max-w-prose flex-col gap-2">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-light-primary md:text-[34px]">
              Our Sales &amp; Services
            </h2>
            <p className="text-base text-light-on-surface-variant">
              From product selection to installation, replacement, and ongoing maintenance, our team
              supports every stage of your power setup.
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="flex h-full flex-col gap-3 rounded-lg border border-light-outline-variant bg-light-surface p-6 transition-colors duration-150 hover:border-light-outline"
              >
                <ServiceIcon iconKey={service.iconKey} />
                <h3 className="font-headline text-lg font-semibold text-light-primary">
                  {service.title}
                </h3>
                <p className="flex-1 text-sm leading-relaxed text-light-on-surface-variant">
                  {service.description}
                </p>
                <a
                  href={buildWhatsAppUrl(service.whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-light-secondary hover:underline"
                >
                  <span>Contact for Service</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Available Brands Preview Section */}
      <section id="brands" className="bg-light-surface py-16 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6">
          <div className="flex flex-col items-center gap-2 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-light-primary md:text-[34px]">
              Available Brands
            </h2>
            <p className="max-w-prose text-base text-light-on-surface-variant">
              We supply and service products from leading energy and power backup manufacturers.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {BRANDS.map((brand) => (
              <button
                key={brand.id}
                type="button"
                onClick={() => onNavigate('brands')}
                className="flex flex-col items-center justify-center gap-1 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-4 py-6 text-center shadow-xs transition-all duration-150 hover:border-light-primary hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <span className="font-headline text-base font-semibold text-light-primary">
                  {brand.name}
                </span>
                <span className="text-xs text-light-on-surface-variant">{brand.categoryLabel}</span>
              </button>
            ))}
          </div>

          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => onNavigate('brands')}
              className="inline-flex items-center gap-2 rounded border border-light-outline-variant bg-light-surface-container-lowest px-5 py-2.5 text-sm font-semibold text-light-primary transition-colors duration-150 hover:bg-light-surface-container-low"
            >
              <span>Explore All Brand Details</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Band */}
      <section className="bg-light-primary py-16 text-light-on-primary lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6">
          <div className="flex max-w-prose flex-col gap-2">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-light-on-primary md:text-[34px]">
              Why Choose {BUSINESS_INFO.name}
            </h2>
            <p className="text-base text-light-on-primary-container">
              Practical power solutions backed by direct consultation and reliable local service in
              Secunderabad.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-3 rounded-lg bg-light-primary-container p-6"
              >
                <WhyChooseIcon iconKey={item.iconKey} />
                <h3 className="font-headline text-lg font-semibold text-light-on-primary">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-light-on-primary-container">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Customer Enquiry Section */}
      <section id="contact" className="bg-light-surface py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-6 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-3xl font-bold tracking-tight text-light-primary md:text-[34px]">
                Contact Us for a Quote
              </h2>
              <p className="text-base text-light-on-surface-variant">
                Reach out by phone, WhatsApp, or the enquiry form below for pricing, product
                availability, or service visits.
              </p>
            </div>

            <div className="flex flex-col gap-5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-xs">
              <div className="flex items-start gap-3">
                <User className="mt-0.5 h-5 w-5 shrink-0 text-light-secondary" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-light-on-surface-variant">
                    Contact Person
                  </p>
                  <p className="font-headline text-base font-semibold text-light-primary">
                    {BUSINESS_INFO.contactPerson}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-light-secondary" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-light-on-surface-variant">
                    Phone &amp; WhatsApp
                  </p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-mono text-sm font-medium text-light-primary tabular-nums hover:text-light-secondary"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-light-secondary" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-light-on-surface-variant">Address</p>
                  <p className="text-sm text-light-on-surface">{BUSINESS_INFO.addressFull}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 border-t border-light-outline-variant pt-4">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded bg-light-primary px-4 py-2.5 text-sm font-semibold text-light-on-primary whitespace-nowrap transition-colors duration-150 hover:bg-light-primary-container"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 text-sm font-semibold text-light-primary whitespace-nowrap transition-colors duration-150 hover:bg-light-surface-container-low"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Open Map</span>
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-xs md:p-8 lg:col-span-7">
            <EnquiryForm submitLabel="Prepare Enquiry" rows={3} />
          </div>
        </div>
      </section>
    </main>
  );
}
