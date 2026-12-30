import React, { useState } from 'react';
import { Loader2, Plus, Save, Trash2 } from 'lucide-react';
import { useCms, useLoadedContent } from '../../context/CmsContext';
import type { PageLabelsContent, ProductContent } from '../../types/cms';

export const AdminProductPage: React.FC = () => {
  const content = useLoadedContent();
  const { updateProduct, updatePageLabels, showToast } = useCms();
  const [draft, setDraft] = useState<ProductContent>(() => structuredClone(content.product));
  const [labels, setLabels] = useState<PageLabelsContent['product']>(() =>
    structuredClone(content.pageLabels.product)
  );
  const [tab, setTab] = useState<'overview' | 'modules' | 'specs' | 'pricing' | 'labels'>('overview');
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const [prodOk, lblOk] = await Promise.all([
        updateProduct(draft),
        updatePageLabels({ ...content.pageLabels, product: labels }),
      ]);
      if (prodOk && lblOk) {
        showToast('Product page, modules, specs & pricing saved to database.', 'success');
      }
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
              Product &amp; Pricing Editor
            </div>
            <h2 className="mt-1 font-display text-[30px] font-semibold leading-none text-ink">
              Features, Specs, Pricing &amp; Labels
            </h2>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-oxblood px-6 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-white hover:bg-oxblood-deep disabled:opacity-60"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            <span>Save Product</span>
          </button>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {(
            [
              ['overview', 'Overview & Highlights'],
              ['modules', 'Modules'],
              ['specs', 'Specs Table'],
              ['pricing', 'Pricing Plans'],
              ['labels', 'Section Labels'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`border px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                tab === key
                  ? 'border-oxblood bg-oxblood text-white'
                  : 'border-hairline bg-ivory text-ink-muted hover:border-oxblood'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === 'overview' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                  Badge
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
                  Page Title
                </label>
                <input
                  type="text"
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  className="w-full border border-hairline bg-ivory px-3.5 py-2.5 text-[14px] text-ink focus:border-oxblood focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Overview Summary
              </label>
              <textarea
                rows={3}
                value={draft.overview}
                onChange={(e) => setDraft({ ...draft, overview: e.target.value })}
                className="w-full border border-hairline bg-ivory px-3.5 py-2.5 text-[14px] text-ink focus:border-oxblood focus:outline-none"
              />
            </div>

            <div className="space-y-3 border-t border-hairline pt-4">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-oxblood">
                Key Highlights ({draft.architectureHighlights.length})
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {draft.architectureHighlights.map((h, idx) => (
                  <div key={idx} className="space-y-2 border border-hairline bg-ivory p-4">
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={h.subtitle}
                        onChange={(e) => {
                          const list = [...draft.architectureHighlights];
                          list[idx] = { ...h, subtitle: e.target.value };
                          setDraft({ ...draft, architectureHighlights: list });
                        }}
                        placeholder="Subtitle"
                        className="border border-hairline bg-paper px-2.5 py-1.5 font-mono text-[11px] focus:border-oxblood focus:outline-none"
                      />
                      <input
                        type="text"
                        value={h.icon}
                        onChange={(e) => {
                          const list = [...draft.architectureHighlights];
                          list[idx] = { ...h, icon: e.target.value };
                          setDraft({ ...draft, architectureHighlights: list });
                        }}
                        placeholder="Icon name"
                        className="border border-hairline bg-paper px-2.5 py-1.5 font-mono text-[11px] focus:border-oxblood focus:outline-none"
                      />
                    </div>
                    <input
                      type="text"
                      value={h.title}
                      onChange={(e) => {
                        const list = [...draft.architectureHighlights];
                        list[idx] = { ...h, title: e.target.value };
                        setDraft({ ...draft, architectureHighlights: list });
                      }}
                      className="w-full border border-hairline bg-paper px-2.5 py-1.5 text-[14px] font-semibold focus:border-oxblood focus:outline-none"
                    />
                    <textarea
                      rows={2}
                      value={h.description}
                      onChange={(e) => {
                        const list = [...draft.architectureHighlights];
                        list[idx] = { ...h, description: e.target.value };
                        setDraft({ ...draft, architectureHighlights: list });
                      }}
                      className="w-full border border-hairline bg-paper px-2.5 py-1.5 text-[13px] focus:border-oxblood focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'modules' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  setDraft({
                    ...draft,
                    modules: [
                      ...draft.modules,
                      {
                        id: `mod_${Date.now()}`,
                        title: 'New Feature',
                        tag: 'Daily Use',
                        summary: 'Describe how this helps tailors.',
                        icon: 'check_circle',
                        keyFeatures: ['Simple to use'],
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1.5 border border-hairline bg-ivory px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-oxblood"
              >
                <Plus size={13} />
                <span>Add Module</span>
              </button>
            </div>
            {draft.modules.map((mod, idx) => (
              <div key={mod.id} className="space-y-3 border border-hairline bg-ivory p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-oxblood">
                    Module 0{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        modules: draft.modules.filter((_, i) => i !== idx),
                      })
                    }
                    className="text-ink-muted hover:text-oxblood"
                    aria-label="Remove module"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <input
                    type="text"
                    value={mod.title}
                    onChange={(e) => {
                      const list = [...draft.modules];
                      list[idx] = { ...mod, title: e.target.value };
                      setDraft({ ...draft, modules: list });
                    }}
                    placeholder="Title"
                    className="border border-hairline bg-paper px-3 py-2 text-[14px] font-semibold sm:col-span-2 focus:border-oxblood focus:outline-none"
                  />
                  <input
                    type="text"
                    value={mod.tag}
                    onChange={(e) => {
                      const list = [...draft.modules];
                      list[idx] = { ...mod, tag: e.target.value };
                      setDraft({ ...draft, modules: list });
                    }}
                    placeholder="Tag"
                    className="border border-hairline bg-paper px-3 py-2 font-mono text-[12px] focus:border-oxblood focus:outline-none"
                  />
                </div>
                <input
                  type="text"
                  value={mod.icon}
                  onChange={(e) => {
                    const list = [...draft.modules];
                    list[idx] = { ...mod, icon: e.target.value };
                    setDraft({ ...draft, modules: list });
                  }}
                  placeholder="Icon name (e.g. wifi_off, print, straighten)"
                  className="w-full border border-hairline bg-paper px-3 py-1.5 font-mono text-[12px] focus:border-oxblood focus:outline-none"
                />
                <textarea
                  rows={2}
                  value={mod.summary}
                  onChange={(e) => {
                    const list = [...draft.modules];
                    list[idx] = { ...mod, summary: e.target.value };
                    setDraft({ ...draft, modules: list });
                  }}
                  className="w-full border border-hairline bg-paper px-3 py-2 text-[13px] focus:border-oxblood focus:outline-none"
                />
                <div>
                  <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    Key Features (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={mod.keyFeatures.join('\n')}
                    onChange={(e) => {
                      const list = [...draft.modules];
                      list[idx] = {
                        ...mod,
                        keyFeatures: e.target.value.split('\n').filter((x) => x.trim().length > 0),
                      };
                      setDraft({ ...draft, modules: list });
                    }}
                    className="w-full border border-hairline bg-paper px-3 py-2 text-[13px] focus:border-oxblood focus:outline-none"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'specs' && (
          <div className="space-y-3">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  setDraft({
                    ...draft,
                    technicalSpecs: [
                      ...draft.technicalSpecs,
                      { category: 'Topic', title: 'What you get', details: 'Simple details' },
                    ],
                  })
                }
                className="inline-flex items-center gap-1.5 border border-hairline bg-ivory px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-oxblood"
              >
                <Plus size={13} />
                <span>Add Row</span>
              </button>
            </div>
            {draft.technicalSpecs.map((spec, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 gap-2 border border-hairline bg-ivory p-4 sm:grid-cols-12"
              >
                <input
                  type="text"
                  value={spec.category}
                  onChange={(e) => {
                    const list = [...draft.technicalSpecs];
                    list[idx] = { ...spec, category: e.target.value };
                    setDraft({ ...draft, technicalSpecs: list });
                  }}
                  className="border border-hairline bg-paper px-2.5 py-2 font-mono text-[12px] sm:col-span-3 focus:border-oxblood focus:outline-none"
                />
                <input
                  type="text"
                  value={spec.title}
                  onChange={(e) => {
                    const list = [...draft.technicalSpecs];
                    list[idx] = { ...spec, title: e.target.value };
                    setDraft({ ...draft, technicalSpecs: list });
                  }}
                  className="border border-hairline bg-paper px-2.5 py-2 text-[13px] font-semibold sm:col-span-3 focus:border-oxblood focus:outline-none"
                />
                <input
                  type="text"
                  value={spec.details}
                  onChange={(e) => {
                    const list = [...draft.technicalSpecs];
                    list[idx] = { ...spec, details: e.target.value };
                    setDraft({ ...draft, technicalSpecs: list });
                  }}
                  className="border border-hairline bg-paper px-2.5 py-2 text-[13px] sm:col-span-5 focus:border-oxblood focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      technicalSpecs: draft.technicalSpecs.filter((_, i) => i !== idx),
                    })
                  }
                  className="flex items-center justify-center text-ink-muted hover:text-oxblood sm:col-span-1"
                  aria-label="Remove spec row"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === 'pricing' && (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {draft.pricingTiers.map((tier, idx) => (
              <div
                key={idx}
                className={`space-y-3 bg-ivory p-5 ${
                  tier.isPopular ? 'border-2 border-oxblood' : 'border border-hairline'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={tier.tag}
                    onChange={(e) => {
                      const list = [...draft.pricingTiers];
                      list[idx] = { ...tier, tag: e.target.value };
                      setDraft({ ...draft, pricingTiers: list });
                    }}
                    placeholder="Tag"
                    className="w-full border border-hairline bg-paper px-2.5 py-1 font-mono text-[11px] uppercase text-oxblood focus:border-oxblood focus:outline-none"
                  />
                  <label className="flex shrink-0 items-center gap-1 font-mono text-[10px] text-ink-muted">
                    <input
                      type="checkbox"
                      checked={tier.isPopular}
                      onChange={(e) => {
                        const list = [...draft.pricingTiers];
                        list[idx] = { ...tier, isPopular: e.target.checked };
                        setDraft({ ...draft, pricingTiers: list });
                      }}
                    />
                    <span>Popular</span>
                  </label>
                </div>
                <input
                  type="text"
                  value={tier.name}
                  onChange={(e) => {
                    const list = [...draft.pricingTiers];
                    list[idx] = { ...tier, name: e.target.value };
                    setDraft({ ...draft, pricingTiers: list });
                  }}
                  className="w-full border border-hairline bg-paper px-3 py-2 font-display text-[22px] font-semibold text-ink focus:border-oxblood focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="mb-1 block font-mono text-[9px] uppercase tracking-widest text-ink-muted">
                      Monthly
                    </label>
                    <input
                      type="text"
                      value={tier.priceMonthly}
                      onChange={(e) => {
                        const list = [...draft.pricingTiers];
                        list[idx] = { ...tier, priceMonthly: e.target.value };
                        setDraft({ ...draft, pricingTiers: list });
                      }}
                      className="w-full border border-hairline bg-paper px-2.5 py-1.5 font-mono text-[12px] font-semibold text-oxblood focus:border-oxblood focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[9px] uppercase tracking-widest text-ink-muted">
                      Yearly
                    </label>
                    <input
                      type="text"
                      value={tier.priceYearly}
                      onChange={(e) => {
                        const list = [...draft.pricingTiers];
                        list[idx] = { ...tier, priceYearly: e.target.value };
                        setDraft({ ...draft, pricingTiers: list });
                      }}
                      className="w-full border border-hairline bg-paper px-2.5 py-1.5 font-mono text-[12px] font-semibold text-oxblood focus:border-oxblood focus:outline-none"
                    />
                  </div>
                </div>
                <textarea
                  rows={2}
                  value={tier.description}
                  onChange={(e) => {
                    const list = [...draft.pricingTiers];
                    list[idx] = { ...tier, description: e.target.value };
                    setDraft({ ...draft, pricingTiers: list });
                  }}
                  className="w-full border border-hairline bg-paper px-2.5 py-2 text-[12.5px] text-ink-muted focus:border-oxblood focus:outline-none"
                />
                <div>
                  <label className="mb-1 block font-mono text-[9px] uppercase tracking-widest text-ink-muted">
                    Features (one per line)
                  </label>
                  <textarea
                    rows={4}
                    value={tier.features.join('\n')}
                    onChange={(e) => {
                      const list = [...draft.pricingTiers];
                      list[idx] = {
                        ...tier,
                        features: e.target.value.split('\n').filter((x) => x.trim().length > 0),
                      };
                      setDraft({ ...draft, pricingTiers: list });
                    }}
                    className="w-full border border-hairline bg-paper px-2.5 py-2 text-[12.5px] text-ink focus:border-oxblood focus:outline-none"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'labels' && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {(Object.keys(labels) as Array<keyof typeof labels>).map((key) => (
              <div key={key}>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                  {key}
                </label>
                <input
                  type="text"
                  value={labels[key]}
                  onChange={(e) => setLabels({ ...labels, [key]: e.target.value })}
                  className="w-full border border-hairline bg-ivory px-3 py-2 text-[13.5px] text-ink focus:border-oxblood focus:outline-none"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </form>
  );
};
