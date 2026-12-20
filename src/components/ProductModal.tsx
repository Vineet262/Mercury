import { useEffect } from 'react';
import { Check, MessageCircle, Phone, X } from 'lucide-react';
import { BUSINESS_INFO, ProductItem, buildWhatsAppUrl } from '../data/mercuryData';
import { SmartImage } from './SmartImage';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const whatsappHref = buildWhatsAppUrl(
    `Hello Mercury Enterprises, I would like details and pricing for: ${product.title}`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-scrim/60 p-4 backdrop-blur-[2px]"
    >
      <div className="flex w-full max-w-lg flex-col overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-lowest shadow-xl">
        <div className="relative h-52 w-full bg-light-surface-container-low">
          <SmartImage
            src={product.image}
            alt={product.imageAlt}
            fallbackLabel={product.shortTitle}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest/95 text-light-on-surface shadow-xs transition-colors duration-150 hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-4 p-6">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-light-on-surface-variant">
              <span className="text-light-secondary">{product.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{product.priceLabel}</span>
            </div>
            <h3
              id="product-modal-title"
              className="font-headline text-2xl font-semibold text-light-primary"
            >
              {product.title}
            </h3>
          </div>

          <p className="text-sm leading-relaxed text-light-on-surface-variant">
            {product.modalDescription} Contact {BUSINESS_INFO.name} for current availability, sizing
            guidance, and pricing.
          </p>

          <ul className="flex flex-col gap-2 border-t border-light-outline-variant/60 pt-4">
            {product.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-light-on-surface">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-light-secondary" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3 border-t border-light-outline-variant pt-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded bg-light-secondary px-4 py-2.5 text-sm font-semibold text-light-on-secondary whitespace-nowrap transition-opacity duration-150 hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded bg-light-primary px-4 py-2.5 text-sm font-semibold text-light-on-primary whitespace-nowrap transition-colors duration-150 hover:bg-light-primary-container"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call for Price</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
