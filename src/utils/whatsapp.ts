import { siteConfig } from '../data/siteConfig';

export function getNormalizedWhatsAppNumber(): string {
  return siteConfig.whatsappNumber.replace(/[^\d]/g, '');
}

export function isWhatsAppConfigured(): boolean {
  const digits = getNormalizedWhatsAppNumber();
  return digits.length >= 8 && digits.length <= 15;
}

export function buildWhatsAppUrl(customMessage?: string): string | null {
  if (!isWhatsAppConfigured()) {
    return null;
  }
  const digits = getNormalizedWhatsAppNumber();
  const message =
    customMessage ||
    `Hello ${siteConfig.brandName} (${siteConfig.companyName}), I would like to schedule a consultation.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
