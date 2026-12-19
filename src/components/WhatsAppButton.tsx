import { useConsultation } from '../context/ConsultationContext';
import { siteConfig } from '../data/siteConfig';
import { trackEvent } from '../utils/analytics';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { IconChat } from './Icons';

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  variant?: 'card' | 'link' | 'full';
  className?: string;
}

export function WhatsAppButton({
  message,
  label = 'Chat on WhatsApp',
  variant = 'card',
  className = '',
}: WhatsAppButtonProps) {
  const { openModal } = useConsultation();
  const resolvedMessage =
    message ||
    `Hello ${siteConfig.brandName} (${siteConfig.companyName}), I would like to enquire about modular kitchens, wardrobes, doors, or custom woodwork.`;
  const url = buildWhatsAppUrl(resolvedMessage);

  const handleTrack = () => {
    trackEvent('whatsapp_click', { label });
  };

  const handleUnconfiguredClick = () => {
    openModal({
      requirements: resolvedMessage,
      whatsappNotice:
        'WhatsApp number is not yet configured in environment settings. Set VITE_WHATSAPP_NUMBER before launch, or submit your enquiry below.',
    });
  };

  if (url) {
    if (variant === 'link') {
      return (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleTrack}
          className={
            className ||
            'font-label text-label-md text-warm-taupe uppercase hover:text-off-white transition-colors duration-state-change'
          }
        >
          {label}
        </a>
      );
    }

    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleTrack}
        className={
          className ||
          `inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-xl py-gutter-md bg-off-white text-charcoal border border-off-white rounded-xs uppercase hover:bg-warm-ivory transition-colors duration-state-change ${
            variant === 'full' ? 'w-full' : ''
          }`
        }
      >
        <IconChat className="w-4 h-4 text-deep-olive shrink-0" />
        <span className="font-label text-label-lg">{label}</span>
      </a>
    );
  }

  if (variant === 'link') {
    return (
      <button
        type="button"
        onClick={handleUnconfiguredClick}
        className={
          className ||
          'font-label text-label-md text-warm-taupe uppercase hover:text-off-white transition-colors duration-state-change text-left'
        }
      >
        {label}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleUnconfiguredClick}
      className={
        className ||
        `inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-xl py-gutter-md bg-off-white text-charcoal border border-off-white rounded-xs uppercase hover:bg-warm-ivory transition-colors duration-state-change ${
          variant === 'full' ? 'w-full' : ''
        }`
      }
    >
      <IconChat className="w-4 h-4 text-deep-olive shrink-0" />
      <span className="font-label text-label-lg">{label}</span>
    </button>
  );
}
