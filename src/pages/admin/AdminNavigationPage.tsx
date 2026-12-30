import React, { useState } from 'react';
import { Loader2, Plus, Save, Trash2 } from 'lucide-react';
import { useCms, useLoadedContent } from '../../context/CmsContext';
import type { NavigationContent, NavLinkItem, PageLabelsContent } from '../../types/cms';

export const AdminNavigationPage: React.FC = () => {
  const content = useLoadedContent();
  const { updateNavigation, updatePageLabels, showToast } = useCms();

  const [nav, setNav] = useState<NavigationContent>(() => structuredClone(content.navigation));
  const [modal, setModal] = useState<PageLabelsContent['demoModal']>(() =>
    structuredClone(content.pageLabels.demoModal)
  );
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const [navOk, lblOk] = await Promise.all([
        updateNavigation(nav),
        updatePageLabels({ ...content.pageLabels, demoModal: modal }),
      ]);
      if (navOk && lblOk) showToast('Navigation, logo & Demo Modal saved to database.', 'success');
    } finally {
      setSaving(false);
    }
  };

  const renderLinkEditor = (
    title: string,
    links: NavLinkItem[],
    onChange: (next: NavLinkItem[]) => void
  ) => (
    <div className="space-y-3 border-t border-hairline pt-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-oxblood">
          {title} ({links.length})
        </span>
        <button
          type="button"
          onClick={() => onChange([...links, { label: 'New Link', path: '/' }])}
          className="inline-flex items-center gap-1 border border-hairline bg-ivory px-3 py-1 font-mono text-[10px] font-semibold uppercase text-oxblood"
        >
          <Plus size={12} />
          <span>Add</span>
        </button>
      </div>
      <div className="space-y-2">
        {links.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <input
              type="text"
              value={item.label}
              onChange={(e) => {
                const next = [...links];
                next[idx] = { ...item, label: e.target.value };
                onChange(next);
              }}
              placeholder="Label"
              className="flex-1 border border-hairline bg-ivory px-3 py-2 text-[13.5px]"
            />
            <input
              type="text"
              value={item.path}
              onChange={(e) => {
                const next = [...links];
                next[idx] = { ...item, path: e.target.value };
                onChange(next);
              }}
              placeholder="/path"
              className="w-40 border border-hairline bg-ivory px-3 py-2 font-mono text-[12.5px]"
            />
            <button
              type="button"
              onClick={() => onChange(links.filter((_, i) => i !== idx))}
              className="text-ink-muted hover:text-oxblood"
              aria-label="Remove link"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <form onSubmit={(e) => void handleSave(e)} className="max-w-4xl space-y-6">
      <div className="border border-hairline bg-paper p-6 md:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oxblood">
              Site Chrome Editor
            </div>
            <h2 className="mt-1 font-display text-[30px] font-semibold leading-none text-ink">
              Logo, Menus &amp; Buttons
            </h2>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-oxblood px-6 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-white hover:bg-oxblood-deep disabled:opacity-60"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            <span>Save Navigation</span>
          </button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Logo Image URL
              </label>
              <input
                type="text"
                value={nav.logoUrl}
                onChange={(e) => setNav({ ...nav, logoUrl: e.target.value })}
                className="w-full border border-hairline bg-ivory px-3 py-2 font-mono text-[12.5px]"
              />
            </div>
            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Logo Alt Text
              </label>
              <input
                type="text"
                value={nav.logoAlt}
                onChange={(e) => setNav({ ...nav, logoAlt: e.target.value })}
                className="w-full border border-hairline bg-ivory px-3 py-2 text-[13.5px]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Admin Link Label
              </label>
              <input
                type="text"
                value={nav.adminLinkLabel}
                onChange={(e) => setNav({ ...nav, adminLinkLabel: e.target.value })}
                className="w-full border border-hairline bg-ivory px-3 py-2 text-[13.5px]"
              />
            </div>
            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Header CTA Button
              </label>
              <input
                type="text"
                value={nav.bookDemoCta}
                onChange={(e) => setNav({ ...nav, bookDemoCta: e.target.value })}
                className="w-full border border-hairline bg-ivory px-3 py-2 text-[13.5px]"
              />
            </div>
            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Mobile Drawer CTA
              </label>
              <input
                type="text"
                value={nav.mobileBookDemoCta}
                onChange={(e) => setNav({ ...nav, mobileBookDemoCta: e.target.value })}
                className="w-full border border-hairline bg-ivory px-3 py-2 text-[13.5px]"
              />
            </div>
          </div>

          {renderLinkEditor('Header Navigation Links', nav.headerLinks, (headerLinks) =>
            setNav({ ...nav, headerLinks })
          )}
          {renderLinkEditor('Mobile Extra Links', nav.mobileExtraLinks, (mobileExtraLinks) =>
            setNav({ ...nav, mobileExtraLinks })
          )}
          {renderLinkEditor('Footer Links', nav.footerLinks, (footerLinks) =>
            setNav({ ...nav, footerLinks })
          )}
        </div>
      </div>

      {/* Demo Modal Copy */}
      <div className="border border-hairline bg-paper p-6 md:p-8">
        <div className="mb-5 border-b border-hairline pb-3">
          <h3 className="font-display text-[26px] font-semibold text-ink">Demo Modal Labels</h3>
          <p className="text-[13px] text-ink-muted">
            Every label, placeholder, and confirmation string shown in the Book Demo popup.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {(Object.keys(modal) as Array<keyof typeof modal>).map((key) => (
            <div key={key}>
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                {key}
              </label>
              <input
                type="text"
                value={modal[key]}
                onChange={(e) => setModal({ ...modal, [key]: e.target.value })}
                className="w-full border border-hairline bg-ivory px-3 py-2 text-[13px]"
              />
            </div>
          ))}
        </div>
      </div>
    </form>
  );
};
