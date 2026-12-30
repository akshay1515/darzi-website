import React from 'react';
import { useLoadedContent } from '../../context/CmsContext';
import { EditorialIcon } from '../../components/EditorialIcons';
import { getInitials } from '../../utils/editorial';

export const AboutPage: React.FC = () => {
  const content = useLoadedContent();
  const about = content.about;
  const labels = content.pageLabels.about;

  return (
    <div className="bg-ivory text-ink">
      {/* HERO */}
      <section className="mx-auto max-w-[1440px] px-5 pb-12 pt-10 md:px-8 md:pb-16 md:pt-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between border-b border-hairline pb-5 lg:col-span-3 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-oxblood">
              {about.badge}
            </div>
            <div className="mt-6 space-y-2 border-t border-hairline pt-4 font-mono text-[11px] text-ink-muted">
              {labels.metaRows.map((row, i) => (
                <div key={row.label} className="flex justify-between">
                  <span>{row.label}</span>
                  <span
                    className={
                      i === labels.metaRows.length - 1
                        ? 'text-oxblood tabular-nums'
                        : 'text-ink tabular-nums'
                    }
                  >
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-9">
            <h1 className="font-display text-[46px] font-semibold leading-[0.98] text-ink md:text-[66px]">
              {labels.titlePrefix}{' '}
              <span className="italic font-medium text-oxblood">{labels.titleHighlight}</span>
            </h1>
            <p className="max-w-2xl text-[15.5px] leading-[1.7] text-ink-muted">
              {about.subtitle}
            </p>

            <div className="border-l-2 border-oxblood bg-paper p-6 md:p-8">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oxblood">
                {labels.storyCardEyebrow}
              </div>
              <p className="mt-2 font-display text-[22px] italic leading-relaxed text-ink md:text-[26px]">
                “{about.storyParagraph1}”
              </p>
              <p className="mt-4 text-[14px] leading-relaxed text-ink-muted">
                {about.storyParagraph2}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="tape-ruler" role="separator" aria-hidden="true" />

      {/* MISSION & VISION */}
      <section className="border-b border-hairline bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
          <div className="grid grid-cols-1 border border-hairline bg-ivory md:grid-cols-2">
            <div className="space-y-4 border-b border-hairline p-8 md:border-b-0 md:border-r md:p-11">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-oxblood">
                {labels.promiseEyebrow}
              </div>
              <h2 className="font-display text-[36px] font-semibold leading-tight text-ink">
                {about.missionTitle}
              </h2>
              <p className="text-[14.5px] leading-[1.75] text-ink-muted">{about.missionText}</p>
            </div>

            <div className="space-y-4 p-8 md:p-11">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-oxblood">
                {labels.goalEyebrow}
              </div>
              <h2 className="font-display text-[36px] font-semibold leading-tight text-ink">
                {about.visionTitle}
              </h2>
              <p className="text-[14.5px] leading-[1.75] text-ink-muted">{about.visionText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="border-b border-hairline bg-ivory">
        <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
          <div className="mb-10 flex items-end justify-between border-b border-hairline pb-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-oxblood">
                {labels.valuesEyebrow}
              </div>
              <h2 className="mt-2 font-display text-[36px] font-semibold leading-none text-ink md:text-[46px]">
                {labels.valuesTitlePrefix}{' '}
                <span className="italic text-oxblood">{labels.valuesTitleHighlight}</span>
              </h2>
            </div>
            <span className="font-mono text-[22px] tabular-nums text-oxblood md:text-[28px]">
              {labels.valuesNumber}
            </span>
          </div>

          <div className="relative grid grid-cols-1 border border-hairline bg-paper md:grid-cols-2">
            <span
              className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ivory bg-oxblood md:block"
              aria-hidden="true"
            />
            {about.values.map((val, idx) => (
              <div
                key={val.title}
                className={`space-y-4 p-8 md:p-10 ${
                  idx % 2 === 0 ? 'md:border-r md:border-hairline' : ''
                } ${idx < 2 ? 'border-b border-hairline' : ''} ${
                  idx === 2 ? 'border-b border-hairline md:border-b-0' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tabular-nums text-oxblood">
                    0{idx + 1}
                  </span>
                  <EditorialIcon name={val.icon} size={20} className="text-oxblood" />
                </div>
                <h3 className="font-display text-[30px] font-semibold text-ink">{val.title}</h3>
                <p className="text-[14px] leading-relaxed text-ink-muted">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="border-b border-hairline bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
          <div className="mb-10 flex items-end justify-between border-b border-hairline pb-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-oxblood">
                {labels.journeyEyebrow}
              </div>
              <h2 className="mt-2 font-display text-[36px] font-semibold leading-none text-ink md:text-[46px]">
                {labels.journeyTitlePrefix}{' '}
                <span className="italic text-oxblood">{labels.journeyTitleHighlight}</span>
              </h2>
            </div>
            <span className="font-mono text-[22px] tabular-nums text-oxblood md:text-[28px]">
              {labels.journeyNumber}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {about.milestones.map((m, idx) => (
              <div
                key={m.year}
                className="border border-hairline border-t-2 border-t-oxblood bg-ivory p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[28px] font-semibold tabular-nums text-oxblood">
                    {m.year}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                    {labels.chapterPrefix} 0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-[26px] font-semibold text-ink">{m.title}</h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-ink-muted">
                  {m.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="bg-ivory">
        <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
          <div className="mb-10 border-b border-hairline pb-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-oxblood">
              {labels.teamEyebrow}
            </div>
            <h2 className="mt-2 font-display text-[36px] font-semibold leading-none text-ink md:text-[46px]">
              {labels.teamTitlePrefix}{' '}
              <span className="italic text-oxblood">{labels.teamTitleHighlight}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {about.team.map((member) => (
              <div key={member.name} className="flex flex-col border border-hairline bg-paper">
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-hairline bg-ink-warm">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-ink-warm text-ivory">
                      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-brass/60 font-display text-[30px] italic text-brass">
                        {getInitials(member.name)}
                      </div>
                      <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/60">
                        {labels.advisorFallbackLabel}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex-1 space-y-2 p-6">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-oxblood">
                    {member.role}
                  </div>
                  <h3 className="font-display text-[28px] font-semibold leading-tight text-ink">
                    {member.name}
                  </h3>
                  <p className="text-[13.5px] leading-relaxed text-ink-muted">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
