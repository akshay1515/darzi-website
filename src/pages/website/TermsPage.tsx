import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useLoadedContent } from '../../context/CmsContext';
import { EditorialIcon } from '../../components/EditorialIcons';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

export const TermsPage: React.FC = () => {
  const content = useLoadedContent();
  const terms = content.legal.terms;
  const compliance = content.legal.compliance;
  const labels = content.pageLabels.terms;

  return (
    <div className="bg-ivory text-ink">
      {/* HERO */}
      <section className="mx-auto max-w-[1440px] px-5 pb-12 pt-10 md:px-8 md:pb-16 md:pt-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="border-b border-hairline pb-5 lg:col-span-3 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-oxblood">
              {labels.eyebrow}
            </div>
            <div className="mt-5 space-y-2 border border-hairline bg-paper p-4 font-mono text-[11px]">
              {labels.metaRows.map((row, idx) => (
                <div
                  key={row.label}
                  className={`flex justify-between ${
                    idx === labels.metaRows.length - 1 ? 'border-t border-hairline pt-2' : ''
                  }`}
                >
                  <span className="text-ink-muted">{row.label}</span>
                  <span
                    className={
                      idx === labels.metaRows.length - 1
                        ? 'font-semibold text-oxblood'
                        : 'text-ink'
                    }
                  >
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-9">
            <h1 className="font-display text-[48px] font-semibold leading-[0.98] text-ink md:text-[66px]">
              {labels.titlePrefix}{' '}
              <span className="italic font-medium text-oxblood">{labels.titleHighlight}</span>{' '}
              {labels.titleSuffix}
            </h1>
            <p className="max-w-2xl text-[15.5px] leading-[1.7] text-ink-muted">{terms.summary}</p>
          </div>
        </div>
      </section>

      <div className="tape-ruler" role="separator" aria-hidden="true" />

      {/* STICKY INDEX + ARTICLES */}
      <section className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="sticky top-[96px] border border-hairline bg-paper p-6">
              <div className="mb-4 border-b border-hairline pb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-oxblood">
                {labels.indexTitle}
              </div>
              <nav className="space-y-2.5" aria-label={labels.indexTitle}>
                {labels.articleLabels.map((label, idx) => (
                  <a
                    key={label}
                    href={`#article-${idx + 1}`}
                    className="flex items-center gap-3 text-[13.5px] text-ink-muted transition-colors hover:text-oxblood"
                  >
                    <span className="w-6 font-mono text-[11px] font-semibold text-oxblood">
                      {ROMAN[idx] ?? idx + 1}
                    </span>
                    <span>{label}</span>
                  </a>
                ))}
              </nav>

              <div className="mt-6 space-y-2 border-t border-hairline pt-4 font-mono text-[10.5px] uppercase tracking-[0.14em]">
                <div className="text-ink-muted">Related Policies</div>
                <Link to="/privacy" className="block text-ink hover:text-oxblood">
                  Privacy Policy →
                </Link>
                <Link to="/refund-policy" className="block text-ink hover:text-oxblood">
                  Refund &amp; Cancellation →
                </Link>
              </div>
            </div>
          </aside>

          <div className="space-y-7 lg:col-span-9">
            {/* Article I */}
            {terms.sections[0] && (
              <article
                id="article-1"
                className="space-y-5 border border-hairline bg-paper p-7 md:p-9"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-oxblood font-mono text-[13px] font-semibold text-white">
                    I
                  </span>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-widest text-oxblood">
                      {labels.pointLabels[0] ?? ''}
                    </div>
                    <h2 className="font-body text-[22px] font-semibold text-ink md:text-[24px]">
                      {terms.sections[0].heading}
                    </h2>
                  </div>
                </div>
                <p className="text-[14.5px] leading-[1.75] text-ink-muted">
                  {terms.sections[0].content}
                </p>
              </article>
            )}

            {/* Article II */}
            {terms.sections[1] && (
              <article
                id="article-2"
                className="space-y-6 border border-hairline bg-paper p-7 md:p-9"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-oxblood font-mono text-[13px] font-semibold text-white">
                    II
                  </span>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-widest text-oxblood">
                      {labels.pointLabels[1] ?? ''}
                    </div>
                    <h2 className="font-body text-[22px] font-semibold text-ink md:text-[24px]">
                      {terms.sections[1].heading}
                    </h2>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-ink-muted">
                  {terms.sections[1].content}
                </p>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {labels.autonomousCards.map((card) => (
                    <div key={card.title} className="space-y-2 border border-hairline bg-ivory p-5">
                      <EditorialIcon name={card.icon} size={20} className="text-oxblood" />
                      <h3 className="text-[14.5px] font-semibold text-ink">{card.title}</h3>
                      <p className="text-[13px] text-ink-muted">{card.body}</p>
                    </div>
                  ))}
                </div>
              </article>
            )}

            {/* Editorial Insert */}
            <div className="grid grid-cols-1 overflow-hidden border border-hairline bg-ivory md:grid-cols-12">
              <div className="min-h-[220px] md:col-span-5">
                <img
                  src={labels.insertImage}
                  alt={labels.insertImageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center space-y-3 p-7 md:col-span-7">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-oxblood">
                  <ShieldCheck size={16} />
                  <span>{labels.insertEyebrow}</span>
                </div>
                <h3 className="font-body text-[22px] font-medium text-ink">{labels.insertTitle}</h3>
                <p className="text-[14px] leading-relaxed text-ink-muted">{labels.insertBody}</p>
              </div>
            </div>

            {/* Article III */}
            {terms.sections[2] && (
              <article
                id="article-3"
                className="space-y-6 border border-hairline bg-paper p-7 md:p-9"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-oxblood font-mono text-[13px] font-semibold text-white">
                    III
                  </span>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-widest text-oxblood">
                      {labels.pointLabels[2] ?? ''}
                    </div>
                    <h2 className="font-body text-[22px] font-semibold text-ink md:text-[24px]">
                      {terms.sections[2].heading}
                    </h2>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-ink-muted">
                  {terms.sections[2].content}
                </p>

                <div className="space-y-3 border border-hairline bg-ivory p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-oxblood">
                      {labels.khataTitle}
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted">
                      {labels.khataBadge}
                    </span>
                  </div>
                  <div className="space-y-2.5 text-[13px]">
                    {labels.khataRows.map((row) => (
                      <div
                        key={row.label}
                        className={`flex items-center justify-between gap-4 ${
                          row.tone === 'total'
                            ? 'border-t border-hairline pt-2.5 font-semibold'
                            : 'text-ink-muted'
                        }`}
                      >
                        <span>{row.label}</span>
                        <span
                          className={`font-mono tabular-nums ${
                            row.tone === 'default' ? 'text-ink' : 'text-oxblood'
                          }`}
                        >
                          {row.amount}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            )}

            {/* Article IV */}
            {terms.sections[3] && (
              <article
                id="article-4"
                className="space-y-6 border border-hairline bg-paper p-7 md:p-9"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-oxblood font-mono text-[13px] font-semibold text-white">
                    IV
                  </span>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-widest text-oxblood">
                      {labels.pointLabels[3] ?? ''}
                    </div>
                    <h2 className="font-body text-[22px] font-semibold text-ink md:text-[24px]">
                      {terms.sections[3].heading}
                    </h2>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-ink-muted">
                  {terms.sections[3].content}
                </p>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {labels.hardwareCards.map((card) => (
                    <div key={card.title} className="flex gap-3.5 border border-hairline bg-ivory p-5">
                      <EditorialIcon
                        name={card.icon}
                        size={20}
                        className="mt-0.5 shrink-0 text-oxblood"
                      />
                      <div className="space-y-1">
                        <h3 className="text-[14.5px] font-semibold text-ink">{card.title}</h3>
                        <p className="text-[13px] text-ink-muted">{card.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            )}

            {/* Article V */}
            {terms.sections[4] && (
              <article
                id="article-5"
                className="space-y-6 border border-hairline bg-paper p-7 md:p-9"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-oxblood font-mono text-[13px] font-semibold text-white">
                    V
                  </span>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-widest text-oxblood">
                      {labels.pointLabels[4] ?? ''}
                    </div>
                    <h2 className="font-body text-[22px] font-semibold text-ink md:text-[24px]">
                      {terms.sections[4].heading}
                    </h2>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-ink-muted">
                  {terms.sections[4].content}
                </p>
                <div className="space-y-1.5 border-l-2 border-oxblood bg-ivory p-5">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-oxblood">
                    {labels.pledgeLabel}
                  </div>
                  <p className="font-display text-[20px] italic text-ink">{labels.pledgeText}</p>
                </div>
              </article>
            )}

            {/* Any extra sections beyond 5 (Business Entity, Billing, Governing Law, Grievance) */}
            {terms.sections.slice(5).map((sec, extraIdx) => (
              <article
                key={`${sec.sectionNumber}-${extraIdx}`}
                id={`article-${extraIdx + 6}`}
                className="space-y-5 border border-hairline bg-paper p-7 md:p-9"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-oxblood font-mono text-[13px] font-semibold text-white">
                    {ROMAN[extraIdx + 5] ?? extraIdx + 6}
                  </span>
                  <div>
                    {labels.pointLabels[extraIdx + 5] && (
                      <div className="font-mono text-[11px] uppercase tracking-widest text-oxblood">
                        {labels.pointLabels[extraIdx + 5]}
                      </div>
                    )}
                    <h2 className="font-body text-[22px] font-semibold text-ink md:text-[24px]">
                      {sec.heading}
                    </h2>
                  </div>
                </div>
                <p className="text-[14.5px] leading-[1.75] text-ink-muted">{sec.content}</p>
              </article>
            ))}

            {/* Structured Legal Entity, Governing Law & Grievance Contact Card */}
            {compliance && (
              <div className="space-y-6 border border-hairline bg-paper p-7 md:p-9">
                <div className="flex flex-col justify-between gap-3 border-b border-hairline pb-4 sm:flex-row sm:items-end">
                  <div>
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-oxblood">
                      Legal Entity &amp; Grievance Redressal
                    </div>
                    <h3 className="mt-1 font-display text-[32px] font-semibold leading-tight text-ink">
                      {compliance.legalBusinessName}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-ink-muted">
                      {compliance.entityType}
                      {compliance.gstin ? ` · GSTIN: ${compliance.gstin}` : ''}
                    </p>
                  </div>
                  <div className="border border-hairline bg-ivory px-3.5 py-2 font-mono text-[10.5px] text-ink">
                    <span className="text-ink-muted">Law: </span>
                    <span className="font-semibold text-oxblood">{compliance.governingLaw}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 text-[13.5px] md:grid-cols-2">
                  <div className="space-y-3 border border-hairline bg-ivory p-5">
                    <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-oxblood">
                      Registered Office &amp; Support
                    </div>
                    <div className="flex items-start gap-2.5 text-ink">
                      <MapPin size={15} className="mt-0.5 shrink-0 text-oxblood" />
                      <span>{compliance.registeredAddress}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Mail size={15} className="shrink-0 text-oxblood" />
                      <a
                        href={`mailto:${compliance.supportEmail}`}
                        className="text-ink hover:text-oxblood"
                      >
                        {compliance.supportEmail}
                      </a>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone size={15} className="shrink-0 text-oxblood" />
                      <a
                        href={`tel:${compliance.supportPhone.replace(/\s+/g, '')}`}
                        className="text-ink hover:text-oxblood"
                      >
                        {compliance.supportPhone}
                      </a>
                    </div>
                  </div>

                  <div className="space-y-3 border border-hairline bg-ivory p-5">
                    <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-oxblood">
                      Grievance Officer
                    </div>
                    <div className="font-semibold text-ink">{compliance.grievanceOfficer}</div>
                    <div className="flex items-center gap-2.5">
                      <Mail size={15} className="shrink-0 text-oxblood" />
                      <a
                        href={`mailto:${compliance.grievanceEmail}`}
                        className="text-ink hover:text-oxblood"
                      >
                        {compliance.grievanceEmail}
                      </a>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone size={15} className="shrink-0 text-oxblood" />
                      <a
                        href={`tel:${compliance.grievancePhone.replace(/\s+/g, '')}`}
                        className="text-ink hover:text-oxblood"
                      >
                        {compliance.grievancePhone}
                      </a>
                    </div>
                    <div className="border-t border-hairline pt-2 font-mono text-[11px] text-ink-muted">
                      {compliance.grievanceResponseTime}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 border-t border-hairline pt-4 font-mono text-[11px] sm:grid-cols-3">
                  <div>
                    <div className="uppercase tracking-wider text-ink-muted">Jurisdiction</div>
                    <div className="mt-1 font-semibold text-ink">{compliance.jurisdictionCity}</div>
                  </div>
                  <div>
                    <div className="uppercase tracking-wider text-ink-muted">Billing Currency</div>
                    <div className="mt-1 font-semibold text-ink">{compliance.currency}</div>
                  </div>
                  <div>
                    <div className="uppercase tracking-wider text-ink-muted">Payment Gateway</div>
                    <div className="mt-1 text-ink">{compliance.paymentGatewayNote}</div>
                  </div>
                </div>
              </div>
            )}

            {/* Sign-off Card */}
            <div className="space-y-6 border border-oxblood bg-ivory p-7 md:p-9">
              <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
                <div>
                  <div className="mb-1 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-oxblood">
                    <Award size={16} />
                    <span>{labels.signoffEyebrow}</span>
                  </div>
                  <h3 className="font-body text-[23px] font-semibold text-ink">
                    {labels.signoffTitle}
                  </h3>
                  <p className="mt-1 text-[13px] text-ink-muted">{labels.signoffSubtitle}</p>
                </div>

                <div className="flex shrink-0 items-center gap-3 border border-hairline bg-paper px-4 py-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-oxblood text-white">
                    <ShieldCheck size={19} />
                  </span>
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-oxblood">
                      {labels.badgeTop}
                    </div>
                    <div className="font-mono text-[12px] font-semibold tabular-nums text-ink">
                      {labels.badgeBottom}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-hairline pt-5 md:grid-cols-2">
                <div className="space-y-2">
                  <div className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                    {labels.leftLabel}
                  </div>
                  <div className="font-display text-[28px] font-semibold italic text-oxblood">
                    {labels.leftTitle}
                  </div>
                  <div className="flex justify-between border-t border-hairline pt-2 text-[12px] text-ink-muted">
                    <span>{labels.leftSubLeft}</span>
                    <span className="font-mono">{labels.leftSubRight}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                    {labels.rightLabel}
                  </div>
                  <div className="font-display text-[28px] font-semibold italic text-ink">
                    {labels.rightTitle}
                  </div>
                  <div className="flex justify-between border-t border-hairline pt-2 text-[12px] text-ink-muted">
                    <span>{labels.rightSubLeft}</span>
                    <span className="font-mono">{labels.rightSubRight}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
