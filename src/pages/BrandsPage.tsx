import { useMemo, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import {
  BRANDS,
  BRAND_CATEGORIES,
  BUSINESS_INFO,
  BrandCategory,
  buildWhatsAppUrl,
} from '../data/mercuryData';

interface BrandsPageProps {
  onRequestQuote: (interest: string, brandName?: string) => void;
}

export function BrandsPage({ onRequestQuote }: BrandsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<BrandCategory>('all');

  const filteredBrands = useMemo(() => {
    if (selectedCategory === 'all') return BRANDS;
    return BRANDS.filter((brand) => brand.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <main className="flex-1">
      {/* Brands Hero Banner */}
      <section className="border-b border-light-primary-container bg-light-primary py-16 text-light-on-primary">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-8">
            <p className="text-sm font-semibold text-light-secondary-container">
              6 Trusted Energy &amp; Power Brands
            </p>

            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-light-on-primary text-balance md:text-5xl">
              Available Brands
            </h1>

            <p className="max-w-prose text-lg leading-relaxed text-light-on-primary-container text-pretty">
              {BUSINESS_INFO.name} supplies and services batteries, home UPS systems, generators,
              and solar energy products from leading manufacturers.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
            <a
              href={buildWhatsAppUrl(
                'Hello Mercury Enterprises, I would like to check brand availability and pricing.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded bg-light-secondary px-6 py-3 text-sm font-semibold text-light-on-secondary whitespace-nowrap transition-opacity duration-150 hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Check Availability</span>
            </a>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded bg-light-surface-container-lowest px-6 py-3 text-sm font-semibold text-light-primary whitespace-nowrap transition-colors duration-150 hover:bg-light-surface-container-low"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Brands Showcase Grid */}
      <section id="brands-showcase" className="bg-light-surface py-16 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-3xl font-bold tracking-tight text-light-primary md:text-[34px]">
                Brands We Supply &amp; Service
              </h2>
              <p className="text-base text-light-on-surface-variant">
                Filter by category or enquire directly for availability and pricing.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Brand categories"
              className="flex flex-wrap items-center gap-2"
            >
              {BRAND_CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(category.id)}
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
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredBrands.map((brand) => (
              <article
                key={brand.id}
                className="flex h-full flex-col gap-5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-xs transition-shadow duration-150 hover:shadow-md"
              >
                <div className="flex items-center justify-center rounded-md border border-light-outline-variant/80 bg-light-surface-container-low px-4 py-7">
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded font-headline text-lg font-bold ${
                        brand.monogramVariant === 'secondary'
                          ? 'bg-light-secondary text-light-on-secondary'
                          : 'bg-light-primary text-light-on-primary'
                      }`}
                    >
                      {brand.monogram}
                    </span>
                    <span className="font-headline text-2xl font-semibold text-light-primary">
                      {brand.name}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col gap-1.5">
                  <span className="text-xs font-semibold text-light-secondary">
                    {brand.categoryLabel}
                  </span>
                  <h3 className="font-headline text-xl font-semibold text-light-primary">
                    {brand.fullTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-light-on-surface-variant">
                    {brand.description}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 border-t border-light-outline-variant pt-4">
                  <a
                    href={buildWhatsAppUrl(brand.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 rounded bg-light-secondary px-4 py-2.5 text-center text-sm font-semibold text-light-on-secondary whitespace-nowrap transition-opacity duration-150 hover:opacity-90"
                  >
                    Enquire on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => onRequestQuote(brand.enquiryInterest, brand.name)}
                    className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 text-sm font-semibold text-light-primary whitespace-nowrap transition-colors duration-150 hover:bg-light-surface-container-low"
                  >
                    Quote
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Consultation Banner */}
          <div className="flex flex-col items-start justify-between gap-6 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-xs md:flex-row md:items-center md:p-8">
            <div className="flex max-w-prose flex-col gap-1">
              <h3 className="font-headline text-2xl font-semibold text-light-primary">
                Need Help Choosing the Right Brand?
              </h3>
              <p className="text-sm text-light-on-surface-variant md:text-base">
                Speak with {BUSINESS_INFO.contactPerson} at {BUSINESS_INFO.name} for capacity
                sizing, availability, and installation support.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded bg-light-primary px-5 py-2.5 text-sm font-semibold text-light-on-primary whitespace-nowrap transition-colors duration-150 hover:bg-light-primary-container"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>
              <button
                type="button"
                onClick={() => onRequestQuote('')}
                className="inline-flex items-center gap-2 rounded bg-light-secondary px-5 py-2.5 text-sm font-semibold text-light-on-secondary whitespace-nowrap transition-opacity duration-150 hover:opacity-90"
              >
                Request a Quote
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
