import React, { useState } from 'react';
import { Loader2, Plus, Save, Trash2 } from 'lucide-react';
import { useCms, useLoadedContent } from '../../context/CmsContext';
import type { HomeExtrasContent } from '../../types/cms';

type TabId = 'mosaic' | 'mobile' | 'binder' | 'workflow' | 'why' | 'pricing' | 'reviews';

export const AdminHomeSectionsPage: React.FC = () => {
  const content = useLoadedContent();
  const { updateHomeExtras, showToast } = useCms();
  const [draft, setDraft] = useState<HomeExtrasContent>(() =>
    structuredClone(content.homeExtras)
  );
  const [tab, setTab] = useState<TabId>('mosaic');
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const ok = await updateHomeExtras(draft);
      if (ok) showToast('Homepage sections saved to database.', 'success');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={(e) => void handleSave(e)} className="max-w-5xl space-y-6">
      <div className="border border-hairline bg-paper p-6 md:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oxblood">
              Homepage Content Editor
            </div>
            <h2 className="mt-1 font-display text-[30px] font-semibold leading-none text-ink">
              Mosaic, Cards, Workflow &amp; Reviews
            </h2>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-oxblood px-6 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-white hover:bg-oxblood-deep disabled:opacity-60"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            <span>Save Sections</span>
          </button>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {(
            [
              ['mosaic', 'Mosaic & Bill'],
              ['mobile', 'Mobile Cards'],
              ['binder', '3 Binder Sheets'],
              ['workflow', 'Sample Card & Flow'],
              ['why', 'Why 4 Cards'],
              ['pricing', 'Pricing Labels'],
              ['reviews', 'Testimonials'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`border px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                tab === id
                  ? 'border-oxblood bg-oxblood text-white'
                  : 'border-hairline bg-ivory text-ink-muted hover:border-oxblood'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === 'mosaic' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                value={draft.mosaic.leftImage}
                onChange={(e) =>
                  setDraft({ ...draft, mosaic: { ...draft.mosaic, leftImage: e.target.value } })
                }
                placeholder="Left image URL"
                className="border border-hairline bg-ivory px-3 py-2 font-mono text-[12px]"
              />
              <input
                type="text"
                value={draft.mosaic.leftCaption}
                onChange={(e) =>
                  setDraft({ ...draft, mosaic: { ...draft.mosaic, leftCaption: e.target.value } })
                }
                placeholder="Left caption"
                className="border border-hairline bg-ivory px-3 py-2 text-[13px]"
              />
              <input
                type="text"
                value={draft.mosaic.middleImage}
                onChange={(e) =>
                  setDraft({ ...draft, mosaic: { ...draft.mosaic, middleImage: e.target.value } })
                }
                placeholder="Middle image URL"
                className="border border-hairline bg-ivory px-3 py-2 font-mono text-[12px]"
              />
              <input
                type="text"
                value={draft.mosaic.middleCaption}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    mosaic: { ...draft.mosaic, middleCaption: e.target.value },
                  })
                }
                placeholder="Middle caption"
                className="border border-hairline bg-ivory px-3 py-2 text-[13px]"
              />
              <input
                type="text"
                value={draft.mosaic.queueEyebrow}
                onChange={(e) =>
                  setDraft({ ...draft, mosaic: { ...draft.mosaic, queueEyebrow: e.target.value } })
                }
                placeholder="Queue eyebrow"
                className="border border-hairline bg-ivory px-3 py-2 text-[13px]"
              />
              <input
                type="text"
                value={draft.mosaic.queueValue}
                onChange={(e) =>
                  setDraft({ ...draft, mosaic: { ...draft.mosaic, queueValue: e.target.value } })
                }
                placeholder="Queue value"
                className="border border-hairline bg-ivory px-3 py-2 font-mono text-[13px]"
              />
            </div>

            <div className="border-t border-hairline pt-4">
              <div className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-oxblood">
                Queue Rows
              </div>
              <div className="space-y-2">
                {draft.mosaic.queueRows.map((row, idx) => (
                  <div key={idx} className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={row.code}
                      onChange={(e) => {
                        const queueRows = [...draft.mosaic.queueRows];
                        queueRows[idx] = { ...row, code: e.target.value };
                        setDraft({ ...draft, mosaic: { ...draft.mosaic, queueRows } });
                      }}
                      className="border border-hairline bg-ivory px-3 py-1.5 font-mono text-[12px]"
                    />
                    <input
                      type="text"
                      value={row.stage}
                      onChange={(e) => {
                        const queueRows = [...draft.mosaic.queueRows];
                        queueRows[idx] = { ...row, stage: e.target.value };
                        setDraft({ ...draft, mosaic: { ...draft.mosaic, queueRows } });
                      }}
                      className="border border-hairline bg-ivory px-3 py-1.5 text-[13px]"
                    />
                    <select
                      value={row.tone}
                      onChange={(e) => {
                        const queueRows = [...draft.mosaic.queueRows];
                        queueRows[idx] = {
                          ...row,
                          tone: e.target.value as 'brass' | 'emerald' | 'ivory',
                        };
                        setDraft({ ...draft, mosaic: { ...draft.mosaic, queueRows } });
                      }}
                      className="border border-hairline bg-ivory px-3 py-1.5 font-mono text-[12px]"
                    >
                      <option value="brass">Brass</option>
                      <option value="emerald">Emerald</option>
                      <option value="ivory">Ivory</option>
                    </select>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-hairline pt-4">
              <div className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-oxblood">
                Sample Bill Card Lines
              </div>
              <div className="space-y-2">
                {draft.mosaic.billLines.map((line, idx) => (
                  <div key={idx} className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={line.label}
                      onChange={(e) => {
                        const billLines = [...draft.mosaic.billLines];
                        billLines[idx] = { ...line, label: e.target.value };
                        setDraft({ ...draft, mosaic: { ...draft.mosaic, billLines } });
                      }}
                      className="border border-hairline bg-ivory px-3 py-1.5 text-[13px]"
                    />
                    <input
                      type="text"
                      value={line.amount}
                      onChange={(e) => {
                        const billLines = [...draft.mosaic.billLines];
                        billLines[idx] = { ...line, amount: e.target.value };
                        setDraft({ ...draft, mosaic: { ...draft.mosaic, billLines } });
                      }}
                      className="border border-hairline bg-ivory px-3 py-1.5 font-mono text-[12.5px]"
                    />
                    <select
                      value={line.tone}
                      onChange={(e) => {
                        const billLines = [...draft.mosaic.billLines];
                        billLines[idx] = {
                          ...line,
                          tone: e.target.value as 'default' | 'positive' | 'total',
                        };
                        setDraft({ ...draft, mosaic: { ...draft.mosaic, billLines } });
                      }}
                      className="border border-hairline bg-ivory px-3 py-1.5 font-mono text-[12px]"
                    >
                      <option value="default">Default</option>
                      <option value="positive">Positive</option>
                      <option value="total">Total</option>
                    </select>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'mobile' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={draft.mobileCarouselTitle}
                onChange={(e) => setDraft({ ...draft, mobileCarouselTitle: e.target.value })}
                className="border border-hairline bg-ivory px-3 py-2 text-[13.5px]"
              />
              <input
                type="text"
                value={draft.mobileCarouselHint}
                onChange={(e) => setDraft({ ...draft, mobileCarouselHint: e.target.value })}
                className="border border-hairline bg-ivory px-3 py-2 text-[13.5px]"
              />
            </div>
            {draft.mobileCards.map((card, idx) => (
              <div key={idx} className="grid grid-cols-1 gap-2 border border-hairline bg-ivory p-4 sm:grid-cols-2">
                <input
                  type="text"
                  value={card.eyebrow}
                  onChange={(e) => {
                    const mobileCards = [...draft.mobileCards];
                    mobileCards[idx] = { ...card, eyebrow: e.target.value };
                    setDraft({ ...draft, mobileCards });
                  }}
                  className="border border-hairline bg-paper px-2.5 py-1.5 font-mono text-[11px]"
                />
                <input
                  type="text"
                  value={card.tag}
                  onChange={(e) => {
                    const mobileCards = [...draft.mobileCards];
                    mobileCards[idx] = { ...card, tag: e.target.value };
                    setDraft({ ...draft, mobileCards });
                  }}
                  className="border border-hairline bg-paper px-2.5 py-1.5 font-mono text-[11px]"
                />
                <input
                  type="text"
                  value={card.title}
                  onChange={(e) => {
                    const mobileCards = [...draft.mobileCards];
                    mobileCards[idx] = { ...card, title: e.target.value };
                    setDraft({ ...draft, mobileCards });
                  }}
                  className="border border-hairline bg-paper px-2.5 py-1.5 text-[14px] font-semibold"
                />
                <input
                  type="text"
                  value={card.subtitle}
                  onChange={(e) => {
                    const mobileCards = [...draft.mobileCards];
                    mobileCards[idx] = { ...card, subtitle: e.target.value };
                    setDraft({ ...draft, mobileCards });
                  }}
                  className="border border-hairline bg-paper px-2.5 py-1.5 font-mono text-[12px]"
                />
                <input
                  type="text"
                  value={card.footer}
                  onChange={(e) => {
                    const mobileCards = [...draft.mobileCards];
                    mobileCards[idx] = { ...card, footer: e.target.value };
                    setDraft({ ...draft, mobileCards });
                  }}
                  className="border border-hairline bg-paper px-2.5 py-1.5 text-[12.5px] sm:col-span-2"
                />
              </div>
            ))}
          </div>
        )}

        {tab === 'binder' && (
          <div className="space-y-5">
            {draft.binderPages.map((bp, idx) => (
              <div key={idx} className="space-y-3 border border-hairline bg-ivory p-4">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-oxblood">
                  Sheet 0{idx + 1} · {bp.tabLabel}
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <input
                    type="text"
                    value={bp.tabLabel}
                    onChange={(e) => {
                      const binderPages = [...draft.binderPages];
                      binderPages[idx] = { ...bp, tabLabel: e.target.value };
                      setDraft({ ...draft, binderPages });
                    }}
                    placeholder="Tab label"
                    className="border border-hairline bg-paper px-2.5 py-1.5 text-[13px]"
                  />
                  <input
                    type="text"
                    value={bp.title}
                    onChange={(e) => {
                      const binderPages = [...draft.binderPages];
                      binderPages[idx] = { ...bp, title: e.target.value };
                      setDraft({ ...draft, binderPages });
                    }}
                    placeholder="Title"
                    className="border border-hairline bg-paper px-2.5 py-1.5 text-[13px] font-semibold"
                  />
                  <input
                    type="text"
                    value={bp.italicAccent}
                    onChange={(e) => {
                      const binderPages = [...draft.binderPages];
                      binderPages[idx] = { ...bp, italicAccent: e.target.value };
                      setDraft({ ...draft, binderPages });
                    }}
                    placeholder="Italic accent"
                    className="border border-hairline bg-paper px-2.5 py-1.5 text-[13px]"
                  />
                </div>
                <textarea
                  rows={2}
                  value={bp.summary}
                  onChange={(e) => {
                    const binderPages = [...draft.binderPages];
                    binderPages[idx] = { ...bp, summary: e.target.value };
                    setDraft({ ...draft, binderPages });
                  }}
                  className="w-full border border-hairline bg-paper px-2.5 py-1.5 text-[13px]"
                />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    value={bp.image}
                    onChange={(e) => {
                      const binderPages = [...draft.binderPages];
                      binderPages[idx] = { ...bp, image: e.target.value };
                      setDraft({ ...draft, binderPages });
                    }}
                    placeholder="Image URL"
                    className="border border-hairline bg-paper px-2.5 py-1.5 font-mono text-[12px]"
                  />
                  <input
                    type="text"
                    value={bp.caption}
                    onChange={(e) => {
                      const binderPages = [...draft.binderPages];
                      binderPages[idx] = { ...bp, caption: e.target.value };
                      setDraft({ ...draft, binderPages });
                    }}
                    placeholder="Image caption"
                    className="border border-hairline bg-paper px-2.5 py-1.5 text-[12.5px]"
                  />
                </div>
                <textarea
                  rows={3}
                  value={bp.bullets.join('\n')}
                  onChange={(e) => {
                    const binderPages = [...draft.binderPages];
                    binderPages[idx] = {
                      ...bp,
                      bullets: e.target.value.split('\n').filter((x) => x.trim().length > 0),
                    };
                    setDraft({ ...draft, binderPages });
                  }}
                  placeholder="Bullet points (one per line)"
                  className="w-full border border-hairline bg-paper px-2.5 py-1.5 text-[12.5px]"
                />
              </div>
            ))}
          </div>
        )}

        {tab === 'workflow' && (
          <div className="space-y-5">
            <div className="space-y-3 border border-hairline bg-ivory p-4">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-oxblood">
                Sample Customer Card
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={draft.sampleCard.customerTitle}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      sampleCard: { ...draft.sampleCard, customerTitle: e.target.value },
                    })
                  }
                  className="border border-hairline bg-paper px-3 py-2 text-[13.5px] font-semibold"
                />
                <input
                  type="text"
                  value={draft.sampleCard.customerHighlight}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      sampleCard: { ...draft.sampleCard, customerHighlight: e.target.value },
                    })
                  }
                  className="border border-hairline bg-paper px-3 py-2 text-[13.5px]"
                />
                <input
                  type="text"
                  value={draft.sampleCard.note}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      sampleCard: { ...draft.sampleCard, note: e.target.value },
                    })
                  }
                  className="border border-hairline bg-paper px-3 py-2 text-[13px] sm:col-span-2"
                />
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {draft.sampleCard.measurements.map((m, idx) => (
                  <div key={idx} className="flex gap-1">
                    <input
                      type="text"
                      value={m.label}
                      onChange={(e) => {
                        const measurements = [...draft.sampleCard.measurements];
                        measurements[idx] = { ...m, label: e.target.value };
                        setDraft({ ...draft, sampleCard: { ...draft.sampleCard, measurements } });
                      }}
                      className="w-1/2 border border-hairline bg-paper px-2 py-1 text-[12px]"
                    />
                    <input
                      type="text"
                      value={m.value}
                      onChange={(e) => {
                        const measurements = [...draft.sampleCard.measurements];
                        measurements[idx] = { ...m, value: e.target.value };
                        setDraft({ ...draft, sampleCard: { ...draft.sampleCard, measurements } });
                      }}
                      className="w-1/2 border border-hairline bg-paper px-2 py-1 font-mono text-[12px]"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {draft.workflowStages.map((st, idx) => (
                <div key={idx} className="space-y-2 border border-hairline bg-ivory p-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold text-oxblood">
                      {st.index}
                    </span>
                    <input
                      type="text"
                      value={st.title}
                      onChange={(e) => {
                        const workflowStages = [...draft.workflowStages];
                        workflowStages[idx] = { ...st, title: e.target.value };
                        setDraft({ ...draft, workflowStages });
                      }}
                      className="flex-1 border border-hairline bg-paper px-3 py-1.5 text-[14px] font-semibold"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={st.detail}
                    onChange={(e) => {
                      const workflowStages = [...draft.workflowStages];
                      workflowStages[idx] = { ...st, detail: e.target.value };
                      setDraft({ ...draft, workflowStages });
                    }}
                    className="w-full border border-hairline bg-paper px-3 py-1.5 text-[13px]"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'why' && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {draft.whyCards.map((card, idx) => (
              <div key={idx} className="space-y-2 border border-hairline bg-ivory p-4">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={card.num}
                    onChange={(e) => {
                      const whyCards = [...draft.whyCards];
                      whyCards[idx] = { ...card, num: e.target.value };
                      setDraft({ ...draft, whyCards });
                    }}
                    className="border border-hairline bg-paper px-2.5 py-1.5 font-mono text-[11px] text-oxblood"
                  />
                  <input
                    type="text"
                    value={card.icon}
                    onChange={(e) => {
                      const whyCards = [...draft.whyCards];
                      whyCards[idx] = { ...card, icon: e.target.value };
                      setDraft({ ...draft, whyCards });
                    }}
                    className="border border-hairline bg-paper px-2.5 py-1.5 font-mono text-[11px]"
                  />
                </div>
                <input
                  type="text"
                  value={card.title}
                  onChange={(e) => {
                    const whyCards = [...draft.whyCards];
                    whyCards[idx] = { ...card, title: e.target.value };
                    setDraft({ ...draft, whyCards });
                  }}
                  className="w-full border border-hairline bg-paper px-2.5 py-1.5 text-[14px] font-semibold"
                />
                <textarea
                  rows={2}
                  value={card.body}
                  onChange={(e) => {
                    const whyCards = [...draft.whyCards];
                    whyCards[idx] = { ...card, body: e.target.value };
                    setDraft({ ...draft, whyCards });
                  }}
                  className="w-full border border-hairline bg-paper px-2.5 py-1.5 text-[13px]"
                />
              </div>
            ))}
          </div>
        )}

        {tab === 'pricing' && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {(
              [
                'pricingEyebrow',
                'pricingTitlePrefix',
                'pricingTitleHighlight',
                'monthlyLabel',
                'yearlyLabel',
                'popularBadge',
                'ctaPrefix',
              ] as const
            ).map((k) => (
              <div key={k}>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                  {k}
                </label>
                <input
                  type="text"
                  value={draft[k]}
                  onChange={(e) => setDraft({ ...draft, [k]: e.target.value })}
                  className="w-full border border-hairline bg-ivory px-3 py-2 text-[13.5px]"
                />
              </div>
            ))}
          </div>
        )}

        {tab === 'reviews' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  setDraft({
                    ...draft,
                    testimonials: [
                      ...draft.testimonials,
                      { quote: 'Share review quote.', author: 'Master Tailor', house: 'City' },
                    ],
                  })
                }
                className="inline-flex items-center gap-1.5 border border-hairline bg-ivory px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-oxblood"
              >
                <Plus size={13} />
                <span>Add Review</span>
              </button>
            </div>
            {draft.testimonials.map((t, idx) => (
              <div key={idx} className="space-y-2 border border-hairline bg-ivory p-4">
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        testimonials: draft.testimonials.filter((_, i) => i !== idx),
                      })
                    }
                    className="text-ink-muted hover:text-oxblood"
                    aria-label="Remove review"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={t.quote}
                  onChange={(e) => {
                    const testimonials = [...draft.testimonials];
                    testimonials[idx] = { ...t, quote: e.target.value };
                    setDraft({ ...draft, testimonials });
                  }}
                  className="w-full border border-hairline bg-paper px-3 py-2 text-[13.5px]"
                />
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <input
                    type="text"
                    value={t.author}
                    onChange={(e) => {
                      const testimonials = [...draft.testimonials];
                      testimonials[idx] = { ...t, author: e.target.value };
                      setDraft({ ...draft, testimonials });
                    }}
                    placeholder="Author"
                    className="border border-hairline bg-paper px-3 py-1.5 text-[13px] font-semibold"
                  />
                  <input
                    type="text"
                    value={t.house}
                    onChange={(e) => {
                      const testimonials = [...draft.testimonials];
                      testimonials[idx] = { ...t, house: e.target.value };
                      setDraft({ ...draft, testimonials });
                    }}
                    placeholder="Shop & city"
                    className="border border-hairline bg-paper px-3 py-1.5 font-mono text-[12px]"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </form>
  );
};
