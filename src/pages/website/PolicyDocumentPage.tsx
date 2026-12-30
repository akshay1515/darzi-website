import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, FileText, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import type { LegalComplianceInfo, LegalDocument } from '../../types/cms';
import { Reveal } from '../../components/EditorialMotion';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

interface PolicyDocumentPageProps {
  document: LegalDocument;
  compliance?: LegalComplianceInfo;
  eyebrow: string;
  titleHighlightWord?: string;
}

export const PolicyDocumentPage: React.FC<PolicyDocumentPageProps> = ({
  document,
  compliance,
  eyebrow,
  titleHighlightWord,
}) => {
  const renderTitle = () => {
    if (!titleHighlightWord || !document.title.includes(titleHighlightWord)) {
      return document.title;
    }
    const [before, ...rest] = document.title.split(titleHighlightWord);
    return (
      <>
        {before}
        <span className="italic font-medium text-oxblood">{titleHighlightWord}</span>
        {rest.join(titleHighlightWord)}
      </>
    );
  };

  const highlightCards = [
    {
      label: 'Refund Window',
      value: compliance?.refundWindow ?? '',
      icon: Clock,
    },
    {
      label: 'Processing Time',
      value: compliance?.refundTimeline ?? '',
      icon: ShieldCheck,
    },
    {
      label: 'Payment Method',
      value: compliance?.paymentGatewayNote ?? '',
      icon: FileText,
    },
  ].filter((c) => Boolean(c.value));

  return (
    <div className="bg-ivory text-ink">
      {/* HERO */}
      <section className="mx-auto max-w-[1440px] px-5 pb-12 pt-10 md:px-8 md:pb-16 md:pt-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="border-b border-hairline pb-5 lg:col-span-3 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-oxblood">
              {eyebrow}
            </div>
            <div className="mt-5 space-y-2 border border-hairline bg-paper p-4 font-mono text-[11px]">
              <div className="flex justify-between gap-2">
                <span className="text-ink-muted">Updated</span>
                <span className="text-ink">{document.lastUpdated}</span>
              </div>
              {compliance?.legalBusinessName && (
                <div className="flex justify-between gap-2 border-t border-hairline pt-2">
                  <span className="text-ink-muted">Entity</span>
                  <span className="text-right font-semibold text-ink">
                    {compliance.legalBusinessName}
                  </span>
                </div>
              )}
              {compliance?.jurisdictionCity && (
                <div className="flex justify-between gap-2 border-t border-hairline pt-2">
                  <span className="text-ink-muted">Jurisdiction</span>
                  <span className="text-right font-semibold text-oxblood">
                    {compliance.jurisdictionCity}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-9">
            <h1 className="font-display text-[44px] font-semibold leading-[0.98] text-ink md:text-[62px]">
              {renderTitle()}
            </h1>
            <p className="max-w-2xl text-[15.5px] leading-[1.7] text-ink-muted">
              {document.summary}
            </p>
          </div>
        </div>

        {highlightCards.length > 0 && (
          <div className="mt-10 grid grid-cols-1 border border-hairline bg-paper md:grid-cols-3">
            {highlightCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.label}
                  className={`space-y-2 p-6 ${
                    idx < highlightCards.length - 1 ? 'border-b border-hairline md:border-b-0 md:border-r' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-oxblood">
                      {card.label}
                    </span>
                    <Icon size={16} className="text-oxblood" />
                  </div>
                  <p className="text-[14px] font-medium leading-relaxed text-ink">{card.value}</p>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <div className="tape-ruler" role="separator" aria-hidden="true" />

      {/* STICKY INDEX + SECTIONS */}
      <section className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="sticky top-[96px] border border-hairline bg-paper p-6">
              <div className="mb-4 border-b border-hairline pb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-oxblood">
                Quick Index
              </div>
              <nav className="space-y-2.5" aria-label="Policy sections">
                {document.sections.map((sec, idx) => (
                  <a
                    key={`${sec.sectionNumber}-${idx}`}
                    href={`#policy-section-${idx + 1}`}
                    className="flex items-start gap-3 text-[13px] leading-snug text-ink-muted transition-colors hover:text-oxblood"
                  >
                    <span className="w-6 shrink-0 font-mono text-[11px] font-semibold text-oxblood">
                      {ROMAN[idx] ?? idx + 1}
                    </span>
                    <span>{sec.heading}</span>
                  </a>
                ))}
              </nav>

              <div className="mt-6 space-y-2 border-t border-hairline pt-4 font-mono text-[10.5px] uppercase tracking-[0.14em]">
                <div className="text-ink-muted">Related Policies</div>
                <Link to="/terms" className="block text-ink hover:text-oxblood">
                  Terms &amp; Conditions →
                </Link>
                <Link to="/privacy" className="block text-ink hover:text-oxblood">
                  Privacy Policy →
                </Link>
              </div>
            </div>
          </aside>

          <div className="space-y-6 lg:col-span-9">
            {document.sections.map((sec, idx) => (
              <Reveal key={`${sec.sectionNumber}-${idx}`} delay={idx * 40}>
                <article
                  id={`policy-section-${idx + 1}`}
                  className="space-y-4 border border-hairline bg-paper p-7 md:p-9"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-oxblood font-mono text-[13px] font-semibold text-white">
                      {ROMAN[idx] ?? idx + 1}
                    </span>
                    <h2 className="font-body text-[21px] font-semibold text-ink md:text-[23px]">
                      {sec.heading}
                    </h2>
                  </div>
                  <p className="text-[14.5px] leading-[1.78] text-ink-muted">{sec.content}</p>
                </article>
              </Reveal>
            ))}

            {/* Support & Grievance Contact Card */}
            {compliance && (
              <Reveal delay={120}>
                <div className="space-y-5 border border-oxblood bg-ivory p-7 md:p-9">
                  <div className="border-b border-hairline pb-4">
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-oxblood">
                      Support &amp; Business Contact
                    </div>
                    <h3 className="mt-1 font-display text-[30px] font-semibold text-ink">
                      {compliance.legalBusinessName}
                    </h3>
                    {compliance.entityType && (
                      <p className="mt-1 font-mono text-[11px] text-ink-muted">
                        {compliance.entityType}
                        {compliance.gstin ? ` · GSTIN: ${compliance.gstin}` : ''}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 text-[13.5px] md:grid-cols-2">
                    <div className="flex items-start gap-3">
                      <Mail size={16} className="mt-0.5 shrink-0 text-oxblood" />
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                          Support Email
                        </div>
                        <a
                          href={`mailto:${compliance.supportEmail}`}
                          className="font-medium text-ink hover:text-oxblood"
                        >
                          {compliance.supportEmail}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone size={16} className="mt-0.5 shrink-0 text-oxblood" />
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                          Support Phone
                        </div>
                        <a
                          href={`tel:${compliance.supportPhone.replace(/\s+/g, '')}`}
                          className="font-medium text-ink hover:text-oxblood"
                        >
                          {compliance.supportPhone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 md:col-span-2">
                      <MapPin size={16} className="mt-0.5 shrink-0 text-oxblood" />
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                          Registered Address
                        </div>
                        <p className="text-ink">{compliance.registeredAddress}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
