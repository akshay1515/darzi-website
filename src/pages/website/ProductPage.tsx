import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { useLoadedContent } from '../../context/CmsContext';
import { EditorialIcon } from '../../components/EditorialIcons';
import {
  formatTierPrice,
  type BillingCycle,
  type CurrencyCode,
} from '../../utils/editorial';
import type { WebsiteOutletContext } from './WebsiteShellPage';

export const ProductPage: React.FC = () => {
  const content = useLoadedContent();
  const { openDemoModal } = useOutletContext<WebsiteOutletContext>();
  const product = content.product;
  const labels = content.pageLabels.product;

  const [activeModuleId, setActiveModuleId] = useState(product.modules[0]?.id ?? '');
  const [billing, setBilling] = useState<BillingCycle>('monthly');
  const [currency, setCurrency] = useState<CurrencyCode>('INR');

  const activeModule =
    product.modules.find((m) => m.id === activeModuleId) ?? product.modules[0];

  const titleWords = product.title.split(' ');
  const titleHead = titleWords.slice(0, -1).join(' ');
  const titleTail = titleWords.slice(-1)[0] ?? '';

  return (
    <div className="bg-ivory text-ink">
      {/* HERO */}
      <section className="mx-auto max-w-[1440px] px-5 pb-12 pt-10 md:px-8 md:pb-16 md:pt-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="border-b border-hairline pb-4 lg:col-span-3 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-oxblood">
              {product.badge}
            </div>
            <p className="mt-4 hidden text-[13px] leading-relaxed text-ink-muted lg:block">
              {labels.sideNote}
            </p>
          </div>
          <div className="space-y-5 lg:col-span-9">
            <h1 className="font-display text-[48px] font-semibold leading-[0.98] text-ink md:text-[68px]">
              {titleHead} <span className="italic font-medium text-oxblood">{titleTail}</span>
            </h1>
            <p className="max-w-2xl text-[15.5px] leading-[1.7] text-ink-muted">
              {product.overview}
            </p>
          </div>
        </div>
      </section>

      <div className="tape-ruler" role="separator" aria-hidden="true" />

      {/* HIGHLIGHTS */}
      <section className="border-b border-hairline bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
          <div className="mb-10 flex items-end justify-between border-b border-hairline pb-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-oxblood">
                {labels.highlightsEyebrow}
              </div>
              <h2 className="mt-2 font-display text-[36px] font-semibold leading-none text-ink md:text-[46px]">
                {labels.highlightsTitlePrefix}{' '}
                <span className="italic text-oxblood">{labels.highlightsTitleHighlight}</span>
              </h2>
            </div>
            <span className="font-mono text-[22px] tabular-nums text-oxblood md:text-[28px]">
              {labels.highlightsNumber}
            </span>
          </div>

          <div className="relative grid grid-cols-1 border border-hairline bg-ivory md:grid-cols-2">
            <span
              className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-paper bg-oxblood md:block"
              aria-hidden="true"
            />
            {product.architectureHighlights.map((item, idx) => (
              <div
                key={item.title}
                className={`space-y-4 p-8 md:p-10 ${
                  idx % 2 === 0 ? 'md:border-r md:border-hairline' : ''
                } ${idx < 2 ? 'border-b border-hairline' : ''} ${
                  idx === 2 ? 'border-b border-hairline md:border-b-0' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-oxblood">
                    {item.subtitle}
                  </span>
                  <EditorialIcon name={item.icon} size={20} className="text-oxblood" />
                </div>
                <h3 className="font-display text-[28px] font-semibold leading-tight text-ink">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-ink-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODULES */}
      <section className="border-b border-hairline bg-ivory">
        <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
          <div className="mb-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-oxblood">
              {labels.modulesEyebrow}
            </div>
            <h2 className="mt-2 font-display text-[36px] font-semibold leading-none text-ink md:text-[46px]">
              {labels.modulesTitlePrefix}{' '}
              <span className="italic text-oxblood">{labels.modulesTitleHighlight}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 border border-hairline bg-paper lg:grid-cols-12">
            <div
              className="flex flex-col border-b border-hairline lg:col-span-4 lg:border-b-0 lg:border-r"
              role="tablist"
              aria-label={labels.modulesTitlePrefix}
            >
              {product.modules.map((mod, idx) => {
                const selected = mod.id === activeModule?.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveModuleId(mod.id)}
                    className={`flex items-center justify-between gap-4 border-b border-hairline px-6 py-4 text-left transition-colors last:border-b-0 ${
                      selected ? 'bg-oxblood text-white' : 'bg-paper text-ink hover:bg-ivory'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          selected ? 'text-white/80' : 'text-oxblood'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <div>
                        <div className="text-[14px] font-semibold leading-snug">
                          {mod.title.split('&')[0].trim()}
                        </div>
                        <div
                          className={`font-mono text-[10px] uppercase tracking-wider ${
                            selected ? 'text-white/75' : 'text-ink-muted'
                          }`}
                        >
                          {mod.tag}
                        </div>
                      </div>
                    </div>
                    <EditorialIcon
                      name={mod.icon}
                      size={17}
                      className={selected ? 'text-white' : 'text-oxblood'}
                    />
                  </button>
                );
              })}
            </div>

            {activeModule && (
              <div className="flex flex-col justify-between bg-parchment p-7 lg:col-span-8 lg:p-10">
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-oxblood">
                      {activeModule.tag}
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted">
                      {labels.moduleBadge}
                    </span>
                  </div>

                  <h3 className="font-display text-[36px] font-semibold leading-tight text-ink">
                    {activeModule.title}
                  </h3>

                  <p className="max-w-2xl text-[15px] leading-[1.7] text-ink-muted">
                    {activeModule.summary}
                  </p>

                  <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                    {activeModule.keyFeatures.map((feat) => (
                      <div
                        key={feat}
                        className="flex items-start gap-2.5 border border-hairline bg-ivory p-4 text-[13.5px] leading-snug text-ink"
                      >
                        <Check
                          size={15}
                          className="mt-0.5 shrink-0 text-oxblood"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-5">
                  <span className="font-mono text-[11px] text-ink-muted">
                    {labels.offlineFootNote}
                  </span>
                  <button
                    type="button"
                    onClick={() => openDemoModal(activeModule.title)}
                    className="inline-flex items-center gap-2 rounded-full bg-oxblood px-6 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-white transition-colors hover:bg-oxblood-deep"
                  >
                    <span>{labels.moduleCtaLabel}</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* TECHNICAL SPECS */}
      <section className="border-b border-hairline bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
          <div className="mb-10 flex items-end justify-between border-b border-hairline pb-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-oxblood">
                {labels.specsEyebrow}
              </div>
              <h2 className="mt-2 font-display text-[36px] font-semibold leading-none text-ink md:text-[46px]">
                {labels.specsTitlePrefix}{' '}
                <span className="italic text-oxblood">{labels.specsTitleHighlight}</span>
              </h2>
            </div>
            <span className="font-mono text-[22px] tabular-nums text-oxblood md:text-[28px]">
              {labels.specsNumber}
            </span>
          </div>

          <div className="overflow-x-auto border border-hairline bg-ivory">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-hairline bg-paper font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  <th className="px-6 py-4">{labels.specsCol1}</th>
                  <th className="px-6 py-4">{labels.specsCol2}</th>
                  <th className="px-6 py-4">{labels.specsCol3}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline text-[14px]">
                {product.technicalSpecs.map((spec) => (
                  <tr key={spec.category} className="hover:bg-paper/60">
                    <td className="px-6 py-4 font-mono text-[12px] font-semibold uppercase tracking-wider text-oxblood">
                      {spec.category}
                    </td>
                    <td className="px-6 py-4 font-semibold text-ink">{spec.title}</td>
                    <td className="px-6 py-4 text-ink-muted">{spec.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="bg-ivory">
        <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-oxblood">
                {labels.pricingEyebrow}
              </div>
              <h2 className="mt-2 font-display text-[36px] font-semibold leading-none text-ink md:text-[46px]">
                {labels.pricingTitlePrefix}{' '}
                <span className="italic text-oxblood">{labels.pricingTitleHighlight}</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex border border-hairline bg-paper p-1">
                <button
                  type="button"
                  onClick={() => setBilling('monthly')}
                  className={`px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider ${
                    billing === 'monthly'
                      ? 'bg-oxblood font-semibold text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {labels.monthlyLabel}
                </button>
                <button
                  type="button"
                  onClick={() => setBilling('yearly')}
                  className={`px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider ${
                    billing === 'yearly'
                      ? 'bg-oxblood font-semibold text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {labels.yearlyLabel}
                </button>
              </div>
              <div className="inline-flex border border-hairline bg-paper p-1">
                <button
                  type="button"
                  onClick={() => setCurrency('INR')}
                  className={`px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider ${
                    currency === 'INR'
                      ? 'bg-ink font-semibold text-ivory'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  INR ₹
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency('USD')}
                  className={`px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider ${
                    currency === 'USD'
                      ? 'bg-ink font-semibold text-ivory'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  USD $
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {product.pricingTiers.map((tier) => {
              const price = formatTierPrice(tier, billing, currency);
              return (
                <div
                  key={tier.name}
                  className={`flex flex-col justify-between bg-paper p-7 ${
                    tier.isPopular ? 'border-2 border-oxblood bg-ivory' : 'border border-hairline'
                  }`}
                >
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-oxblood">
                      {tier.tag}
                    </div>
                    <h3 className="mt-3 font-display text-[32px] font-semibold text-ink">
                      {tier.name}
                    </h3>
                    <div className="mt-3 flex items-baseline gap-1.5">
                      <span className="font-mono text-[36px] font-semibold tabular-nums text-oxblood">
                        {price.amount}
                      </span>
                      <span className="font-mono text-[13px] text-ink-muted">{price.suffix}</span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-ink-muted">{price.note}</p>
                    <ul className="mt-5 space-y-2 border-t border-hairline pt-4 text-[13px] text-ink">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check size={14} className="mt-0.5 shrink-0 text-oxblood" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => openDemoModal(tier.name)}
                    className={`mt-7 flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-widest transition-colors ${
                      tier.isPopular
                        ? 'bg-oxblood text-white hover:bg-oxblood-deep'
                        : 'border border-hairline bg-ivory text-ink hover:border-oxblood hover:bg-oxblood hover:text-white'
                    }`}
                  >
                    <span>
                      {labels.ctaPrefix} {tier.name}
                    </span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
