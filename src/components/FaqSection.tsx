import { useState } from 'react';
import { IconChevronDown } from './Icons';
import { Reveal } from './Reveal';
import type { FaqItem } from '../data/products';

interface FaqSectionProps {
  eyebrow?: string;
  headline: string;
  items: FaqItem[];
  bgClass?: string;
}

export function FaqSection({
  eyebrow = 'Frequently Asked Questions',
  headline,
  items,
  bgClass = 'bg-warm-ivory',
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className={`${bgClass} py-section-sm md:py-section-lg border-t border-outline-subtle`}>
      <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-start">
        <Reveal className="lg:col-span-4 min-w-0 flex flex-col gap-gutter-xs md:gap-gutter-sm">
          <span className="font-label text-label-md md:text-label-lg text-muted-bronze-text uppercase">
            {eyebrow}
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal text-balance">
            {headline}
          </h2>
        </Reveal>

        <div className="lg:col-span-8 min-w-0 flex flex-col border-t border-outline-subtle">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="border-b border-outline-subtle">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full py-gutter-lg flex items-center justify-between gap-gutter-md text-left group focus-visible:outline focus-visible:outline-2 focus-visible:outline-muted-bronze"
                >
                  <span className="font-title text-title-md md:text-title-lg text-charcoal group-hover:text-muted-bronze-text transition-colors duration-state-change">
                    {item.question}
                  </span>
                  <IconChevronDown
                    className={`w-5 h-5 text-charcoal shrink-0 transition-transform duration-state-change ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pb-gutter-lg pr-gutter-xl">
                    <p className="font-body text-body-md text-ink-muted text-pretty">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
