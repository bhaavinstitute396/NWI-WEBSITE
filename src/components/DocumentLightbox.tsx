import { useEffect, useRef } from 'react';
import type { DocumentPreviewItem } from '../data/credentials';
import { withBase } from '../utils/assetUrl';
import { IconClose } from './Icons';

interface DocumentLightboxProps {
  doc: DocumentPreviewItem | null;
  onClose: () => void;
}

export function DocumentLightbox({ doc, onClose }: DocumentLightboxProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!doc) return;
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && containerRef.current) {
        const focusable = containerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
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

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      prev?.focus?.();
    };
  }, [doc, onClose]);

  if (!doc) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="doc-modal-title"
      className="fixed inset-0 z-50 bg-charcoal/85 flex items-center justify-center p-gutter-sm sm:p-gutter-lg overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={containerRef}
        className="af-modal-enter bg-warm-ivory border border-outline-subtle max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden"
      >
        <div className="px-gutter-md sm:px-gutter-xl py-gutter-md bg-off-white border-b border-outline-subtle flex items-start justify-between gap-gutter-md">
          <div className="min-w-0">
            {doc.subtitle && (
              <span className="font-label text-label-md text-muted-bronze-text uppercase block">
                {doc.subtitle}
              </span>
            )}
            <h3 id="doc-modal-title" className="font-headline text-title-lg sm:text-headline-md text-charcoal">
              {doc.title}
            </h3>
          </div>
          <div className="flex items-center gap-gutter-sm shrink-0">
            <a
              href={withBase(doc.documentSrc)}
              download={doc.downloadName}
              className="px-gutter-md py-gutter-xs bg-deep-olive text-on-deep-olive font-label text-label-md uppercase rounded-xs hover:bg-charcoal transition-colors duration-state-change"
            >
              Download
            </a>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close document viewer"
              className="w-10 h-10 inline-flex items-center justify-center border border-outline-subtle text-charcoal hover:bg-charcoal hover:text-off-white transition-colors duration-state-change"
            >
              <IconClose className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-gutter-md sm:p-gutter-lg overflow-y-auto bg-taupe-container flex flex-col items-center gap-gutter-md">
          <img
            src={withBase(doc.documentSrc)}
            alt={doc.title}
            className="w-full max-w-3xl h-auto bg-off-white border border-outline-subtle shadow-sm"
          />
          <p className="font-body text-body-sm text-charcoal max-w-3xl text-center">
            {doc.description}
          </p>
        </div>
      </div>
    </div>
  );
}
