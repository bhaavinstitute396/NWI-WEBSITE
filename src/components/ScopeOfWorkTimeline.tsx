import { scopeOfWorkSteps } from '../data/credentials';
import { Reveal } from './Reveal';

interface ScopeOfWorkTimelineProps {
  eyebrow?: string;
  headline?: string;
  subcopy?: string;
  bgClass?: string;
}

export function ScopeOfWorkTimeline({
  eyebrow = 'End-to-End Scope of Work',
  headline = 'From Site Inspection to After-Sales Service.',
  subcopy = 'NWI HOMES™ executes a structured 10-stage workflow from initial site measurements and CAD verification through factory fabrication, inspection, delivery, installation, and after-sales support.',
  bgClass = 'bg-off-white',
}: ScopeOfWorkTimelineProps) {
  return (
    <section id="scope-of-work" className={`${bgClass} py-section-sm md:py-section-lg border-b border-outline-subtle`}>
      <div className="max-w-[1360px] mx-auto px-page-margin-mobile xl:px-gutter-xl flex flex-col gap-gutter-xl">
        <Reveal className="max-w-3xl flex flex-col gap-gutter-xs md:gap-gutter-sm">
          <span className="font-label text-label-md md:text-label-lg text-muted-bronze-text uppercase">
            {eyebrow}
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal text-balance">
            {headline}
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-ink-muted text-pretty">
            {subcopy}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md">
          {scopeOfWorkSteps.map((step, idx) => (
            <Reveal key={step.stepNumber} delayMs={(idx % 5) * 60} className="flex min-w-0">
              <div className="w-full bg-warm-ivory border border-outline-subtle p-gutter-lg flex flex-col justify-between gap-gutter-sm hover:border-charcoal transition-colors duration-state-change">
                <div className="flex items-center justify-between border-b border-outline-subtle pb-gutter-xs">
                  <span className="font-mono text-mono-sm text-muted-bronze-text">{step.stepNumber}</span>
                  <span className="font-label text-[10px] text-ink-muted uppercase">Stage {step.stepNumber}</span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-charcoal">{step.title}</h3>
                  <p className="font-body text-body-sm text-ink-muted text-pretty">{step.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
