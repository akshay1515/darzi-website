import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { BinderPageItem, HomeExtrasContent } from '../types/cms';
import { Reveal } from './EditorialMotion';

interface RingBinderSpreadProps {
  home: HomeExtrasContent;
}

const FLIP_DURATION_MS = 780;

const RightSheetContent: React.FC<{
  page: BinderPageItem;
  pageNumber: number;
  totalPages: number;
  home: HomeExtrasContent;
  onPrev: () => void;
  onNext: () => void;
  interactive?: boolean;
}> = ({ page, pageNumber, totalPages, home, onPrev, onNext, interactive = true }) => (
  <div className="flex h-full flex-col justify-between bg-parchment p-7 md:p-9 lg:p-10 lg:pl-12">
    <div className="space-y-5">
      <div className="flex items-center justify-between border-b border-hairline pb-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-oxblood">
          {page.chapter}
        </span>
        <span className="font-mono text-[11px] text-ink-muted tabular-nums">
          {pageNumber} / {totalPages}
        </span>
      </div>

      <h3 className="font-display text-[36px] font-semibold leading-[1.02] text-ink md:text-[44px] lg:text-[46px]">
        {page.title}{' '}
        <span className="italic font-medium text-oxblood">{page.italicAccent}</span>
      </h3>

      <p className="text-[14.5px] leading-[1.7] text-ink-muted">{page.summary}</p>

      <ul className="space-y-2.5 pt-1">
        {page.bullets.map((b) => (
          <li key={b} className="flex items-start gap-2.5 text-[13.5px] text-ink">
            <span
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-oxblood"
              aria-hidden="true"
            />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>

    <div className="mt-8 space-y-5">
      <div className="grid grid-cols-3 border border-hairline bg-ivory">
        {page.metrics.map((m, i) => (
          <div
            key={m.label}
            className={`p-3 ${i < page.metrics.length - 1 ? 'border-r border-hairline' : ''}`}
          >
            <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              {m.label}
            </div>
            <div className="mt-1 font-mono text-[13.5px] font-semibold tabular-nums text-ink">
              {m.value}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-hairline pt-4">
        <button
          type="button"
          onClick={interactive ? onPrev : undefined}
          tabIndex={interactive ? 0 : -1}
          className="btn-arrow-slide inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-oxblood"
        >
          <ArrowLeft size={14} />
          <span>{home.prevSheetLabel}</span>
        </button>

        <button
          type="button"
          onClick={interactive ? onNext : undefined}
          tabIndex={interactive ? 0 : -1}
          className="btn-arrow-slide inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-oxblood transition-colors hover:text-oxblood-deep"
        >
          <span>{home.nextSheetLabel}</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  </div>
);

const LeftPlateContent: React.FC<{
  page: BinderPageItem;
  home: HomeExtrasContent;
  animKey?: string;
  animate?: boolean;
  lazy?: boolean;
}> = ({ page, home, animKey, animate = false, lazy = true }) => (
  <div className="flex h-full flex-col justify-between bg-paper p-7 md:p-9 lg:p-10 lg:pr-12">
    <div
      key={animate ? animKey : undefined}
      className={`${animate ? 'book-plate-enter ' : ''}flex h-full flex-col justify-between`}
    >
      <div className="overflow-hidden border border-hairline bg-ivory shadow-sm">
        <img
          src={page.image}
          alt={page.imageAlt}
          loading={lazy ? 'lazy' : 'eager'}
          decoding="async"
          className="aspect-[4/3] w-full object-cover"
        />
      </div>
      <div className="mt-5 flex flex-col justify-between gap-2 border-t border-hairline pt-4 sm:flex-row sm:items-center">
        <span className="font-mono text-[11px] text-ink-muted">{page.caption}</span>
        <Link
          to="/product"
          className="btn-arrow-slide inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-oxblood hover:text-oxblood-deep"
        >
          <span>{home.fullSpecsLabel}</span>
          <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  </div>
);

export const RingBinderSpread: React.FC<RingBinderSpreadProps> = ({ home }) => {
  const binderPages = home.binderPages;
  const [activeIdx, setActiveIdx] = useState(0);
  const [flipState, setFlipState] = useState<{
    fromIdx: number;
    toIdx: number;
    direction: 'next' | 'prev';
  } | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  if (!binderPages || binderPages.length === 0) return null;

  const safeIdx = activeIdx % binderPages.length;
  const currentPage = binderPages[safeIdx];

  const turnToPage = (targetIdx: number, explicitDir?: 'next' | 'prev') => {
    const normalized = ((targetIdx % binderPages.length) + binderPages.length) % binderPages.length;
    if (normalized === safeIdx || flipState) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setActiveIdx(normalized);
      return;
    }

    const direction: 'next' | 'prev' =
      explicitDir ?? (normalized > safeIdx ? 'next' : 'prev');

    setFlipState({ fromIdx: safeIdx, toIdx: normalized, direction });

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setActiveIdx(normalized);
      setFlipState(null);
      timerRef.current = null;
    }, FLIP_DURATION_MS);
  };

  const handlePrev = () => turnToPage(safeIdx - 1, 'prev');
  const handleNext = () => turnToPage(safeIdx + 1, 'next');

  // While flipping forward: base left plate stays `fromIdx` until the leaf lands carrying `toIdx` on its back;
  // base right page already reveals `toIdx` beneath the turning `fromIdx` sheet.
  // While flipping backward: base left plate reveals `toIdx`, base right page stays `fromIdx`,
  // and the turning leaf rotates left-to-right carrying `fromIdx` on its back and `toIdx` on its front.
  const baseRightIdx = flipState
    ? flipState.direction === 'next'
      ? flipState.toIdx
      : flipState.fromIdx
    : safeIdx;
  const baseLeftIdx = flipState
    ? flipState.direction === 'next'
      ? flipState.fromIdx
      : flipState.toIdx
    : safeIdx;
  const frontLeafIdx = flipState
    ? flipState.direction === 'next'
      ? flipState.fromIdx
      : flipState.toIdx
    : safeIdx;
  const backLeafIdx = flipState
    ? flipState.direction === 'next'
      ? flipState.toIdx
      : flipState.fromIdx
    : safeIdx;

  return (
    <section className="border-b border-hairline bg-ivory">
      <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
        <Reveal className="mb-8 flex flex-col justify-between gap-4 border-b border-hairline pb-5 md:flex-row md:items-end">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-oxblood">
              {home.pillarsEyebrow}
            </div>
            <h2 className="mt-2 font-display text-[38px] font-semibold leading-none text-ink md:text-[48px]">
              {home.pillarsTitlePrefix}{' '}
              <span className="italic text-oxblood">{home.pillarsTitleHighlight}</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label={home.pillarsEyebrow}>
            {binderPages.map((item, idx) => (
              <button
                key={item.index}
                type="button"
                role="tab"
                aria-selected={(flipState ? flipState.toIdx : safeIdx) === idx}
                onClick={() => turnToPage(idx)}
                className={`border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-all duration-300 ${
                  (flipState ? flipState.toIdx : safeIdx) === idx
                    ? 'border-oxblood bg-oxblood text-white'
                    : 'border-hairline bg-paper text-ink-muted hover:border-oxblood hover:text-oxblood'
                }`}
              >
                {item.index} {item.tabLabel}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Desktop 3D Physical Ring-Binder Spread */}
        <Reveal delay={100} className="hidden lg:block">
          <div className="book-stage relative mx-auto">
            <div className="binder-shadow relative grid grid-cols-12 border border-hairline bg-parchment">
              {/* Left Static Photo Plate */}
              <div className="relative z-10 col-span-6 border-r border-hairline">
                <LeftPlateContent
                  page={binderPages[baseLeftIdx]}
                  home={home}
                />
                {/* Soft inner spine crease shadow on left sheet */}
                <div
                  className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-ink/10 to-transparent"
                  aria-hidden="true"
                />
              </div>

              {/* Right Content Sheet (Revealed underneath when turning forward) */}
              <div className="relative z-10 col-span-6">
                <RightSheetContent
                  page={binderPages[baseRightIdx]}
                  pageNumber={baseRightIdx + 1}
                  totalPages={binderPages.length}
                  home={home}
                  onPrev={handlePrev}
                  onNext={handleNext}
                />
                {/* Soft inner spine crease shadow on right sheet */}
                <div
                  className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-ink/10 to-transparent"
                  aria-hidden="true"
                />
              </div>

              {/* Realistic Center Metallic Binder Rings */}
              <div
                className="pointer-events-none absolute inset-y-0 left-1/2 z-40 flex w-14 -translate-x-1/2 flex-col items-center justify-around py-12"
                aria-hidden="true"
              >
                {[0, 1, 2].map((ring) => (
                  <div key={ring} className="flex items-center">
                    <span className="binder-hole h-3 w-3 rounded-full" />
                    <span className="binder-ring -mx-1.5 h-3.5 w-11 rounded-full" />
                    <span className="binder-hole h-3 w-3 rounded-full" />
                  </div>
                ))}
              </div>

              {/* Animated 3D Turning Page Leaf */}
              {flipState && (
                <div
                  key={`leaf-${flipState.fromIdx}-${flipState.toIdx}-${flipState.direction}`}
                  className={`book-flip-leaf ${flipState.direction === 'next' ? 'is-next' : 'is-prev'}`}
                  aria-hidden="true"
                >
                  {/* Front face of turning sheet */}
                  <div className="book-flip-face border-l border-hairline bg-parchment">
                    <RightSheetContent
                      page={binderPages[frontLeafIdx]}
                      pageNumber={frontLeafIdx + 1}
                      totalPages={binderPages.length}
                      home={home}
                      onPrev={handlePrev}
                      onNext={handleNext}
                      interactive={false}
                    />
                    <div className="book-flip-shadow-overlay" />
                  </div>

                  {/* Back face of turning sheet (matches LeftPlateContent seamlessly when leaf lands) */}
                  <div className="book-flip-face book-flip-face-back border-r border-hairline bg-paper">
                    <LeftPlateContent page={binderPages[backLeafIdx]} home={home} lazy={false} />
                    <div className="book-flip-shadow-overlay" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </Reveal>

        {/* Mobile / Tablet Smooth Crossfade Card */}
        <div className="binder-shadow border border-hairline bg-parchment lg:hidden">
          <div key={`mob-${safeIdx}`} className="book-plate-enter">
            <RightSheetContent
              page={currentPage}
              pageNumber={safeIdx + 1}
              totalPages={binderPages.length}
              home={home}
              onPrev={handlePrev}
              onNext={handleNext}
            />
            <div className="border-t border-hairline bg-paper p-6">
              <div className="overflow-hidden border border-hairline bg-ivory">
                <img
                  src={currentPage.image}
                  alt={currentPage.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-2 pt-1">
                <span className="font-mono text-[10.5px] text-ink-muted">{currentPage.caption}</span>
                <Link
                  to="/product"
                  className="btn-arrow-slide inline-flex shrink-0 items-center gap-1 font-mono text-[10.5px] font-semibold uppercase tracking-widest text-oxblood"
                >
                  <span>{home.fullSpecsLabel}</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
