import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, Phone, Send } from 'lucide-react';
import {
  BUSINESS_INFO,
  ENQUIRY_INTEREST_OPTIONS,
  QUICK_TOPICS,
  buildWhatsAppUrl,
} from '../data/mercuryData';

interface EnquiryFormProps {
  showQuickTopics?: boolean;
  preselectedInterest?: string;
  preselectedBrand?: string;
  submitLabel?: string;
  rows?: number;
  helperNote?: string;
}

export function EnquiryForm({
  showQuickTopics = false,
  preselectedInterest = '',
  preselectedBrand = '',
  submitLabel = 'Prepare Enquiry',
  rows = 3,
  helperNote,
}: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState(preselectedInterest);
  const [message, setMessage] = useState(
    preselectedBrand
      ? `Hello, I am interested in ${preselectedBrand} (${preselectedInterest || 'power solutions'}). Please share availability and pricing.`
      : ''
  );
  const [error, setError] = useState('');
  const [preparedUrl, setPreparedUrl] = useState('');
  const [preparedText, setPreparedText] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedInterest) {
      setInterest(preselectedInterest);
    }
    if (preselectedBrand) {
      setMessage(
        `Hello, I am interested in ${preselectedBrand}${preselectedInterest ? ` (${preselectedInterest})` : ''}. Please share availability and pricing.`
      );
    }
  }, [preselectedInterest, preselectedBrand]);

  const handleTopicSelect = (topicValue: string) => {
    setInterest(topicValue);
    setError('');
    if (!message.trim()) {
      setMessage(
        `Hello, I am interested in ${topicValue}. Please share details and pricing.`
      );
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setPreparedUrl('');
    setCopied(false);

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedInterest = interest.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedPhone || !trimmedInterest || !trimmedMessage) {
      setError(
        'Please fill in your name, phone number, product/service interest, and message.'
      );
      return;
    }

    const digits = trimmedPhone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address or leave it blank.');
      return;
    }

    const waText = [
      'Hello Mercury Enterprises,',
      `Name: ${trimmedName}`,
      `Phone: ${trimmedPhone}`,
      trimmedEmail ? `Email: ${trimmedEmail}` : null,
      `Interested In: ${trimmedInterest}`,
      `Requirement: ${trimmedMessage}`,
    ]
      .filter(Boolean)
      .join('\n');

    setPreparedText(waText);
    setPreparedUrl(buildWhatsAppUrl(waText));
  };

  const handleCopy = async () => {
    if (!preparedText) return;
    try {
      await navigator.clipboard.writeText(preparedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {showQuickTopics && (
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-light-on-surface-variant">
            Quick Select Topic
          </span>
          <div className="flex flex-wrap gap-2">
            {QUICK_TOPICS.map((topic) => {
              const isSelected = interest === topic.value;
              return (
                <button
                  key={topic.label}
                  type="button"
                  onClick={() => handleTopicSelect(topic.value)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary ${
                    isSelected
                      ? 'border-light-secondary bg-light-secondary-container text-light-on-secondary-container'
                      : 'border-light-outline-variant bg-light-surface text-light-primary hover:bg-light-secondary-container/60 hover:text-light-on-secondary-container'
                  }`}
                >
                  {topic.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold text-light-on-surface">Full Name *</span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 text-sm text-light-on-surface placeholder:text-light-on-surface-variant/80 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold text-light-on-surface">Phone Number *</span>
            <input
              type="tel"
              inputMode="numeric"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXXXXXXX"
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 text-sm text-light-on-surface placeholder:text-light-on-surface-variant/80 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold text-light-on-surface">Email Address</span>
            <input
              type="email"
              inputMode="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 text-sm text-light-on-surface placeholder:text-light-on-surface-variant/80 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold text-light-on-surface">
              Product / Service Interested In *
            </span>
            <select
              required
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 text-sm text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            >
              <option value="">Select an option</option>
              {ENQUIRY_INTEREST_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold text-light-on-surface">
            Message / Requirement *
          </span>
          <textarea
            rows={rows}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your home or commercial backup requirement, preferred brand, or service request..."
            className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 text-sm text-light-on-surface placeholder:text-light-on-surface-variant/80 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
          />
        </label>

        {error && (
          <p
            role="alert"
            className="rounded bg-light-error-container px-4 py-2.5 text-sm font-medium text-light-on-error-container"
          >
            {error}
          </p>
        )}

        {preparedUrl && (
          <div
            role="status"
            className="flex flex-col gap-3 rounded bg-light-secondary-container px-4 py-3.5 text-light-on-secondary-container"
          >
            <p className="text-sm font-semibold">
              Your enquiry is ready! Send it directly via WhatsApp or call{' '}
              {BUSINESS_INFO.phoneDisplay} for immediate assistance.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={preparedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded bg-light-secondary px-4 py-2 text-sm font-semibold text-light-on-secondary whitespace-nowrap transition-opacity duration-150 hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send via WhatsApp Now</span>
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 rounded bg-light-primary px-4 py-2 text-sm font-semibold text-light-on-primary whitespace-nowrap transition-colors duration-150 hover:bg-light-primary-container"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded border border-light-on-secondary-container/30 bg-light-surface-container-lowest px-3.5 py-2 text-sm font-semibold text-light-on-secondary-container whitespace-nowrap transition-colors duration-150 hover:bg-light-surface-container-low"
              >
                {copied ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{copied ? 'Copied' : 'Copy Message'}</span>
              </button>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded bg-light-secondary px-6 py-3 text-sm font-semibold text-light-on-secondary whitespace-nowrap transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2"
          >
            <span>{submitLabel}</span>
            <Send className="h-4 w-4" aria-hidden="true" />
          </button>
          {helperNote && (
            <span className="text-xs text-light-on-surface-variant">{helperNote}</span>
          )}
        </div>
      </form>
    </div>
  );
}
