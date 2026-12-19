import { useConsultation } from '../context/ConsultationContext';
import { ResponsiveImage } from './ResponsiveImage';
import { Reveal } from './Reveal';
import { WhatsAppButton } from './WhatsAppButton';

interface ClosingConsultationBannerProps {
  eyebrow?: string;
  headline: string;
  description: string;
  kitchenType?: string;
  whatsappMessage?: string;
}

export function ClosingConsultationBanner({
  eyebrow,
  headline,
  description,
  kitchenType,
  whatsappMessage,
}: ClosingConsultationBannerProps) {
  const { openModal } = useConsultation();

  return (
    <section id="contact" className="relative py-section-sm md:py-section-lg bg-charcoal overflow-hidden">
      <ResponsiveImage
        src="/images/closing-cta-kitchen.png"
        alt="Warm luxury modular kitchen at dusk"
        width={1376}
        height={768}
        sizes="100vw"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-charcoal/70" aria-hidden="true" />
      <div className="relative z-10 max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-xl lg:gap-gutter-2xl">
        <Reveal className="max-w-2xl min-w-0 flex flex-col gap-gutter-md">
          {eyebrow && (
            <span className="font-label text-label-md md:text-label-lg text-warm-ivory uppercase">
              {eyebrow}
            </span>
          )}
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-off-white text-balance">
            {headline}
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-warm-ivory text-pretty">
            {description}
          </p>
        </Reveal>
        <Reveal delayMs={120} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md shrink-0">
          <button
            type="button"
            onClick={() => openModal({ kitchenType })}
            className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg sm:px-gutter-xl py-gutter-md bg-deep-olive text-on-deep-olive border border-deep-olive rounded-xs uppercase hover:bg-charcoal hover:border-off-white transition-colors duration-state-change"
          >
            <span className="font-label text-label-lg">Book Your Free Consultation</span>
          </button>
          <WhatsAppButton message={whatsappMessage} />
        </Reveal>
      </div>
    </section>
  );
}
