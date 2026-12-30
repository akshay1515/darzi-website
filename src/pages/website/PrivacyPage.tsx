import React from 'react';
import { useLoadedContent } from '../../context/CmsContext';
import { EditorialIcon } from '../../components/EditorialIcons';

export const PrivacyPage: React.FC = () => {
  const content = useLoadedContent();
  const privacy = content.legal.privacy;
  const labels = content.pageLabels.privacy;

  return (
    <div className="bg-ivory text-ink">
      {/* HERO */}
      <section className="mx-auto max-w-[1440px] px-5 pb-12 pt-10 md:px-8 md:pb-16 md:pt-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="border-b border-hairline pb-5 lg:col-span-3 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-oxblood">
              {labels.eyebrow}
            </div>
            <div className="mt-5 border border-hairline bg-paper p-4 font-mono text-[11px]">
              <div className="text-ink-muted">{labels.storageBoxLabel}</div>
              <div className="mt-1 font-semibold text-oxblood">{labels.storageBoxValue}</div>
              <div className="mt-2 border-t border-hairline pt-2 text-ink-muted">
                {labels.updatedPrefix} · {privacy.lastUpdated}
              </div>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-9">
            <h1 className="font-display text-[48px] font-semibold leading-[0.98] text-ink md:text-[66px]">
              {labels.titlePrefix}{' '}
              <span className="italic font-medium text-oxblood">{labels.titleHighlight}</span>{' '}
              {labels.titleSuffix}
            </h1>
            <p className="max-w-2xl text-[15.5px] leading-[1.7] text-ink-muted">
              {privacy.summary}
            </p>
          </div>
        </div>
      </section>

      <div className="tape-ruler" role="separator" aria-hidden="true" />

      {/* GOLDEN RULE */}
      <section className="border-b border-hairline bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="overflow-hidden border border-hairline bg-ivory lg:col-span-5">
              <img
                src={labels.goldenImage}
                alt={labels.goldenImageAlt}
                loading="lazy"
                decoding="async"
                className="h-full min-h-[280px] w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
              <div className="space-y-4">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-oxblood">
                  {labels.goldenEyebrow}
                </div>
                <h2 className="font-display text-[38px] font-semibold leading-tight text-ink">
                  {labels.goldenTitlePrefix}{' '}
                  <span className="italic text-oxblood">{labels.goldenTitleHighlight}</span>
                </h2>
                <p className="text-[14.5px] leading-[1.75] text-ink-muted">{labels.goldenBody}</p>
              </div>

              <div className="border-l-2 border-oxblood bg-ivory p-6">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oxblood">
                  {labels.quoteLabel}
                </div>
                <p className="mt-2 font-display text-[21px] italic text-ink">
                  {labels.quoteText}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="border-b border-hairline bg-ivory">
        <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
          <div className="mb-10 flex items-end justify-between border-b border-hairline pb-4">
            <h2 className="font-display text-[36px] font-semibold leading-none text-ink md:text-[46px]">
              {labels.pillarsTitlePrefix}{' '}
              <span className="italic text-oxblood">{labels.pillarsTitleHighlight}</span>
            </h2>
            <span className="font-mono text-[22px] tabular-nums text-oxblood md:text-[28px]">
              {labels.pillarsNumber}
            </span>
          </div>

          <div className="relative grid grid-cols-1 border border-hairline bg-paper md:grid-cols-2">
            <span
              className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ivory bg-oxblood md:block"
              aria-hidden="true"
            />
            {labels.pillars.map((item, idx) => (
              <div
                key={item.num}
                className={`space-y-4 p-8 md:p-10 ${
                  idx % 2 === 0 ? 'md:border-r md:border-hairline' : ''
                } ${idx < 2 ? 'border-b border-hairline' : ''} ${
                  idx === 2 ? 'border-b border-hairline md:border-b-0' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold text-oxblood">
                    {item.num}
                  </span>
                  <EditorialIcon name={item.icon} size={20} className="text-oxblood" />
                </div>
                <h3 className="font-display text-[30px] font-semibold text-ink">{item.title}</h3>
                <p className="text-[14px] leading-relaxed text-ink-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPECIMEN TABLE + LEGAL SECTIONS */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
          <div className="mb-10 flex items-end justify-between border-b border-hairline pb-4">
            <h2 className="font-display text-[36px] font-semibold leading-none text-ink md:text-[46px]">
              {labels.tableTitlePrefix}{' '}
              <span className="italic text-oxblood">{labels.tableTitleHighlight}</span>
            </h2>
            <span className="font-mono text-[22px] tabular-nums text-oxblood md:text-[28px]">
              {labels.tableNumber}
            </span>
          </div>

          <div className="overflow-x-auto border border-hairline bg-ivory">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-hairline bg-paper font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  <th className="px-6 py-4">{labels.tableCol1}</th>
                  <th className="px-6 py-4">{labels.tableCol2}</th>
                  <th className="px-6 py-4">{labels.tableCol3}</th>
                  <th className="px-6 py-4">{labels.tableCol4}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline text-[14px]">
                {labels.specimenRows.map((r) => (
                  <tr key={r.field}>
                    <td className="px-6 py-4 font-semibold text-ink">{r.field}</td>
                    <td className="px-6 py-4 font-mono text-[12px] text-ink-muted">{r.storage}</td>
                    <td className="px-6 py-4 font-mono text-[12px] font-semibold text-oxblood">
                      {r.protection}
                    </td>
                    <td className="px-6 py-4 font-mono text-[12px] text-emerald-700">{r.shared}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {privacy.sections.map((sec) => (
              <div key={sec.sectionNumber} className="border border-hairline bg-ivory p-6">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-oxblood">
                  {labels.sectionPrefix} 0{sec.sectionNumber}
                </div>
                <h3 className="mt-2 font-display text-[24px] font-semibold text-ink">
                  {sec.heading}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink-muted">{sec.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
