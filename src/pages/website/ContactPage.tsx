import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  X,
} from 'lucide-react';
import { useCms, useLoadedContent } from '../../context/CmsContext';
import {
  formatRequestReference,
  validateDemoInquiry,
  type DemoInquiryDraft,
} from '../../utils/editorial';

export const ContactPage: React.FC = () => {
  const content = useLoadedContent();
  const { submitInquiry, showToast } = useCms();
  const contact = content.contact;
  const labels = content.pageLabels.contact;

  const buildEmptyForm = (): DemoInquiryDraft => ({
    inquiryType: 'enquiry',
    name: '',
    atelierName: '',
    email: '',
    phone: '',
    atelierSize: labels.sizeOptions[1] ?? labels.sizeOptions[0] ?? '',
    garments: '',
    message: '',
  });

  const [form, setForm] = useState<DemoInquiryDraft>(buildEmptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successRef, setSuccessRef] = useState<{
    code: string;
    name: string;
    atelier: string;
    inquiryType: 'enquiry' | 'complaint';
  } | null>(null);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const result = validateDemoInquiry(form);
    if (!result.valid) {
      setErrors(result.errors);
      showToast('Please fill in the highlighted boxes.', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const submissionType = form.inquiryType === 'complaint' ? 'complaint' : 'enquiry';
      const created = await submitInquiry({
        inquiryType: submissionType,
        name: form.name.trim(),
        atelierName: form.atelierName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        atelierSize: form.atelierSize.trim(),
        garments: form.garments.trim(),
        message: form.message.trim(),
      });

      const code = formatRequestReference(created.id);
      setSuccessRef({
        code,
        name: form.name.trim(),
        atelier: form.atelierName.trim(),
        inquiryType: submissionType,
      });
      setForm(buildEmptyForm());
      setErrors({});
      showToast(
        `${submissionType === 'complaint' ? 'Complaint received' : labels.successEyebrowPrefix} · ${code}`,
        'success'
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to send your request.';
      setSubmitError(msg);
      showToast(msg, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-ivory text-ink">
      {/* HERO */}
      <section className="mx-auto max-w-[1440px] px-5 pb-12 pt-10 md:px-8 md:pb-16 md:pt-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="border-b border-hairline pb-4 lg:col-span-3 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-oxblood">
              {contact.badge}
            </div>
            <div className="mt-4 font-mono text-[11px] text-ink-muted">{labels.responseNote}</div>
          </div>

          <div className="space-y-4 lg:col-span-9">
            <h1 className="font-display text-[48px] font-semibold leading-[0.98] text-ink md:text-[66px]">
              {labels.titlePrefix}{' '}
              <span className="italic font-medium text-oxblood">{labels.titleHighlight}</span>{' '}
              {labels.titleSuffix}
            </h1>
            <p className="max-w-2xl text-[15.5px] leading-[1.7] text-ink-muted">
              {contact.subtitle}
            </p>
          </div>
        </div>
      </section>

      <div className="tape-ruler" role="separator" aria-hidden="true" />

      {/* CONCIERGE + BOOK DEMO FORM */}
      <section className="border-b border-hairline bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Direct Help Column */}
            <div className="space-y-5 lg:col-span-5">
              <div className="border border-hairline bg-ivory p-7">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-oxblood">
                  {labels.directEyebrow}
                </div>
                <h2 className="mt-2 font-display text-[32px] font-semibold text-ink">
                  {labels.directTitle}
                </h2>

                <div className="mt-6 divide-y divide-hairline border-t border-hairline">
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-start gap-4 py-4 transition-colors hover:text-oxblood"
                  >
                    <Mail size={18} className="mt-0.5 shrink-0 text-oxblood" />
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                        {labels.emailLabel}
                      </div>
                      <div className="mt-0.5 text-[14px] font-semibold text-ink">
                        {contact.email}
                      </div>
                    </div>
                  </a>

                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                    className="flex items-start gap-4 py-4 transition-colors hover:text-oxblood"
                  >
                    <Phone size={18} className="mt-0.5 shrink-0 text-oxblood" />
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                        {labels.phoneLabel}
                      </div>
                      <div className="mt-0.5 font-mono text-[14px] font-semibold tabular-nums text-ink">
                        {contact.phone}
                      </div>
                    </div>
                  </a>

                  <a
                    href={`https://wa.me/${contact.whatsapp.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-start gap-4 py-4 transition-colors hover:text-oxblood"
                  >
                    <MessageSquare size={18} className="mt-0.5 shrink-0 text-emerald-700" />
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                        {labels.whatsappLabel}
                      </div>
                      <div className="mt-0.5 font-mono text-[14px] font-semibold tabular-nums text-ink">
                        {contact.whatsapp}
                      </div>
                    </div>
                  </a>
                </div>
              </div>

              <div className="border border-hairline bg-ink-warm p-7 text-ivory">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-brass">
                    {labels.officeEyebrow}
                  </span>
                  <MapPin size={16} className="text-brass" />
                </div>
                <h3 className="mt-4 font-display text-[28px] font-semibold">
                  {labels.officeTitle}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ivory/75">
                  {contact.address}
                </p>
                <div className="mt-5 grid grid-cols-2 gap-4 border-t border-white/15 pt-4 font-mono text-[11px]">
                  <div>
                    <div className="text-ivory/50">{labels.helpOnLabel}</div>
                    <div className="mt-0.5 text-brass">{labels.helpOnValue}</div>
                  </div>
                  <div>
                    <div className="text-ivory/50">{labels.hoursLabel}</div>
                    <div className="mt-0.5 text-ivory/90">{contact.hours}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Demo Form */}
            <div className="border border-hairline bg-ivory p-7 md:p-10 lg:col-span-7">
              <div className="mb-6 border-b border-hairline pb-4">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-oxblood">
                  {labels.formEyebrow}
                </div>
                <h2 className="mt-1 font-display text-[34px] font-semibold text-ink">
                  {labels.formTitlePrefix}{' '}
                  <span className="italic text-oxblood">{labels.formTitleHighlight}</span>
                </h2>
              </div>

              {submitError && (
                <div className="mb-5 border border-oxblood bg-oxblood/5 px-4 py-3 text-[13px] text-oxblood">
                  {submitError}
                </div>
              )}

              <form onSubmit={(e) => void handleSubmit(e)} noValidate className="space-y-5">
                <div>
                  <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                    Request Type
                  </span>
                  <div
                    role="radiogroup"
                    aria-label="Request type"
                    className="grid grid-cols-2 border border-hairline bg-paper p-1"
                  >
                    {(
                      [
                        { value: 'enquiry', label: 'Enquiry / Demo' },
                        { value: 'complaint', label: 'Complaint / Issue' },
                      ] as const
                    ).map((opt) => {
                      const active = (form.inquiryType ?? 'enquiry') === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setForm({ ...form, inquiryType: opt.value })}
                          className={`px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                            active
                              ? 'bg-oxblood text-white'
                              : 'text-ink-muted hover:text-oxblood'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-ink-muted"
                    >
                      {labels.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder={labels.namePlaceholder}
                      className="w-full border border-hairline bg-paper px-4 py-3 text-[14px] text-ink placeholder:text-ink-muted/60 focus:border-oxblood focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 text-[12px] text-oxblood">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-atelier"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-ink-muted"
                    >
                      {labels.shopLabel}
                    </label>
                    <input
                      id="contact-atelier"
                      type="text"
                      value={form.atelierName}
                      onChange={(e) => setForm({ ...form, atelierName: e.target.value })}
                      placeholder={labels.shopPlaceholder}
                      className="w-full border border-hairline bg-paper px-4 py-3 text-[14px] text-ink placeholder:text-ink-muted/60 focus:border-oxblood focus:outline-none"
                    />
                    {errors.atelierName && (
                      <p className="mt-1 text-[12px] text-oxblood">{errors.atelierName}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-ink-muted"
                    >
                      {labels.emailLabelInput}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder={labels.emailPlaceholder}
                      className="w-full border border-hairline bg-paper px-4 py-3 text-[14px] text-ink placeholder:text-ink-muted/60 focus:border-oxblood focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-[12px] text-oxblood">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-ink-muted"
                    >
                      {labels.phoneLabelInput}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder={labels.phonePlaceholder}
                      className="w-full border border-hairline bg-paper px-4 py-3 text-[14px] text-ink placeholder:text-ink-muted/60 focus:border-oxblood focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-[12px] text-oxblood">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-size"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-ink-muted"
                    >
                      {labels.sizeLabel}
                    </label>
                    <select
                      id="contact-size"
                      value={form.atelierSize}
                      onChange={(e) => setForm({ ...form, atelierSize: e.target.value })}
                      className="w-full border border-hairline bg-paper px-4 py-3 text-[14px] text-ink focus:border-oxblood focus:outline-none"
                    >
                      {labels.sizeOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-garments"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-ink-muted"
                    >
                      {labels.garmentsLabel}
                    </label>
                    <input
                      id="contact-garments"
                      type="text"
                      value={form.garments}
                      onChange={(e) => setForm({ ...form, garments: e.target.value })}
                      placeholder={labels.garmentsPlaceholder}
                      className="w-full border border-hairline bg-paper px-4 py-3 text-[14px] text-ink placeholder:text-ink-muted/60 focus:border-oxblood focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-ink-muted"
                  >
                    {labels.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={labels.messagePlaceholder}
                    className="w-full resize-y border border-hairline bg-paper px-4 py-3 text-[14px] text-ink placeholder:text-ink-muted/60 focus:border-oxblood focus:outline-none"
                  />
                </div>

                <div className="flex flex-col items-start justify-between gap-4 border-t border-hairline pt-5 sm:flex-row sm:items-center">
                  <span className="font-mono text-[11px] text-ink-muted">{labels.helperNote}</span>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 rounded-full bg-oxblood px-8 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-oxblood-deep disabled:opacity-60"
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
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-ivory">
        <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
          <div className="mb-10 flex items-end justify-between border-b border-hairline pb-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-oxblood">
                {labels.faqEyebrow}
              </div>
              <h2 className="mt-2 font-display text-[36px] font-semibold leading-none text-ink md:text-[46px]">
                {labels.faqTitlePrefix}{' '}
                <span className="italic text-oxblood">{labels.faqTitleHighlight}</span>
              </h2>
            </div>
            <span className="font-mono text-[22px] tabular-nums text-oxblood md:text-[28px]">
              {labels.faqNumber}
            </span>
          </div>

          <div className="border border-hairline bg-paper">
            {contact.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className={idx < contact.faqs.length - 1 ? 'border-b border-hairline' : ''}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-ivory/70 md:px-8"
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-oxblood">
                        {faq.category}
                      </span>
                      <span className="font-display text-[24px] font-medium leading-snug text-ink">
                        {faq.question}
                      </span>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-hairline bg-ivory text-oxblood">
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="max-w-3xl px-6 pb-6 text-[14.5px] leading-[1.7] text-ink-muted md:px-8">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Confirmation Modal */}
      {successRef && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setSuccessRef(null)}
        >
          <div
            className="relative w-full max-w-md border border-hairline bg-ivory p-8 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSuccessRef(null)}
              aria-label="Close confirmation"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-hairline text-ink-muted hover:border-oxblood hover:text-oxblood"
            >
              <X size={15} />
            </button>
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-oxblood text-white">
              <CheckCircle2 size={22} />
            </div>
            <div className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-oxblood">
              {successRef.inquiryType === 'complaint'
                ? 'Complaint Registered'
                : labels.successEyebrowPrefix}{' '}
              · {successRef.code}
            </div>
            <h3 className="mt-2 font-display text-[34px] font-semibold leading-tight text-ink">
              {labels.successTitlePrefix}{' '}
              <span className="italic text-oxblood">{successRef.name}</span>
            </h3>
            <p className="mt-3 text-[14px] leading-relaxed text-ink-muted">
              {successRef.inquiryType === 'complaint' ? (
                <>
                  We have logged your complaint for{' '}
                  <span className="font-semibold text-ink">{successRef.atelier}</span> and alerted
                  our support team to get back to you promptly.
                </>
              ) : (
                <>
                  {labels.successBodyPrefix}{' '}
                  <span className="font-semibold text-ink">{successRef.atelier}</span>{' '}
                  {labels.successBodySuffix}
                </>
              )}
            </p>
            <button
              type="button"
              onClick={() => setSuccessRef(null)}
              className="mt-6 rounded-full bg-oxblood px-7 py-3 font-mono text-[11px] font-semibold uppercase tracking-widest text-white hover:bg-oxblood-deep"
            >
              {labels.successButtonLabel}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
