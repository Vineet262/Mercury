import { ExternalLink, Map, MapPin, MessageCircle, Phone, Store, User } from 'lucide-react';
import { BUSINESS_INFO } from '../data/mercuryData';
import { EnquiryForm } from '../components/EnquiryForm';

interface ContactPageProps {
  preselectedInterest?: string;
  preselectedBrand?: string;
}

export function ContactPage({ preselectedInterest = '', preselectedBrand = '' }: ContactPageProps) {
  return (
    <main className="flex-1">
      {/* Contact Hero Banner */}
      <section className="border-b border-light-primary-container bg-light-primary py-16 text-light-on-primary">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-8">
            <p className="text-sm font-semibold text-light-secondary-container">
              Direct Sales &amp; Service Desk
            </p>

            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-light-on-primary text-balance md:text-5xl">
              Contact {BUSINESS_INFO.name}
            </h1>

            <p className="max-w-prose text-lg leading-relaxed text-light-on-primary-container text-pretty">
              Reach out to {BUSINESS_INFO.contactPerson} for pricing, product availability, or
              installation and maintenance support across Secunderabad.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded bg-light-surface-container-lowest px-6 py-3 text-sm font-semibold text-light-primary whitespace-nowrap transition-colors duration-150 hover:bg-light-surface-container-low"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={BUSINESS_INFO.defaultWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded bg-light-secondary px-6 py-3 text-sm font-semibold text-light-on-secondary whitespace-nowrap transition-opacity duration-150 hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section id="contact-form-section" className="bg-light-surface py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-6 lg:grid-cols-12">
          {/* Left Column: Business Info + Location */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <article className="flex flex-col gap-6 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-xs">
              <div className="border-b border-light-outline-variant pb-4">
                <h2 className="font-headline text-2xl font-semibold text-light-primary">
                  Business Information
                </h2>
                <p className="mt-0.5 text-sm text-light-on-surface-variant">
                  Sales &amp; Services — Batteries, UPS, Generators &amp; Solar
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded bg-light-surface-container-low text-light-secondary">
                    <Store className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-light-on-surface-variant">
                      Business Name
                    </p>
                    <p className="font-headline text-base font-semibold text-light-primary">
                      {BUSINESS_INFO.name}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded bg-light-surface-container-low text-light-secondary">
                    <User className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-light-on-surface-variant">
                      Contact Person
                    </p>
                    <p className="font-headline text-base font-semibold text-light-primary">
                      {BUSINESS_INFO.contactPerson}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded bg-light-surface-container-low text-light-secondary">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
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

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded bg-light-surface-container-low text-light-secondary">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-light-on-surface-variant">Address</p>
                    <p className="text-sm text-light-on-surface">{BUSINESS_INFO.addressFull}</p>
                  </div>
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
                  href={BUSINESS_INFO.defaultWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded bg-light-secondary px-4 py-2.5 text-sm font-semibold text-light-on-secondary whitespace-nowrap transition-opacity duration-150 hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </article>

            {/* Location Card */}
            <article className="flex flex-col gap-4 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-headline text-xl font-semibold text-light-primary">
                  Visit Our Location
                </h2>
                <Map className="h-5 w-5 text-light-secondary" aria-hidden="true" />
              </div>

              <div className="flex flex-col items-center gap-2 rounded-md border border-light-outline-variant/80 bg-light-surface-container-low p-6 text-center">
                <MapPin className="h-8 w-8 text-light-primary" aria-hidden="true" />
                <p className="font-headline text-base font-semibold text-light-primary">
                  {BUSINESS_INFO.addressShort}
                </p>
                <p className="text-sm text-light-on-surface-variant">Telangana, India</p>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 rounded border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2 text-sm font-semibold text-light-primary whitespace-nowrap transition-colors duration-150 hover:bg-light-surface-container"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>

          {/* Right Column: Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="flex flex-col gap-6 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-xs md:p-8">
              <div className="flex flex-col gap-1 border-b border-light-outline-variant pb-4">
                <h2 className="font-headline text-2xl font-semibold text-light-primary">
                  Send an Enquiry
                </h2>
                <p className="text-sm text-light-on-surface-variant md:text-base">
                  Select a quick topic or fill out your requirement to generate a pre-filled
                  WhatsApp message.
                </p>
              </div>

              <EnquiryForm
                showQuickTopics
                preselectedInterest={preselectedInterest}
                preselectedBrand={preselectedBrand}
                submitLabel="Prepare WhatsApp Enquiry"
                rows={4}
                helperNote="No automated spam — connects directly to our desk."
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
