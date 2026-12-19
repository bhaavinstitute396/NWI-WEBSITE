import { useEffect, useId, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import {
  submitEnquiry,
  validateEnquiry,
  type EnquiryFieldErrors,
  type EnquiryPayload,
  type EnquirySubmitResult,
} from '../services/enquiryService';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface ConsultationFormProps {
  defaultKitchenType?: string;
  defaultRequirements?: string;
  sourcePage: string;
  submitLabel?: string;
  compact?: boolean;
  focusTriggerId?: string;
  onSuccess?: () => void;
}

export const PRODUCT_SERVICE_OPTIONS = [
  'Modular Kitchen — Island',
  'Modular Kitchen — L-Shaped',
  'Modular Kitchen — U-Shaped',
  'Modular Kitchen — Parallel',
  'Modular Kitchen — Straight',
  'Wardrobes',
  'Designer Flush Doors',
  'Wooden / Flush / Panel / Wire Mesh Doors',
  'Door Frames',
  'Wire Mesh Shutters',
  'Vanity Units',
  'Office Furniture',
  'Complete Home Woodwork / Custom Enquiry',
];

const LEGACY_KITCHEN_MAP: Record<string, string> = {
  'Island Kitchen': 'Modular Kitchen — Island',
  'L-Shaped Kitchen': 'Modular Kitchen — L-Shaped',
  'U-Shaped Kitchen': 'Modular Kitchen — U-Shaped',
  'Parallel Kitchen': 'Modular Kitchen — Parallel',
  'Straight Kitchen': 'Modular Kitchen — Straight',
  'Custom / Not Sure Yet': 'Complete Home Woodwork / Custom Enquiry',
};

function resolveOption(value: string): string {
  return LEGACY_KITCHEN_MAP[value] || value;
}

export function ConsultationForm({
  defaultKitchenType = 'Modular Kitchen — Island',
  defaultRequirements = '',
  sourcePage,
  submitLabel = 'Submit Enquiry',
  compact = false,
  focusTriggerId,
  onSuccess,
}: ConsultationFormProps) {
  const formId = useId();
  const initialOption = resolveOption(defaultKitchenType);
  const [formData, setFormData] = useState<EnquiryPayload>({
    fullName: '',
    phone: '',
    email: '',
    city: '',
    kitchenType: PRODUCT_SERVICE_OPTIONS.includes(initialOption)
      ? initialOption
      : PRODUCT_SERVICE_OPTIONS[0],
    requirements: defaultRequirements,
    consentAccepted: false,
    websiteUrl: '',
    sourcePage,
  });
  const [errors, setErrors] = useState<EnquiryFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<EnquirySubmitResult | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const resolved = resolveOption(defaultKitchenType);
    setFormData((prev) => ({
      ...prev,
      kitchenType: PRODUCT_SERVICE_OPTIONS.includes(resolved) ? resolved : prev.kitchenType,
      requirements: defaultRequirements || prev.requirements,
      sourcePage,
    }));
  }, [defaultKitchenType, defaultRequirements, sourcePage]);

  const updateField = <K extends keyof EnquiryPayload>(field: K, value: EnquiryPayload[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitResult) {
      setSubmitResult(null);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateEnquiry(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitResult(null);
      return;
    }

    setSubmitting(true);
    setErrors({});
    const result = await submitEnquiry(formData);
    setSubmitting(false);
    setSubmitResult(result);

    if (result.status === 'success') {
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        city: '',
        kitchenType: resolveOption(defaultKitchenType),
        requirements: '',
        consentAccepted: false,
        websiteUrl: '',
        sourcePage,
      });
      onSuccess?.();
    }
  };

  const buildStructuredSummary = () =>
    [
      `${siteConfig.brandName} Enquiry (${sourcePage})`,
      `Full Name: ${formData.fullName}`,
      `Phone: ${formData.phone}`,
      `Email: ${formData.email}`,
      `City: ${formData.city}`,
      `Product / Service: ${formData.kitchenType}`,
      `Requirements: ${formData.requirements}`,
    ].join('\n');

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildStructuredSummary());
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const whatsappDirectUrl = buildWhatsAppUrl(buildStructuredSummary());

  const inputBase =
    'w-full px-gutter-md py-gutter-sm bg-off-white border rounded-xs font-body text-body-md text-charcoal focus:outline-none focus:ring-0 focus:border-deep-olive transition-colors duration-state-change';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`flex flex-col ${compact ? 'gap-gutter-sm' : 'gap-gutter-md'}`}
    >
      {/* Anti-spam honeypot field hidden from human visitors & screen readers */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Leave this empty</label>
        <input
          id={`${formId}-website`}
          type="text"
          name="websiteUrl"
          tabIndex={-1}
          autoComplete="off"
          value={formData.websiteUrl || ''}
          onChange={(e) => updateField('websiteUrl', e.target.value)}
        />
      </div>

      <label className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-md text-charcoal uppercase">Full Name *</span>
        <input
          id={focusTriggerId || `${formId}-name`}
          type="text"
          name="fullName"
          required
          autoComplete="name"
          value={formData.fullName}
          onChange={(e) => updateField('fullName', e.target.value)}
          placeholder="Your full name"
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? `${formId}-name-err` : undefined}
          className={`${inputBase} ${errors.fullName ? 'border-red-700' : 'border-outline-subtle'}`}
        />
        {errors.fullName && (
          <span id={`${formId}-name-err`} role="alert" className="font-body text-body-sm text-red-700">
            {errors.fullName}
          </span>
        )}
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-charcoal uppercase">Phone Number *</span>
          <input
            type="tel"
            name="phone"
            required
            autoComplete="tel"
            value={formData.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder="+91 00000 00000"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${formId}-phone-err` : undefined}
            className={`${inputBase} ${errors.phone ? 'border-red-700' : 'border-outline-subtle'}`}
          />
          {errors.phone && (
            <span id={`${formId}-phone-err`} role="alert" className="font-body text-body-sm text-red-700">
              {errors.phone}
            </span>
          )}
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-charcoal uppercase">Email Address *</span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            value={formData.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${formId}-email-err` : undefined}
            className={`${inputBase} ${errors.email ? 'border-red-700' : 'border-outline-subtle'}`}
          />
          {errors.email && (
            <span id={`${formId}-email-err`} role="alert" className="font-body text-body-sm text-red-700">
              {errors.email}
            </span>
          )}
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-charcoal uppercase">City / Location *</span>
          <input
            type="text"
            name="city"
            required
            autoComplete="address-level2"
            value={formData.city}
            onChange={(e) => updateField('city', e.target.value)}
            placeholder="New Delhi / NCR"
            aria-invalid={Boolean(errors.city)}
            aria-describedby={errors.city ? `${formId}-city-err` : undefined}
            className={`${inputBase} ${errors.city ? 'border-red-700' : 'border-outline-subtle'}`}
          />
          {errors.city && (
            <span id={`${formId}-city-err`} role="alert" className="font-body text-body-sm text-red-700">
              {errors.city}
            </span>
          )}
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-charcoal uppercase">Product / Service *</span>
          <select
            name="kitchenType"
            value={formData.kitchenType}
            onChange={(e) => updateField('kitchenType', e.target.value)}
            aria-invalid={Boolean(errors.kitchenType)}
            className={`${inputBase} ${errors.kitchenType ? 'border-red-700' : 'border-outline-subtle'}`}
          >
            {PRODUCT_SERVICE_OPTIONS.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-md text-charcoal uppercase">Project Requirements *</span>
        <textarea
          name="requirements"
          required
          rows={compact ? 2 : 3}
          value={formData.requirements}
          onChange={(e) => updateField('requirements', e.target.value)}
          placeholder="Dimensions, finish preferences, timeline, or floor plan notes"
          aria-invalid={Boolean(errors.requirements)}
          aria-describedby={errors.requirements ? `${formId}-req-err` : undefined}
          className={`${inputBase} resize-y ${errors.requirements ? 'border-red-700' : 'border-outline-subtle'}`}
        />
        {errors.requirements && (
          <span id={`${formId}-req-err`} role="alert" className="font-body text-body-sm text-red-700">
            {errors.requirements}
          </span>
        )}
      </label>

      <div className="flex flex-col gap-gutter-xs">
        <label className="flex items-start gap-gutter-sm cursor-pointer">
          <input
            type="checkbox"
            name="consentAccepted"
            checked={formData.consentAccepted}
            onChange={(e) => updateField('consentAccepted', e.target.checked)}
            aria-invalid={Boolean(errors.consentAccepted)}
            aria-describedby={errors.consentAccepted ? `${formId}-consent-err` : undefined}
            className="mt-1 h-4 w-4 rounded-xs border-outline-subtle text-deep-olive focus:ring-deep-olive shrink-0"
          />
          <span className="font-body text-body-sm text-ink-muted text-pretty">
            I consent to {siteConfig.companyName} ({siteConfig.brandName}) contacting me regarding this enquiry in accordance with the{' '}
            <Link to="/privacy" className="text-charcoal underline hover:text-muted-bronze-text">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.consentAccepted && (
          <span id={`${formId}-consent-err`} role="alert" className="font-body text-body-sm text-red-700">
            {errors.consentAccepted}
          </span>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-gutter-xs w-full min-h-[44px] py-gutter-md bg-deep-olive text-on-deep-olive font-label text-label-lg uppercase rounded-xs hover:bg-charcoal disabled:opacity-60 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-muted-bronze"
      >
        {submitting ? 'Submitting Enquiry…' : submitLabel}
      </button>

      {submitResult?.status === 'success' && (
        <div
          role="status"
          className="border border-deep-olive bg-olive-container p-gutter-md font-body text-body-sm text-on-olive-container"
        >
          {submitResult.message}
        </div>
      )}

      {submitResult?.status === 'error' && (
        <div
          role="alert"
          className="border border-red-700 bg-red-50 p-gutter-md font-body text-body-sm text-red-900"
        >
          {submitResult.message}
        </div>
      )}

      {submitResult?.status === 'unconfigured' && (
        <div
          role="status"
          className="border border-muted-bronze bg-ivory-container p-gutter-md flex flex-col gap-gutter-sm"
        >
          <p className="font-label text-label-md text-muted-bronze-text uppercase">
            Local Validation Passed — Backend Pending Setup
          </p>
          <p className="font-body text-body-sm text-charcoal">{submitResult.message}</p>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <button
              type="button"
              onClick={handleCopySummary}
              className="px-gutter-md py-gutter-xs border border-charcoal text-charcoal font-label text-label-md uppercase rounded-xs hover:bg-charcoal hover:text-off-white transition-colors duration-state-change"
            >
              {copied ? 'Enquiry Copied' : 'Copy Validated Enquiry'}
            </button>
            {whatsappDirectUrl && (
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-gutter-md py-gutter-xs bg-deep-olive text-on-deep-olive font-label text-label-md uppercase rounded-xs hover:bg-charcoal transition-colors duration-state-change"
              >
                Send via WhatsApp
              </a>
            )}
          </div>
        </div>
      )}
    </form>
  );
}
