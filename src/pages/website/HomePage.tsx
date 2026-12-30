import React, { useRef, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, Quote } from 'lucide-react';
import { useLoadedContent } from '../../context/CmsContext';
import { EditorialIcon } from '../../components/EditorialIcons';
import { Reveal, useInViewReveal, useParallaxOffset } from '../../components/EditorialMotion';
import { RingBinderSpread } from '../../components/RingBinderSpread';
import {
  formatTierPrice,
  type BillingCycle,
  type CurrencyCode,
} from '../../utils/editorial';
import type { WebsiteOutletContext } from './WebsiteShellPage';

export const HomePage: React.FC = () => {
  const content = useLoadedContent();
  const { openDemoModal, heroReady } = useOutletContext<WebsiteOutletContext>();

  const hero = content.hero;
  const home = content.homeExtras;

  const [openStage, setOpenStage] = useState(0);
  const [billing, setBilling] = useState<BillingCycle>('monthly');
  const [currency, setCurrency] = useState<CurrencyCode>('INR');

  const mosaicRef = useRef<HTMLDivElement | null>(null);
  const noteCardRef = useRef<HTMLDivElement | null>(null);
  const mosaicShift = useParallaxOffset(mosaicRef, 20);
  const noteShift = useParallaxOffset(noteCardRef, 24);
  const whyGridReveal = useInViewReveal<HTMLDivElement>({ threshold: 0.16 });

  return (
    <div className={`bg-ivory text-ink ${heroReady ? 'hero-ready' : ''}`}>
      {/* HERO BAND */}
      <section className="mx-auto max-w-[1440px] px-5 pb-12 pt-8 md:px-8 md:pb-16 md:pt-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Margin Column */}
          <div className="hero-fade flex flex-row items-center justify-between border-b border-hairline pb-4 lg:col-span-3 lg:flex-col lg:items-start lg:justify-between lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8" style={{ '--delay': '180ms' } as React.CSSProperties}>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
              {hero.badge}
            </div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-oxblood">
              <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
              <span>{home.offlineStatusLabel}</span>
            </div>
            <div className="hidden space-y-2 border-t border-hairline pt-6 text-[12px] text-ink-muted lg:block">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-oxblood">
                {home.latestEditionLabel}
              </div>
              <p className="font-mono text-[12px] text-ink">{content.settings.version}</p>
              <p className="leading-relaxed">{home.latestEditionNote}</p>
            </div>
          </div>

          {/* Right Main Hero Typography */}
          <div className="space-y-6 lg:col-span-9">
            <h1 className="font-display text-[56px] font-semibold leading-[0.94] tracking-[-0.025em] text-ink sm:text-[72px] lg:text-[96px]">
              <span className="hero-mask">
                <span className="hero-mask-inner" style={{ '--delay': '90ms' } as React.CSSProperties}>
                  {hero.titlePrefix}
                </span>
              </span>{' '}
              <span className="hero-mask">
                <span
                  className="hero-mask-inner italic font-medium text-oxblood"
                  style={{ '--delay': '190ms' } as React.CSSProperties}
                >
                  {hero.titleHighlight}
                </span>
              </span>
              {hero.titleSuffix ? (
                <>
                  {' '}
                  <span className="hero-mask">
                    <span
                      className="hero-mask-inner"
                      style={{ '--delay': '290ms' } as React.CSSProperties}
                    >
                      {hero.titleSuffix}
                    </span>
                  </span>
                </>
              ) : null}
            </h1>

            <div
              className="hero-fade flex flex-col gap-6 pt-1 md:flex-row md:items-end md:justify-between"
              style={{ '--delay': '340ms' } as React.CSSProperties}
            >
              <p className="max-w-xl text-[15px] leading-[1.65] text-ink-muted md:text-[16px]">
                {hero.subtitle}
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:shrink-0">
                <button
                  type="button"
                  onClick={() => openDemoModal()}
                  className="btn-arrow-slide inline-flex items-center justify-center gap-2 rounded-full bg-oxblood px-7 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-oxblood-deep"
                >
                  <span>{hero.primaryCtaText}</span>
                  <ArrowRight size={14} />
                </button>
                <Link
                  to={hero.secondaryCtaLink}
                  className="inline-flex items-center justify-center rounded-full border border-hairline bg-ivory px-7 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-oxblood hover:text-oxblood"
                >
                  {hero.secondaryCtaText}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Desktop Segmented Editorial Mosaic with clip-path unveil & subtle scroll depth */}
        <div
          ref={mosaicRef}
          className="mt-10 hidden grid-cols-12 overflow-hidden border border-hairline lg:grid"
        >
          <div
            className="mosaic-tile col-span-4 relative min-h-[260px] overflow-hidden border-r border-hairline"
            style={{ '--delay': '260ms' } as React.CSSProperties}
          >
            <img
              src={home.mosaic.leftImage}
              alt={home.mosaic.leftImageAlt}
              decoding="async"
              className="h-full w-full object-cover"
              style={{ transform: `translate3d(0, ${mosaicShift * 0.65}px, 0) scale(1.06)` }}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 via-ink/35 to-transparent p-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ivory/90">
                {home.mosaic.leftCaption}
              </span>
            </div>
          </div>

          <div
            className="mosaic-tile col-span-2 flex flex-col justify-between border-r border-hairline bg-ink-warm p-5 text-ivory"
            style={{ '--delay': '360ms' } as React.CSSProperties}
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-brass">
                {home.mosaic.queueEyebrow}
              </div>
              <div className="mt-2 font-display text-[32px] font-semibold leading-none tabular-nums">
                {home.mosaic.queueValue}
              </div>
              <div className="mt-1 font-mono text-[10px] text-ivory/70">
                {home.mosaic.queueLabel}
              </div>
            </div>
            <div className="space-y-2 border-t border-white/15 pt-3 font-mono text-[11px]">
              {home.mosaic.queueRows.map((row) => (
                <div key={row.code} className="flex justify-between">
                  <span className="text-ivory/70">{row.code}</span>
                  <span
                    className={
                      row.tone === 'brass'
                        ? 'text-brass'
                        : row.tone === 'emerald'
                          ? 'text-emerald-400'
                          : 'text-ivory/80'
                    }
                  >
                    {row.stage}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div
            className="mosaic-tile col-span-3 relative min-h-[260px] overflow-hidden border-r border-hairline"
            style={{ '--delay': '460ms' } as React.CSSProperties}
          >
            <img
              src={home.mosaic.middleImage}
              alt={home.mosaic.middleImageAlt}
              decoding="async"
              className="h-full w-full object-cover"
              style={{ transform: `translate3d(0, ${mosaicShift * -0.5}px, 0) scale(1.06)` }}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 via-ink/35 to-transparent p-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ivory/90">
                {home.mosaic.middleCaption}
              </span>
            </div>
          </div>

          <div
            className="mosaic-tile col-span-3 flex flex-col justify-between bg-paper p-5"
            style={{ '--delay': '560ms' } as React.CSSProperties}
          >
            <div className="flex items-center justify-between border-b border-hairline pb-3">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oxblood">
                {home.mosaic.billEyebrow}
              </span>
              <span className="font-mono text-[10px] text-ink-muted">
                {home.mosaic.billBadge}
              </span>
            </div>
            <div className="space-y-2.5 py-3 text-[13px]">
              {home.mosaic.billLines.map((line) => (
                <div
                  key={line.label}
                  className={`flex items-baseline justify-between ${
                    line.tone === 'total' ? 'border-t border-hairline pt-2 font-semibold' : ''
                  }`}
                >
                  <span className={line.tone === 'total' ? '' : 'text-ink-muted'}>
                    {line.label}
                  </span>
                  <span
                    className={`font-mono tabular-nums ${
                      line.tone === 'positive'
                        ? 'text-emerald-700'
                        : line.tone === 'total'
                          ? 'text-oxblood'
                          : 'font-medium text-ink'
                    }`}
                  >
                    {line.amount}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              <span>{home.mosaic.billFooterLeft}</span>
              <span>{home.mosaic.billFooterRight}</span>
            </div>
          </div>
        </div>

        {/* Mobile Swipeable Operations Carousel */}
        <div className="mt-8 lg:hidden">
          <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
            <span className="font-semibold text-oxblood">{home.mobileCarouselTitle}</span>
            <span className="text-ink-muted">{home.mobileCarouselHint}</span>
          </div>
          <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
            {home.mobileCards.map((card) => {
              const isDark = card.theme === 'dark';
              const isIvory = card.theme === 'ivory';
              return (
                <div
                  key={card.eyebrow}
                  className={`w-[84%] shrink-0 snap-start border border-hairline p-5 ${
                    isDark ? 'bg-ink-warm text-ivory' : isIvory ? 'bg-ivory' : 'bg-paper'
                  }`}
                >
                  <div className="flex justify-between font-mono text-[10px] uppercase tracking-widest">
                    <span className={isDark ? 'text-brass' : 'text-oxblood'}>{card.eyebrow}</span>
                    <span className={isDark ? 'text-ivory/60' : 'text-ink-muted'}>{card.tag}</span>
                  </div>
                  <div
                    className={`mt-3 font-display text-[22px] font-medium ${
                      isDark ? 'text-ivory' : 'text-ink'
                    }`}
                  >
                    {card.title}
                  </div>
                  <div
                    className={`mt-1 font-mono text-[12px] tabular-nums ${
                      isDark ? 'text-ivory/75' : 'text-ink-muted'
                    }`}
                  >
                    {card.subtitle}
                  </div>
                  <div
                    className={`mt-3 border-t pt-2.5 font-mono text-[11px] ${
                      isDark
                        ? 'border-white/15 text-emerald-400'
                        : isIvory
                          ? 'border-hairline text-emerald-700'
                          : 'border-hairline text-oxblood'
                    }`}
                  >
                    {card.footer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SIGNATURE TAPE RULER */}
      <div className="tape-ruler" role="separator" aria-hidden="true" />

      {/* METRICS BAR */}
      <section className="border-b border-hairline bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-8 md:px-8">
          <div className="grid grid-cols-2 border border-hairline bg-ivory lg:grid-cols-4">
            {hero.stats.map((stat, idx) => (
              <Reveal
                key={stat.label}
                delay={idx * 90}
                className={`p-5 md:p-7 ${idx % 2 === 0 ? 'border-r border-hairline' : ''} ${
                  idx < 2 ? 'border-b border-hairline lg:border-b-0' : ''
                } ${idx === 1 ? 'lg:border-r lg:border-hairline' : ''}`}
              >
                <div
                  className={`font-mono text-[28px] font-semibold leading-none tabular-nums md:text-[34px] ${
                    idx === 0 || idx === 2
                      ? 'text-oxblood'
                      : idx === 3
                        ? 'text-emerald-700'
                        : 'text-ink'
                  }`}
                >
                  {stat.value}
                </div>
                <div className="mt-2 font-body text-[13px] font-semibold text-ink">
                  {stat.label}
                </div>
                <div className="mt-1 hidden text-[12px] text-ink-muted sm:block">
                  {stat.description}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE 2-PAGE 3D RING-BINDER SPREAD */}
      <RingBinderSpread home={home} />

      {/* SPLIT FEATURE / 01: DAILY SHOP FLOW */}
      <section className="border-b border-hairline bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
          <div className="mb-10 flex items-end justify-between border-b border-hairline pb-4">
            <Reveal variant="mask">
              <h2 className="font-display text-[36px] font-semibold leading-none text-ink md:text-[46px]">
                {home.workflowTitlePrefix}{' '}
                <span className="italic font-medium text-oxblood">{home.workflowTitleHighlight}</span>
              </h2>
            </Reveal>
            <Reveal variant="mask" delay={140}>
              <span className="block font-mono text-[22px] font-medium tabular-nums text-oxblood md:text-[28px]">
                {home.workflowNumber}
              </span>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Lined-Paper Measurement Sheet with gentle scroll parallax */}
            <Reveal className="lg:col-span-6">
              <div
                ref={noteCardRef}
                className="lined-paper border border-hairline p-6 transition-transform duration-150 ease-out md:p-8"
                style={{ transform: `translate3d(0, ${noteShift}px, 0)` }}
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-oxblood/40 pb-2">
                  <span className="whitespace-nowrap font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-oxblood">
                    {home.sampleCard.eyebrow}
                  </span>
                  <span className="whitespace-nowrap font-mono text-[11px] text-ink-muted">
                    {home.sampleCard.unitsLabel}
                  </span>
                </div>
                <div className="font-display text-[28px] font-semibold leading-tight text-ink">
                  {home.sampleCard.customerTitle}{' '}
                  <span className="italic">{home.sampleCard.customerHighlight}</span>
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-x-6 font-mono text-[13px] tabular-nums text-ink">
                  {home.sampleCard.measurements.map((m) => (
                    <div key={m.label} className="flex justify-between">
                      <dt className="text-ink-muted">{m.label}</dt>
                      <dd className="font-semibold">{m.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-4 border-t border-hairline pt-2 font-display text-[17px] italic text-oxblood">
                  {home.sampleCard.note}
                </div>
              </div>
            </Reveal>

            {/* Interactive Workflow Accordion with smooth CSS Grid expansion */}
            <Reveal delay={120} className="border border-hairline bg-ivory lg:col-span-6">
              {home.workflowStages.map((stage, idx) => {
                const isOpen = openStage === idx;
                return (
                  <div
                    key={stage.index}
                    className={
                      idx < home.workflowStages.length - 1 ? 'border-b border-hairline' : ''
                    }
                  >
                    <button
                      type="button"
                      onClick={() => setOpenStage(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between px-6 py-4 text-left transition-colors hover:bg-paper/70"
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`font-mono text-[12px] font-semibold tabular-nums ${
                            idx === home.workflowStages.length - 1
                              ? 'text-emerald-700'
                              : 'text-oxblood'
                          }`}
                        >
                          {stage.index}
                        </span>
                        <span className="font-display text-[24px] font-medium text-ink">
                          {stage.title}
                        </span>
                      </div>
                      <ChevronDown
                        size={17}
                        className={`text-ink-muted transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-oxblood' : ''
                        }`}
                      />
                    </button>
                    <div className={`accordion-panel ${isOpen ? 'is-open' : ''}`}>
                      <div>
                        <div className="px-6 pb-5 pl-14 text-[14px] leading-relaxed text-ink-muted">
                          {stage.detail}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2x2 HAIRLINE GRID WITH POPPING CENTER OXBLOOD DOT */}
      <section className="border-b border-hairline bg-ivory">
        <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
          <Reveal className="mb-10 text-center">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-oxblood">
              {home.whyEyebrow}
            </div>
            <h2 className="mt-2 font-display text-[42px] font-semibold leading-tight text-ink md:text-[54px]">
              {home.whyTitlePrefix}{' '}
              <span className="italic font-medium text-oxblood">{home.whyTitleHighlight}</span>
            </h2>
          </Reveal>

          <div
            ref={whyGridReveal.ref}
            className="relative grid grid-cols-1 border border-hairline bg-paper md:grid-cols-2"
          >
            <span
              className={`editorial-reveal-dot pointer-events-none absolute left-1/2 top-1/2 z-10 hidden h-3.5 w-3.5 rounded-full border-2 border-ivory bg-oxblood md:block ${
                whyGridReveal.visible ? 'is-visible' : ''
              }`}
              aria-hidden="true"
            />

            {home.whyCards.map((cell, idx) => (
              <Reveal
                key={cell.num}
                delay={idx * 100}
                className={`space-y-4 p-8 transition-colors duration-300 hover:bg-ivory/70 md:p-11 ${
                  idx % 2 === 0 ? 'md:border-r md:border-hairline' : ''
                } ${idx < 2 ? 'border-b border-hairline' : ''} ${
                  idx === 2 ? 'border-b border-hairline md:border-b-0' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[12px] font-semibold text-oxblood">
                    {cell.num}
                  </span>
                  <EditorialIcon name={cell.icon} size={20} className="text-oxblood" />
                </div>
                <h3 className="font-display text-[30px] font-semibold leading-tight text-ink">
                  {cell.title}
                </h3>
                <p className="max-w-md text-[14px] leading-relaxed text-ink-muted">{cell.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="border-b border-hairline bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-oxblood">
                {home.pricingEyebrow}
              </div>
              <h2 className="mt-2 font-display text-[38px] font-semibold leading-none text-ink md:text-[50px]">
                {home.pricingTitlePrefix}{' '}
                <span className="italic text-oxblood">{home.pricingTitleHighlight}</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                className="inline-flex border border-hairline bg-ivory p-1"
                role="group"
                aria-label="Billing cycle"
              >
                <button
                  type="button"
                  onClick={() => setBilling('monthly')}
                  className={`px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                    billing === 'monthly'
                      ? 'bg-oxblood font-semibold text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {home.monthlyLabel}
                </button>
                <button
                  type="button"
                  onClick={() => setBilling('yearly')}
                  className={`px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                    billing === 'yearly'
                      ? 'bg-oxblood font-semibold text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {home.yearlyLabel}
                </button>
              </div>

              <div
                className="inline-flex border border-hairline bg-ivory p-1"
                role="group"
                aria-label="Currency selector"
              >
                <button
                  type="button"
                  onClick={() => setCurrency('INR')}
                  className={`px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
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
                  className={`px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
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
            {content.product.pricingTiers.map((tier, idx) => {
              const price = formatTierPrice(tier, billing, currency);
              return (
                <Reveal
                  key={tier.name}
                  delay={idx * 100}
                  className={`flex flex-col justify-between bg-ivory p-7 transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(27,25,23,0.08)] ${
                    tier.isPopular ? 'border-2 border-oxblood' : 'border border-hairline'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]">
                      <span className={tier.isPopular ? 'text-oxblood' : 'text-ink-muted'}>
                        {tier.tag}
                      </span>
                      {tier.isPopular && (
                        <span className="text-ink-muted">{home.popularBadge}</span>
                      )}
                    </div>

                    <h3 className="mt-4 font-display text-[32px] font-semibold leading-tight text-ink">
                      {tier.name}
                    </h3>

                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="font-mono text-[38px] font-semibold leading-none tabular-nums text-oxblood">
                        {price.amount}
                      </span>
                      <span className="font-mono text-[13px] text-ink-muted">{price.suffix}</span>
                    </div>
                    <p className="mt-1.5 font-mono text-[11px] text-ink-muted">{price.note}</p>

                    <p className="mt-4 border-t border-hairline pt-4 text-[13.5px] leading-relaxed text-ink-muted">
                      {tier.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 text-[13px] text-ink">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check
                            size={15}
                            className="mt-0.5 shrink-0 text-oxblood"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => openDemoModal(tier.name)}
                    className={`btn-arrow-slide mt-8 flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                      tier.isPopular
                        ? 'bg-oxblood text-white hover:bg-oxblood-deep'
                        : 'border border-hairline bg-paper text-ink hover:border-oxblood hover:bg-oxblood hover:text-white'
                    }`}
                  >
                    <span>
                      {home.ctaPrefix} {tier.name}
                    </span>
                    <ArrowRight size={13} />
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-ivory">
        <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
          <div className="mb-10 flex items-end justify-between border-b border-hairline pb-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-oxblood">
                {home.testimonialsEyebrow}
              </div>
              <h2 className="mt-2 font-display text-[36px] font-semibold leading-none text-ink md:text-[44px]">
                {home.testimonialsTitlePrefix}{' '}
                <span className="italic text-oxblood">{home.testimonialsTitleHighlight}</span>
              </h2>
            </div>
            <Quote size={24} className="hidden text-oxblood/40 sm:block" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 border border-hairline bg-paper md:grid-cols-3">
            {home.testimonials.map((item, idx) => (
              <Reveal
                key={item.author}
                delay={idx * 110}
                className={`flex flex-col justify-between p-7 md:p-8 ${
                  idx < home.testimonials.length - 1
                    ? 'border-b border-hairline md:border-b-0 md:border-r'
                    : ''
                }`}
              >
                <p className="font-display text-[21px] italic leading-[1.45] text-ink">
                  “{item.quote}”
                </p>
                <footer className="mt-6 border-t border-hairline pt-4">
                  <div className="text-[13.5px] font-semibold text-ink">{item.author}</div>
                  <div className="mt-0.5 font-mono text-[11px] text-ink-muted">{item.house}</div>
                </footer>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
