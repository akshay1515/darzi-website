import React, { useState } from 'react';
import { Loader2, Plus, Save, Trash2 } from 'lucide-react';
import { useCms, useLoadedContent } from '../../context/CmsContext';
import type { ContactContent, PageLabelsContent } from '../../types/cms';

export const AdminContactPage: React.FC = () => {
  const content = useLoadedContent();
  const { updateContact, updatePageLabels, showToast } = useCms();
  const [draft, setDraft] = useState<ContactContent>(() => structuredClone(content.contact));
  const [labels, setLabels] = useState<PageLabelsContent['contact']>(() =>
    structuredClone(content.pageLabels.contact)
  );
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const [cOk, lOk] = await Promise.all([
        updateContact(draft),
        updatePageLabels({ ...content.pageLabels, contact: labels }),
      ]);
      if (cOk && lOk) showToast('Contact details, form labels & FAQs saved.', 'success');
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
              Contact Editor
            </div>
            <h2 className="mt-1 font-display text-[30px] font-semibold leading-none text-ink">
              Details, Form Labels &amp; FAQs
            </h2>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-oxblood px-6 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-white hover:bg-oxblood-deep disabled:opacity-60"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            <span>Save Contact</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Badge
            </label>
            <input
              type="text"
              value={draft.badge}
              onChange={(e) => setDraft({ ...draft, badge: e.target.value })}
              className="w-full border border-hairline bg-ivory px-3 py-2 text-[14px]"
            />
          </div>
          <div>
            <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Office Card Title
            </label>
            <input
              type="text"
              value={labels.officeTitle}
              onChange={(e) => setLabels({ ...labels, officeTitle: e.target.value })}
              className="w-full border border-hairline bg-ivory px-3 py-2 text-[14px]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Subtitle
            </label>
            <textarea
              rows={2}
              value={draft.subtitle}
              onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
              className="w-full border border-hairline bg-ivory px-3 py-2 text-[14px]"
            />
          </div>
          <div>
            <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Email
            </label>
            <input
              type="email"
              value={draft.email}
              onChange={(e) => setDraft({ ...draft, email: e.target.value })}
              className="w-full border border-hairline bg-ivory px-3 py-2 text-[14px]"
            />
          </div>
          <div>
            <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Phone
            </label>
            <input
              type="text"
              value={draft.phone}
              onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
              className="w-full border border-hairline bg-ivory px-3 py-2 font-mono text-[14px]"
            />
          </div>
          <div>
            <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              WhatsApp
            </label>
            <input
              type="text"
              value={draft.whatsapp}
              onChange={(e) => setDraft({ ...draft, whatsapp: e.target.value })}
              className="w-full border border-hairline bg-ivory px-3 py-2 font-mono text-[14px]"
            />
          </div>
          <div>
            <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Hours
            </label>
            <input
              type="text"
              value={draft.hours}
              onChange={(e) => setDraft({ ...draft, hours: e.target.value })}
              className="w-full border border-hairline bg-ivory px-3 py-2 text-[14px]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Office Address
            </label>
            <input
              type="text"
              value={draft.address}
              onChange={(e) => setDraft({ ...draft, address: e.target.value })}
              className="w-full border border-hairline bg-ivory px-3 py-2 text-[14px]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Shop Size Dropdown Options (one per line — shared with Demo Modal)
            </label>
            <textarea
              rows={4}
              value={labels.sizeOptions.join('\n')}
              onChange={(e) =>
                setLabels({
                  ...labels,
                  sizeOptions: e.target.value.split('\n').filter((s) => s.trim().length > 0),
                })
              }
              className="w-full border border-hairline bg-ivory px-3 py-2 text-[13.5px]"
            />
          </div>
        </div>
      </div>

      {/* FAQs */}
      <div className="border border-hairline bg-paper p-6 md:p-8">
        <div className="mb-5 flex items-center justify-between border-b border-hairline pb-3">
          <h3 className="font-display text-[26px] font-semibold text-ink">
            FAQ Entries ({draft.faqs.length})
          </h3>
          <button
            type="button"
            onClick={() =>
              setDraft({
                ...draft,
                faqs: [
                  ...draft.faqs,
                  { category: 'General', question: 'New question', answer: 'Answer here.' },
                ],
              })
            }
            className="inline-flex items-center gap-1.5 border border-hairline bg-ivory px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-oxblood"
          >
            <Plus size={13} />
            <span>Add FAQ</span>
          </button>
        </div>

        <div className="space-y-4">
          {draft.faqs.map((faq, idx) => (
            <div key={idx} className="space-y-2.5 border border-hairline bg-ivory p-4">
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={faq.category}
                  onChange={(e) => {
                    const faqs = [...draft.faqs];
                    faqs[idx] = { ...faq, category: e.target.value };
                    setDraft({ ...draft, faqs });
                  }}
                  className="w-40 border border-hairline bg-paper px-2.5 py-1 font-mono text-[11px] uppercase text-oxblood"
                />
                <button
                  type="button"
                  onClick={() =>
                    setDraft({ ...draft, faqs: draft.faqs.filter((_, i) => i !== idx) })
                  }
                  className="text-ink-muted hover:text-oxblood"
                  aria-label="Remove FAQ"
                >
                  <Trash2 size={15} />
                </button>
              </div>
              <input
                type="text"
                value={faq.question}
                onChange={(e) => {
                  const faqs = [...draft.faqs];
                  faqs[idx] = { ...faq, question: e.target.value };
                  setDraft({ ...draft, faqs });
                }}
                className="w-full border border-hairline bg-paper px-3 py-2 text-[14px] font-semibold"
              />
              <textarea
                rows={2}
                value={faq.answer}
                onChange={(e) => {
                  const faqs = [...draft.faqs];
                  faqs[idx] = { ...faq, answer: e.target.value };
                  setDraft({ ...draft, faqs });
                }}
                className="w-full border border-hairline bg-paper px-3 py-2 text-[13px]"
              />
            </div>
          ))}
        </div>
      </div>
    </form>
  );
};
