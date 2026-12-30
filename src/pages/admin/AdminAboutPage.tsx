import React, { useState } from 'react';
import { Loader2, Plus, Save, Trash2 } from 'lucide-react';
import { useCms, useLoadedContent } from '../../context/CmsContext';
import type { AboutContent, PageLabelsContent } from '../../types/cms';

export const AdminAboutPage: React.FC = () => {
  const content = useLoadedContent();
  const { updateAbout, updatePageLabels, showToast } = useCms();
  const [draft, setDraft] = useState<AboutContent>(() => structuredClone(content.about));
  const [labels, setLabels] = useState<PageLabelsContent['about']>(() =>
    structuredClone(content.pageLabels.about)
  );
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const [aboutOk, lblOk] = await Promise.all([
        updateAbout(draft),
        updatePageLabels({ ...content.pageLabels, about: labels }),
      ]);
      if (aboutOk && lblOk) showToast('About page saved to database.', 'success');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={(e) => void handleSave(e)} className="max-w-5xl space-y-6">
      <div className="border border-hairline bg-paper p-6 md:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oxblood">
              About Editor
            </div>
            <h2 className="mt-1 font-display text-[30px] font-semibold leading-none text-ink">
              Story, Values, Journey &amp; Team
            </h2>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-oxblood px-6 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-white hover:bg-oxblood-deep disabled:opacity-60"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            <span>Save About</span>
          </button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <input
              type="text"
              value={draft.badge}
              onChange={(e) => setDraft({ ...draft, badge: e.target.value })}
              placeholder="Badge"
              className="border border-hairline bg-ivory px-3 py-2 text-[14px]"
            />
            <input
              type="text"
              value={labels.titlePrefix}
              onChange={(e) => setLabels({ ...labels, titlePrefix: e.target.value })}
              placeholder="Title prefix"
              className="border border-hairline bg-ivory px-3 py-2 text-[14px]"
            />
            <input
              type="text"
              value={labels.titleHighlight}
              onChange={(e) => setLabels({ ...labels, titleHighlight: e.target.value })}
              placeholder="Title italic highlight"
              className="border border-hairline bg-ivory px-3 py-2 text-[14px]"
            />
          </div>

          <textarea
            rows={2}
            value={draft.subtitle}
            onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
            placeholder="Subtitle"
            className="w-full border border-hairline bg-ivory px-3.5 py-2.5 text-[14px]"
          />
          <textarea
            rows={2}
            value={draft.storyParagraph1}
            onChange={(e) => setDraft({ ...draft, storyParagraph1: e.target.value })}
            placeholder="Story quote"
            className="w-full border border-hairline bg-ivory px-3.5 py-2.5 text-[14px]"
          />
          <textarea
            rows={2}
            value={draft.storyParagraph2}
            onChange={(e) => setDraft({ ...draft, storyParagraph2: e.target.value })}
            placeholder="Story paragraph 2"
            className="w-full border border-hairline bg-ivory px-3.5 py-2.5 text-[14px]"
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <input
                type="text"
                value={draft.missionTitle}
                onChange={(e) => setDraft({ ...draft, missionTitle: e.target.value })}
                className="w-full border border-hairline bg-ivory px-3 py-2 font-semibold"
              />
              <textarea
                rows={3}
                value={draft.missionText}
                onChange={(e) => setDraft({ ...draft, missionText: e.target.value })}
                className="w-full border border-hairline bg-ivory px-3 py-2 text-[13.5px]"
              />
            </div>
            <div className="space-y-2">
              <input
                type="text"
                value={draft.visionTitle}
                onChange={(e) => setDraft({ ...draft, visionTitle: e.target.value })}
                className="w-full border border-hairline bg-ivory px-3 py-2 font-semibold"
              />
              <textarea
                rows={3}
                value={draft.visionText}
                onChange={(e) => setDraft({ ...draft, visionText: e.target.value })}
                className="w-full border border-hairline bg-ivory px-3 py-2 text-[13.5px]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Meta Rows */}
      <div className="border border-hairline bg-paper p-6 md:p-8">
        <h3 className="mb-4 font-display text-[24px] font-semibold text-ink">Sidebar Meta Rows</h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {labels.metaRows.map((row, idx) => (
            <div key={idx} className="space-y-2 border border-hairline bg-ivory p-3">
              <input
                type="text"
                value={row.label}
                onChange={(e) => {
                  const metaRows = [...labels.metaRows];
                  metaRows[idx] = { ...row, label: e.target.value };
                  setLabels({ ...labels, metaRows });
                }}
                className="w-full border border-hairline bg-paper px-2.5 py-1.5 font-mono text-[11px]"
              />
              <input
                type="text"
                value={row.value}
                onChange={(e) => {
                  const metaRows = [...labels.metaRows];
                  metaRows[idx] = { ...row, value: e.target.value };
                  setLabels({ ...labels, metaRows });
                }}
                className="w-full border border-hairline bg-paper px-2.5 py-1.5 text-[13px] font-semibold"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Values */}
      <div className="border border-hairline bg-paper p-6 md:p-8">
        <h3 className="mb-4 font-display text-[24px] font-semibold text-ink">Core Values</h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {draft.values.map((val, idx) => (
            <div key={idx} className="space-y-2 border border-hairline bg-ivory p-4">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={val.title}
                  onChange={(e) => {
                    const values = [...draft.values];
                    values[idx] = { ...val, title: e.target.value };
                    setDraft({ ...draft, values });
                  }}
                  className="border border-hairline bg-paper px-2.5 py-1.5 text-[14px] font-semibold"
                />
                <input
                  type="text"
                  value={val.icon}
                  onChange={(e) => {
                    const values = [...draft.values];
                    values[idx] = { ...val, icon: e.target.value };
                    setDraft({ ...draft, values });
                  }}
                  className="border border-hairline bg-paper px-2.5 py-1.5 font-mono text-[12px]"
                />
              </div>
              <textarea
                rows={2}
                value={val.description}
                onChange={(e) => {
                  const values = [...draft.values];
                  values[idx] = { ...val, description: e.target.value };
                  setDraft({ ...draft, values });
                }}
                className="w-full border border-hairline bg-paper px-2.5 py-1.5 text-[13px]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Milestones */}
      <div className="border border-hairline bg-paper p-6 md:p-8">
        <h3 className="mb-4 font-display text-[24px] font-semibold text-ink">Journey Milestones</h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {draft.milestones.map((m, idx) => (
            <div key={idx} className="space-y-2 border border-hairline bg-ivory p-4">
              <input
                type="text"
                value={m.year}
                onChange={(e) => {
                  const milestones = [...draft.milestones];
                  milestones[idx] = { ...m, year: e.target.value };
                  setDraft({ ...draft, milestones });
                }}
                className="w-full border border-hairline bg-paper px-2.5 py-1.5 font-mono text-[15px] font-semibold text-oxblood"
              />
              <input
                type="text"
                value={m.title}
                onChange={(e) => {
                  const milestones = [...draft.milestones];
                  milestones[idx] = { ...m, title: e.target.value };
                  setDraft({ ...draft, milestones });
                }}
                className="w-full border border-hairline bg-paper px-2.5 py-1.5 text-[13px] font-semibold"
              />
              <textarea
                rows={3}
                value={m.description}
                onChange={(e) => {
                  const milestones = [...draft.milestones];
                  milestones[idx] = { ...m, description: e.target.value };
                  setDraft({ ...draft, milestones });
                }}
                className="w-full border border-hairline bg-paper px-2.5 py-1.5 text-[12.5px]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div className="border border-hairline bg-paper p-6 md:p-8">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-[24px] font-semibold text-ink">Team Members</h3>
          <button
            type="button"
            onClick={() =>
              setDraft({
                ...draft,
                team: [
                  ...draft.team,
                  { name: 'New Member', role: 'Advisor', bio: 'Bio here.', image: '' },
                ],
              })
            }
            className="inline-flex items-center gap-1.5 border border-hairline bg-ivory px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-oxblood"
          >
            <Plus size={13} />
            <span>Add Member</span>
          </button>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {draft.team.map((member, idx) => (
            <div key={idx} className="space-y-2 border border-hairline bg-ivory p-4">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setDraft({ ...draft, team: draft.team.filter((_, i) => i !== idx) })
                  }
                  className="text-ink-muted hover:text-oxblood"
                  aria-label="Remove member"
                >
                  <Trash2 size={14} />
                </button>
              </div>
              <input
                type="text"
                value={member.name}
                onChange={(e) => {
                  const team = [...draft.team];
                  team[idx] = { ...member, name: e.target.value };
                  setDraft({ ...draft, team });
                }}
                placeholder="Name"
                className="w-full border border-hairline bg-paper px-2.5 py-1.5 text-[14px] font-semibold"
              />
              <input
                type="text"
                value={member.role}
                onChange={(e) => {
                  const team = [...draft.team];
                  team[idx] = { ...member, role: e.target.value };
                  setDraft({ ...draft, team });
                }}
                placeholder="Role"
                className="w-full border border-hairline bg-paper px-2.5 py-1.5 font-mono text-[11px]"
              />
              <input
                type="text"
                value={member.image}
                onChange={(e) => {
                  const team = [...draft.team];
                  team[idx] = { ...member, image: e.target.value };
                  setDraft({ ...draft, team });
                }}
                placeholder="Image URL (optional)"
                className="w-full border border-hairline bg-paper px-2.5 py-1.5 font-mono text-[11px]"
              />
              <textarea
                rows={3}
                value={member.bio}
                onChange={(e) => {
                  const team = [...draft.team];
                  team[idx] = { ...member, bio: e.target.value };
                  setDraft({ ...draft, team });
                }}
                placeholder="Bio"
                className="w-full border border-hairline bg-paper px-2.5 py-1.5 text-[12.5px]"
              />
            </div>
          ))}
        </div>
      </div>
    </form>
  );
};
