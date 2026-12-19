import { useEffect, useRef } from 'react';
import { useConsultation } from '../context/ConsultationContext';
import { ConsultationForm } from './ConsultationForm';
import { IconClose } from './Icons';

export function ConsultationModal() {
  const { isOpen, defaultKitchenType, defaultRequirements, whatsappNotice, closeModal } = useConsultation();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const prevFocused = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      prevFocused?.focus?.();
    };
  }, [isOpen, closeModal]);

  if (!isOpen) return null;

  return (
    <div
      id="consult-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consult-modal-title"
      className="fixed inset-0 z-50 bg-charcoal/70 flex items-center justify-center p-gutter-md sm:p-gutter-lg overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div
        ref={dialogRef}
        className="af-modal-enter bg-warm-ivory border border-outline-subtle max-w-xl w-full p-gutter-lg sm:p-gutter-xl relative my-auto"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={closeModal}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-10 h-10 inline-flex items-center justify-center text-charcoal hover:text-muted-bronze-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-muted-bronze"
        >
          <IconClose className="w-5 h-5" />
        </button>

        <span className="font-label text-label-md text-muted-bronze-text uppercase">
          Private Appointment
        </span>
        <h3
          id="consult-modal-title"
          className="font-headline text-headline-md text-charcoal mt-gutter-xs mb-gutter-md pr-8"
        >
          Book Your Free Consultation
        </h3>

        {whatsappNotice && (
          <div
            role="status"
            className="mb-gutter-md border border-muted-bronze bg-ivory-container p-gutter-md font-body text-body-sm text-charcoal"
          >
            {whatsappNotice}
          </div>
        )}

        <ConsultationForm
          defaultKitchenType={defaultKitchenType}
          defaultRequirements={defaultRequirements}
          sourcePage="Consultation Modal"
          submitLabel="Submit Enquiry"
          compact
        />
      </div>
    </div>
  );
}
