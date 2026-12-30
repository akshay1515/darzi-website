import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2, X } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import {
  formatRequestReference,
  validateDemoInquiry,
  type DemoInquiryDraft,
} from '../utils/editorial';
import { BrandEmblem } from './BrandMark';
import type { NavigationContent, PageLabelsContent } from '../types/cms';

interface DemoModalProps {
  open: boolean;
  onClose: () => void;
  preselectedTier?: string;
  labels: PageLabelsContent['demoModal'];
  sizeOptions: string[];
  navigation: NavigationContent;
}

export const DemoModal: React.FC<DemoModalProps> = ({
  open,
  onClose,
  preselectedTier,
  labels,
  sizeOptions,
  navigation,
}) => {
  const { submitInquiry, showToast } = useCms();

  const buildInitialDraft = (): DemoInquiryDraft => ({
    name: '',
    atelierName: '',
    email: '',
    phone: '',
    atelierSize: sizeOptions[1] ?? sizeOptions[0] ?? '',
    garments: '',
    message: '',
  });

  const [draft, setDraft] = useState<DemoInquiryDraft>(buildInitialDraft);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setErrors({});
    setSubmitError(null);
    setConfirmedRef(null);
    if (preselectedTier) {
      setDraft((prev) => ({
        ...prev,
        atelierSize: prev.atelierSize || sizeOptions[1] || sizeOptions[0] || '',
        message: `${preselectedTier}`,
      }));
    }
  }, [open, preselectedTier, sizeOptions]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const validation = validateDemoInquiry(draft);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setIsSubmitting(true);
    try {
      const created = await submitInquiry({
        name: draft.name.trim(),
        atelierName: draft.atelierName.trim(),
        email: draft.email.trim(),
        phone: draft.phone.trim(),
        atelierSize: draft.atelierSize.trim(),
        garments: draft.garments.trim(),
        message: draft.message.trim(),
      });
      const refCode = formatRequestReference(created.id);
      setConfirmedRef(refCode);
      setErrors({});
      showToast(`${labels.successEyebrowPrefix} · ${refCode}`, 'success');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to send your request.';
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setDraft(buildInitialDraft());
    setErrors({});
    setSubmitError(null);
    setConfirmedRef(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={resetAndClose}
    >
      <div
        data-lenis-prevent
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto border border-hairline bg-ivory p-7 shadow-2xl md:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label={labels.cancelLabel}
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-ink-muted transition-colors hover:border-oxblood hover:text-oxblood"
        >
          <X size={16} />
        </button>

        {confirmedRef ? (
          <div className="space-y-5 py-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-oxblood text-white">
              <CheckCircle2 size={22} />
            </div>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-oxblood">
              {labels.successEyebrowPrefix} · {confirmedRef}
            </div>
            <h3
              id="demo-modal-title"
              className="font-display text-[36px] font-semibold leading-tight text-ink"
            >
              <span className="italic text-oxblood">{labels.successTitleHighlight}</span>{' '}
              {labels.successTitleSuffix}
            </h3>
            <p className="mx-auto max-w-md text-[14px] leading-relaxed text-ink-muted">
              <span className="font-medium text-ink">{draft.name}</span> —{' '}
              <span className="font-medium text-ink">{draft.atelierName}</span>
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={resetAndClose}
                className="inline-flex items-center gap-2 rounded-full bg-oxblood px-7 py-3 font-mono text-[11px] font-semibold uppercase tracking-widest text-white transition-colors hover:bg-oxblood-deep"
              >
                {labels.successButtonLabel}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={(e) => void handleSubmit(e)} noValidate className="space-y-5">
            <div className="flex items-center gap-3">
              <BrandEmblem size="sm" src={navigation.logoUrl} alt={navigation.logoAlt} />
              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-oxblood">
                  {labels.eyebrow}
                </div>
                <h3
                  id="demo-modal-title"
                  className="font-display text-[30px] font-semibold leading-none text-ink"
                >
                  {labels.titlePrefix}{' '}
                  <span className="italic text-oxblood">{labels.titleHighlight}</span>
                </h3>
              </div>
            </div>

            <p className="text-[13.5px] leading-relaxed text-ink-muted">{labels.subtitle}</p>

            {submitError && (
              <div className="border border-oxblood bg-oxblood/5 px-4 py-2.5 text-[13px] text-oxblood">
                {submitError}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="demo-name"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-ink-muted"
                >
                  {labels.nameLabel}
                </label>
                <input
                  id="demo-name"
                  type="text"
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  placeholder={labels.namePlaceholder}
                  className="w-full border border-hairline bg-paper px-3.5 py-2.5 text-[14px] text-ink placeholder:text-ink-muted/60 focus:border-oxblood focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1 text-[12px] text-oxblood">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="demo-atelier"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-ink-muted"
                >
                  {labels.shopLabel}
                </label>
                <input
                  id="demo-atelier"
                  type="text"
                  value={draft.atelierName}
                  onChange={(e) => setDraft({ ...draft, atelierName: e.target.value })}
                  placeholder={labels.shopPlaceholder}
                  className="w-full border border-hairline bg-paper px-3.5 py-2.5 text-[14px] text-ink placeholder:text-ink-muted/60 focus:border-oxblood focus:outline-none"
                />
                {errors.atelierName && (
                  <p className="mt-1 text-[12px] text-oxblood">{errors.atelierName}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="demo-email"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-ink-muted"
                >
                  {labels.emailLabel}
                </label>
                <input
                  id="demo-email"
                  type="email"
                  value={draft.email}
                  onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                  placeholder={labels.emailPlaceholder}
                  className="w-full border border-hairline bg-paper px-3.5 py-2.5 text-[14px] text-ink placeholder:text-ink-muted/60 focus:border-oxblood focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 text-[12px] text-oxblood">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="demo-phone"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-ink-muted"
                >
                  {labels.phoneLabel}
                </label>
                <input
                  id="demo-phone"
                  type="tel"
                  value={draft.phone}
                  onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                  placeholder={labels.phonePlaceholder}
                  className="w-full border border-hairline bg-paper px-3.5 py-2.5 text-[14px] text-ink placeholder:text-ink-muted/60 focus:border-oxblood focus:outline-none"
                />
                {errors.phone && (
                  <p className="mt-1 text-[12px] text-oxblood">{errors.phone}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="demo-size"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-ink-muted"
                >
                  {labels.sizeLabel}
                </label>
                <select
                  id="demo-size"
                  value={draft.atelierSize}
                  onChange={(e) => setDraft({ ...draft, atelierSize: e.target.value })}
                  className="w-full border border-hairline bg-paper px-3.5 py-2.5 text-[14px] text-ink focus:border-oxblood focus:outline-none"
                >
                  {sizeOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="demo-garments"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-ink-muted"
                >
                  {labels.garmentsLabel}
                </label>
                <input
                  id="demo-garments"
                  type="text"
                  value={draft.garments}
                  onChange={(e) => setDraft({ ...draft, garments: e.target.value })}
                  placeholder={labels.garmentsPlaceholder}
                  className="w-full border border-hairline bg-paper px-3.5 py-2.5 text-[14px] text-ink placeholder:text-ink-muted/60 focus:border-oxblood focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="demo-notes"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-ink-muted"
              >
                {labels.notesLabel}
              </label>
              <textarea
                id="demo-notes"
                rows={2}
                value={draft.message}
                onChange={(e) => setDraft({ ...draft, message: e.target.value })}
                placeholder={labels.notesPlaceholder}
                className="w-full resize-none border border-hairline bg-paper px-3.5 py-2.5 text-[14px] text-ink placeholder:text-ink-muted/60 focus:border-oxblood focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={resetAndClose}
                className="border border-hairline px-5 py-2.5 font-mono text-[11px] uppercase tracking-widest text-ink-muted transition-colors hover:border-ink hover:text-ink"
              >
                {labels.cancelLabel}
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 rounded-full bg-oxblood px-6 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-white transition-colors hover:bg-oxblood-deep disabled:opacity-60"
              >
                {isSubmitting ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <>
                    <span>{labels.submitLabel}</span>
                    <ArrowRight size={14} />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
