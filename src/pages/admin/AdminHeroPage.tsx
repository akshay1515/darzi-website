import React, { useState } from 'react';
import { Loader2, Save } from 'lucide-react';
import { useCms, useLoadedContent } from '../../context/CmsContext';
import type { HeroContent } from '../../types/cms';

export const AdminHeroPage: React.FC = () => {
  const content = useLoadedContent();
  const { updateHero, updateHomeExtras, showToast } = useCms();
  const [draft, setDraft] = useState<HeroContent>(() => structuredClone(content.hero));
  const [offlineLabel, setOfflineLabel] = useState(content.homeExtras.offlineStatusLabel);
  const [editionLabel, setEditionLabel] = useState(content.homeExtras.latestEditionLabel);
  const [editionNote, setEditionNote] = useState(content.homeExtras.latestEditionNote);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const [heroOk, extrasOk] = await Promise.all([
        updateHero(draft),
        updateHomeExtras({
          ...content.homeExtras,
          offlineStatusLabel: offlineLabel,
          latestEditionLabel: editionLabel,
          latestEditionNote: editionNote,
        }),
      ]);
      if (heroOk && extrasOk) {
        showToast('Hero headline, links & metrics saved to database.', 'success');
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={(e) => void handleSave(e)} className="max-w-4xl space-y-6">
      <div className="border border-hairline bg-paper p-6 md:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oxblood">
              Homepage Editor
            </div>
            <h2 className="mt-1 font-display text-[30px] font-semibold leading-none text-ink">
              Hero Headline &amp; Metrics
            </h2>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-oxblood px-6 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-white hover:bg-oxblood-deep disabled:opacity-60"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            <span>Save Hero</span>
          </button>
        </div>

        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Eyebrow Badge
              </label>
              <input
                type="text"
                value={draft.badge}
                onChange={(e) => setDraft({ ...draft, badge: e.target.value })}
                className="w-full border border-hairline bg-ivory px-3.5 py-2.5 text-[14px] text-ink focus:border-oxblood focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Offline Status Label
              </label>
              <input
                type="text"
                value={offlineLabel}
                onChange={(e) => setOfflineLabel(e.target.value)}
                className="w-full border border-hairline bg-ivory px-3.5 py-2.5 text-[14px] text-ink focus:border-oxblood focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Edition Label
              </label>
              <input
                type="text"
                value={editionLabel}
                onChange={(e) => setEditionLabel(e.target.value)}
                className="w-full border border-hairline bg-ivory px-3.5 py-2.5 text-[14px] text-ink focus:border-oxblood focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Edition Note
              </label>
              <input
                type="text"
                value={editionNote}
                onChange={(e) => setEditionNote(e.target.value)}
                className="w-full border border-hairline bg-ivory px-3.5 py-2.5 text-[14px] text-ink focus:border-oxblood focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Title Prefix
              </label>
              <input
                type="text"
                value={draft.titlePrefix}
                onChange={(e) => setDraft({ ...draft, titlePrefix: e.target.value })}
                className="w-full border border-hairline bg-ivory px-3.5 py-2.5 text-[14px] text-ink focus:border-oxblood focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Italic Highlight
              </label>
              <input
                type="text"
                value={draft.titleHighlight}
                onChange={(e) => setDraft({ ...draft, titleHighlight: e.target.value })}
                className="w-full border border-hairline bg-ivory px-3.5 py-2.5 text-[14px] text-ink focus:border-oxblood focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Title Suffix
              </label>
              <input
                type="text"
                value={draft.titleSuffix}
                onChange={(e) => setDraft({ ...draft, titleSuffix: e.target.value })}
                className="w-full border border-hairline bg-ivory px-3.5 py-2.5 text-[14px] text-ink focus:border-oxblood focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Subtitle
            </label>
            <textarea
              rows={3}
              value={draft.subtitle}
              onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
              className="w-full border border-hairline bg-ivory px-3.5 py-2.5 text-[14px] text-ink focus:border-oxblood focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Primary CTA Label
              </label>
              <input
                type="text"
                value={draft.primaryCtaText}
                onChange={(e) => setDraft({ ...draft, primaryCtaText: e.target.value })}
                className="w-full border border-hairline bg-ivory px-3.5 py-2.5 text-[14px] text-ink focus:border-oxblood focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Primary CTA Link
              </label>
              <input
                type="text"
                value={draft.primaryCtaLink}
                onChange={(e) => setDraft({ ...draft, primaryCtaLink: e.target.value })}
                className="w-full border border-hairline bg-ivory px-3.5 py-2.5 font-mono text-[13px] text-ink focus:border-oxblood focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Secondary CTA Label
              </label>
              <input
                type="text"
                value={draft.secondaryCtaText}
                onChange={(e) => setDraft({ ...draft, secondaryCtaText: e.target.value })}
                className="w-full border border-hairline bg-ivory px-3.5 py-2.5 text-[14px] text-ink focus:border-oxblood focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Secondary CTA Link
              </label>
              <input
                type="text"
                value={draft.secondaryCtaLink}
                onChange={(e) => setDraft({ ...draft, secondaryCtaLink: e.target.value })}
                className="w-full border border-hairline bg-ivory px-3.5 py-2.5 font-mono text-[13px] text-ink focus:border-oxblood focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="border border-hairline bg-paper p-6 md:p-8">
        <div className="mb-5 border-b border-hairline pb-3">
          <h3 className="font-display text-[26px] font-semibold text-ink">
            Four Key Metrics
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {draft.stats.map((stat, idx) => (
            <div key={idx} className="space-y-3 border border-hairline bg-ivory p-4">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-oxblood">
                Metric 0{idx + 1}
              </div>
              <input
                type="text"
                value={stat.value}
                onChange={(e) => {
                  const stats = [...draft.stats];
                  stats[idx] = { ...stat, value: e.target.value };
                  setDraft({ ...draft, stats });
                }}
                placeholder="Value"
                className="w-full border border-hairline bg-paper px-3 py-2 font-mono text-[14px] font-semibold text-ink focus:border-oxblood focus:outline-none"
              />
              <input
                type="text"
                value={stat.label}
                onChange={(e) => {
                  const stats = [...draft.stats];
                  stats[idx] = { ...stat, label: e.target.value };
                  setDraft({ ...draft, stats });
                }}
                placeholder="Label"
                className="w-full border border-hairline bg-paper px-3 py-2 text-[13px] text-ink focus:border-oxblood focus:outline-none"
              />
              <input
                type="text"
                value={stat.description}
                onChange={(e) => {
                  const stats = [...draft.stats];
                  stats[idx] = { ...stat, description: e.target.value };
                  setDraft({ ...draft, stats });
                }}
                placeholder="Short description"
                className="w-full border border-hairline bg-paper px-3 py-2 text-[12.5px] text-ink-muted focus:border-oxblood focus:outline-none"
              />
            </div>
          ))}
        </div>
      </div>
    </form>
  );
};
