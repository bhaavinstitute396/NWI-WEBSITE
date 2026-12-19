import { siteConfig } from '../data/siteConfig';
import { getCapturedUtmParams, trackEvent } from '../utils/analytics';

export interface EnquiryPayload {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  kitchenType: string;
  requirements: string;
  consentAccepted: boolean;
  websiteUrl?: string;
  sourcePage?: string;
}

export type EnquiryFieldErrors = Partial<Record<keyof EnquiryPayload, string>>;

export interface EnquirySubmitResult {
  status: 'success' | 'unconfigured' | 'error';
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEnquiry(payload: EnquiryPayload): EnquiryFieldErrors {
  const errors: EnquiryFieldErrors = {};

  if (!payload.fullName.trim() || payload.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const phoneDigits = payload.phone.replace(/[^\d]/g, '');
  if (!payload.phone.trim() || phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid phone or WhatsApp number (7 to 15 digits).';
  }

  if (!payload.email.trim() || !EMAIL_PATTERN.test(payload.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!payload.city.trim() || payload.city.trim().length < 2) {
    errors.city = 'Please enter your city or project location.';
  }

  if (!payload.kitchenType.trim()) {
    errors.kitchenType = 'Please select a product or service category.';
  }

  if (!payload.requirements.trim() || payload.requirements.trim().length < 10) {
    errors.requirements = 'Please share brief project requirements (at least 10 characters).';
  }

  if (!payload.consentAccepted) {
    errors.consentAccepted =
      'Please confirm your consent so NWI HOMES™ (Neelkanth Wood Industries) can respond to your enquiry.';
  }

  return errors;
}

/**
 * Integration-ready enquiry submission service for NWI HOMES™.
 * Configure VITE_ENQUIRY_ENDPOINT (or siteConfig.enquiryEndpoint) prior to production deployment.
 */
export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquirySubmitResult> {
  // Honeypot anti-spam trap: silently drop automated submissions filling the hidden field
  if (payload.websiteUrl && payload.websiteUrl.trim().length > 0) {
    return {
      status: 'error',
      message: 'Unable to process your request automatically. Please contact us directly by phone or WhatsApp.',
    };
  }

  const utm = getCapturedUtmParams();
  trackEvent('enquiry_validated', {
    product_category: payload.kitchenType,
    source_page: payload.sourcePage || 'Website',
  });

  if (!siteConfig.enquiryEndpoint) {
    return {
      status: 'unconfigured',
      message:
        'Your enquiry passed validation, and is running in local pre-launch mode because VITE_ENQUIRY_ENDPOINT is not yet connected to a live form server. You can copy the structured enquiry below or send it directly via WhatsApp.',
    };
  }

  try {
    const response = await fetch(siteConfig.enquiryEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        brand: siteConfig.brandName,
        company: siteConfig.companyName,
        fullName: payload.fullName.trim(),
        phone: payload.phone.trim(),
        email: payload.email.trim(),
        city: payload.city.trim(),
        productService: payload.kitchenType,
        requirements: payload.requirements.trim(),
        consentAccepted: payload.consentAccepted,
        sourcePage: payload.sourcePage,
        ...utm,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      return {
        status: 'error',
        message: `Submission failed with server status ${response.status}. Please try again or reach out by phone at ${siteConfig.phones[0].display}.`,
      };
    }

    trackEvent('generate_lead', {
      product_category: payload.kitchenType,
      source_page: payload.sourcePage || 'Website',
    });

    return {
      status: 'success',
      message: `Thank you. Your consultation enquiry has been received by ${siteConfig.brandName} (${siteConfig.companyName}).`,
    };
  } catch {
    return {
      status: 'error',
      message: `Network error while submitting your enquiry. Please check your connection or call ${siteConfig.phones[0].display}.`,
    };
  }
}
