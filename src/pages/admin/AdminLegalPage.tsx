import React, { useState } from 'react';
import { Loader2, Plus, Save, Trash2 } from 'lucide-react';
import { useCms, useLoadedContent } from '../../context/CmsContext';
import { DEFAULT_SITE_CONTENT } from '../../data/defaultSiteContent';
import type {
  LegalComplianceInfo,
  LegalContent,
  LegalDocument,
  PageLabelsContent,
} from '../../types/cms';

type LegalTab = 'terms' | 'privacy' | 'refundPolicy' | 'compliance';

const DEFAULT_COMPLIANCE: LegalComplianceInfo = DEFAULT_SITE_CONTENT.legal.compliance ?? {
  legalBusinessName: '',
  entityType: '',
  gstin: '',
  registeredAddress: '',
  supportEmail: '',
  supportPhone: '',
  grievanceOfficer: '',
  grievanceEmail: '',
  grievancePhone: '',
  grievanceResponseTime: '',
  governingLaw: 'Laws of India',
  jurisdictionCity: '',
  currency: 'INR (₹)',
  paymentGatewayNote: '',
  refundWindow: '',
  refundTimeline: '',
};

export const AdminLegalPage: React.FC = () => {
  const content = useLoadedContent();
  const { updateLegal, updatePageLabels, showToast } = useCms();

  const [draft, setDraft] = useState<LegalContent>(() => {
    const base = structuredClone(content.legal);
    return {
      ...base,
      refundPolicy:
        base.refundPolicy ?? structuredClone(DEFAULT_SITE_CONTENT.legal.refundPolicy),
      compliance: {
        ...DEFAULT_COMPLIANCE,
        ...(base.compliance ?? {}),
      },
    };
  });

  const [privacyLabels, setPrivacyLabels] = useState<PageLabelsContent['privacy']>(() =>
    structuredClone(content.pageLabels.privacy)
  );
  const [termsLabels, setTermsLabels] = useState<PageLabelsContent['terms']>(() =>
    structuredClone(content.pageLabels.terms)
  );
  const [tab, setTab] = useState<LegalTab>('terms');
  const [saving, setSaving] = useState(false);

  const compliance = draft.compliance ?? DEFAULT_COMPLIANCE;
  const activeDoc: LegalDocument | undefined =
    tab === 'compliance' ? undefined : draft[tab];

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const [legOk, lblOk] = await Promise.all([
        updateLegal(draft),
        updatePageLabels({
          ...content.pageLabels,
          privacy: privacyLabels,
          terms: termsLabels,
        }),
      ]);
      if (legOk && lblOk) {
        showToast('All legal & policy pages saved to database.', 'success');
      }
    } finally {
      setSaving(false);
    }
  };

  const tabs: Array<{ id: LegalTab; label: string }> = [
    { id: 'terms', label: 'Terms' },
    { id: 'privacy', label: 'Privacy' },
    { id: 'refundPolicy', label: 'Refund & Cancel' },
    { id: 'compliance', label: 'Business & Grievance' },
  ];

  const updateDoc = (next: LegalDocument) => {
    if (tab === 'compliance') return;
    setDraft({ ...draft, [tab]: next });
  };

  const updateCompliance = (patch: Partial<LegalComplianceInfo>) => {
    setDraft({
      ...draft,
      compliance: { ...compliance, ...patch },
    });
  };

  return (
    <form onSubmit={(e) => void handleSave(e)} className="max-w-5xl space-y-6">
      <div className="border border-hairline bg-paper p-6 md:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oxblood">
              Legal &amp; Compliance Editor
            </div>
            <h2 className="mt-1 font-display text-[30px] font-semibold leading-none text-ink">
              Terms, Policies &amp; Business Details
            </h2>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-oxblood px-6 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-white hover:bg-oxblood-deep disabled:opacity-60"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            <span>Save Legal Pages</span>
          </button>
        </div>

        <div className="mb-6 flex flex-wrap gap-1 border border-hairline bg-ivory p-1">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-wider transition-colors ${
                tab === item.id
                  ? 'bg-oxblood font-semibold text-white'
                  : 'text-ink-muted hover:text-oxblood'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === 'compliance' ? (
          <div className="space-y-6">
            <p className="text-[13px] leading-relaxed text-ink-muted">
              Update these fields with your real KYC-registered business details before submitting
              your website to Razorpay or any payment gateway. Changes appear across Terms &amp;
              Conditions and the Cancellation &amp; Refund Policy.
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                  Legal Business Name *
                </label>
                <input
                  type="text"
                  value={compliance.legalBusinessName}
                  onChange={(e) => updateCompliance({ legalBusinessName: e.target.value })}
                  placeholder="Exact name matching PAN / GST / Bank"
                  className="w-full border border-hairline bg-ivory px-3 py-2 text-[14px]"
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                  Entity Type
                </label>
                <input
                  type="text"
                  value={compliance.entityType}
                  onChange={(e) => updateCompliance({ entityType: e.target.value })}
                  placeholder="Proprietorship / Pvt Ltd / LLP"
                  className="w-full border border-hairline bg-ivory px-3 py-2 text-[14px]"
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                  GSTIN (Optional)
                </label>
                <input
                  type="text"
                  value={compliance.gstin}
                  onChange={(e) => updateCompliance({ gstin: e.target.value })}
                  placeholder="Leave blank if not GST registered"
                  className="w-full border border-hairline bg-ivory px-3 py-2 font-mono text-[13px]"
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                  Billing Currency
                </label>
                <input
                  type="text"
                  value={compliance.currency}
                  onChange={(e) => updateCompliance({ currency: e.target.value })}
                  className="w-full border border-hairline bg-ivory px-3 py-2 text-[14px]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                  Registered Business Address *
                </label>
                <textarea
                  rows={2}
                  value={compliance.registeredAddress}
                  onChange={(e) => updateCompliance({ registeredAddress: e.target.value })}
                  className="w-full border border-hairline bg-ivory px-3 py-2 text-[14px]"
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                  Support Email *
                </label>
                <input
                  type="email"
                  value={compliance.supportEmail}
                  onChange={(e) => updateCompliance({ supportEmail: e.target.value })}
                  className="w-full border border-hairline bg-ivory px-3 py-2 text-[14px]"
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                  Support Phone *
                </label>
                <input
                  type="text"
                  value={compliance.supportPhone}
                  onChange={(e) => updateCompliance({ supportPhone: e.target.value })}
                  className="w-full border border-hairline bg-ivory px-3 py-2 text-[14px]"
                />
              </div>
            </div>

            <div className="space-y-4 border-t border-hairline pt-5">
              <h3 className="font-display text-[22px] font-semibold text-ink">
                Grievance Officer &amp; Jurisdiction
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    Grievance Officer Name / Desk
                  </label>
                  <input
                    type="text"
                    value={compliance.grievanceOfficer}
                    onChange={(e) => updateCompliance({ grievanceOfficer: e.target.value })}
                    className="w-full border border-hairline bg-ivory px-3 py-2 text-[14px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    Response SLA
                  </label>
                  <input
                    type="text"
                    value={compliance.grievanceResponseTime}
                    onChange={(e) => updateCompliance({ grievanceResponseTime: e.target.value })}
                    className="w-full border border-hairline bg-ivory px-3 py-2 text-[14px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    Grievance Email
                  </label>
                  <input
                    type="email"
                    value={compliance.grievanceEmail}
                    onChange={(e) => updateCompliance({ grievanceEmail: e.target.value })}
                    className="w-full border border-hairline bg-ivory px-3 py-2 text-[14px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    Grievance Phone
                  </label>
                  <input
                    type="text"
                    value={compliance.grievancePhone}
                    onChange={(e) => updateCompliance({ grievancePhone: e.target.value })}
                    className="w-full border border-hairline bg-ivory px-3 py-2 text-[14px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    Governing Law
                  </label>
                  <input
                    type="text"
                    value={compliance.governingLaw}
                    onChange={(e) => updateCompliance({ governingLaw: e.target.value })}
                    className="w-full border border-hairline bg-ivory px-3 py-2 text-[14px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    Jurisdiction City
                  </label>
                  <input
                    type="text"
                    value={compliance.jurisdictionCity}
                    onChange={(e) => updateCompliance({ jurisdictionCity: e.target.value })}
                    className="w-full border border-hairline bg-ivory px-3 py-2 text-[14px]"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4 border-t border-hairline pt-5">
              <h3 className="font-display text-[22px] font-semibold text-ink">
                Payments &amp; Refund Summary Cards
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    Payment Gateway Note
                  </label>
                  <input
                    type="text"
                    value={compliance.paymentGatewayNote}
                    onChange={(e) => updateCompliance({ paymentGatewayNote: e.target.value })}
                    className="w-full border border-hairline bg-ivory px-3 py-2 text-[14px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    Refund Window
                  </label>
                  <input
                    type="text"
                    value={compliance.refundWindow}
                    onChange={(e) => updateCompliance({ refundWindow: e.target.value })}
                    className="w-full border border-hairline bg-ivory px-3 py-2 text-[14px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    Refund Processing Timeline
                  </label>
                  <input
                    type="text"
                    value={compliance.refundTimeline}
                    onChange={(e) => updateCompliance({ refundTimeline: e.target.value })}
                    className="w-full border border-hairline bg-ivory px-3 py-2 text-[14px]"
                  />
                </div>
              </div>
            </div>
          </div>
        ) : (
          activeDoc && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    Document Title
                  </label>
                  <input
                    type="text"
                    value={activeDoc.title}
                    onChange={(e) => updateDoc({ ...activeDoc, title: e.target.value })}
                    className="w-full border border-hairline bg-ivory px-3 py-2 text-[14px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    Last Updated
                  </label>
                  <input
                    type="text"
                    value={activeDoc.lastUpdated}
                    onChange={(e) => updateDoc({ ...activeDoc, lastUpdated: e.target.value })}
                    className="w-full border border-hairline bg-ivory px-3 py-2 text-[14px]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                  Summary
                </label>
                <textarea
                  rows={2}
                  value={activeDoc.summary}
                  onChange={(e) => updateDoc({ ...activeDoc, summary: e.target.value })}
                  className="w-full border border-hairline bg-ivory px-3 py-2 text-[14px]"
                />
              </div>

              <div className="space-y-3 border-t border-hairline pt-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-oxblood">
                    Sections ({activeDoc.sections.length})
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateDoc({
                        ...activeDoc,
                        sections: [
                          ...activeDoc.sections,
                          {
                            sectionNumber: String(activeDoc.sections.length + 1),
                            heading: 'New Section',
                            content: 'Write content here.',
                          },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1.5 border border-hairline bg-ivory px-3 py-1.5 font-mono text-[10px] font-semibold uppercase text-oxblood"
                  >
                    <Plus size={13} />
                    <span>Add Section</span>
                  </button>
                </div>
                {activeDoc.sections.map((sec, idx) => (
                  <div key={idx} className="space-y-2 border border-hairline bg-ivory p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-semibold uppercase text-oxblood">
                        Section {sec.sectionNumber}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateDoc({
                            ...activeDoc,
                            sections: activeDoc.sections.filter((_, i) => i !== idx),
                          })
                        }
                        className="text-ink-muted hover:text-oxblood"
                        aria-label="Remove section"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={sec.heading}
                      onChange={(e) => {
                        const sections = [...activeDoc.sections];
                        sections[idx] = { ...sec, heading: e.target.value };
                        updateDoc({ ...activeDoc, sections });
                      }}
                      className="w-full border border-hairline bg-paper px-3 py-2 text-[14px] font-semibold"
                    />
                    <textarea
                      rows={3}
                      value={sec.content}
                      onChange={(e) => {
                        const sections = [...activeDoc.sections];
                        sections[idx] = { ...sec, content: e.target.value };
                        updateDoc({ ...activeDoc, sections });
                      }}
                      className="w-full border border-hairline bg-paper px-3 py-2 text-[13px]"
                    />
                  </div>
                ))}
              </div>

              {tab === 'privacy' && (
                <div className="space-y-4 border-t border-hairline pt-4">
                  <h3 className="font-display text-[22px] font-semibold text-ink">
                    Privacy Golden Rule &amp; Table
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={privacyLabels.goldenImage}
                      onChange={(e) =>
                        setPrivacyLabels({ ...privacyLabels, goldenImage: e.target.value })
                      }
                      placeholder="Golden rule image URL"
                      className="border border-hairline bg-ivory px-3 py-2 font-mono text-[12px]"
                    />
                    <input
                      type="text"
                      value={privacyLabels.quoteText}
                      onChange={(e) =>
                        setPrivacyLabels({ ...privacyLabels, quoteText: e.target.value })
                      }
                      placeholder="Quote text"
                      className="border border-hairline bg-ivory px-3 py-2 text-[13px]"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={privacyLabels.goldenBody}
                    onChange={(e) =>
                      setPrivacyLabels({ ...privacyLabels, goldenBody: e.target.value })
                    }
                    className="w-full border border-hairline bg-ivory px-3 py-2 text-[13px]"
                  />
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {privacyLabels.pillars.map((p, idx) => (
                      <div key={idx} className="space-y-2 border border-hairline bg-ivory p-3">
                        <input
                          type="text"
                          value={p.title}
                          onChange={(e) => {
                            const pillars = [...privacyLabels.pillars];
                            pillars[idx] = { ...p, title: e.target.value };
                            setPrivacyLabels({ ...privacyLabels, pillars });
                          }}
                          className="w-full border border-hairline bg-paper px-2.5 py-1.5 text-[13px] font-semibold"
                        />
                        <textarea
                          rows={2}
                          value={p.body}
                          onChange={(e) => {
                            const pillars = [...privacyLabels.pillars];
                            pillars[idx] = { ...p, body: e.target.value };
                            setPrivacyLabels({ ...privacyLabels, pillars });
                          }}
                          className="w-full border border-hairline bg-paper px-2.5 py-1.5 text-[12.5px]"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'terms' && (
                <div className="space-y-4 border-t border-hairline pt-4">
                  <h3 className="font-display text-[22px] font-semibold text-ink">
                    Terms Insert, Pledge &amp; Sign-Off Card
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={termsLabels.insertImage}
                      onChange={(e) =>
                        setTermsLabels({ ...termsLabels, insertImage: e.target.value })
                      }
                      placeholder="Insert image URL"
                      className="border border-hairline bg-ivory px-3 py-2 font-mono text-[12px]"
                    />
                    <input
                      type="text"
                      value={termsLabels.insertTitle}
                      onChange={(e) =>
                        setTermsLabels({ ...termsLabels, insertTitle: e.target.value })
                      }
                      placeholder="Insert title"
                      className="border border-hairline bg-ivory px-3 py-2 text-[13px]"
                    />
                    <input
                      type="text"
                      value={termsLabels.pledgeText}
                      onChange={(e) =>
                        setTermsLabels({ ...termsLabels, pledgeText: e.target.value })
                      }
                      placeholder="Pledge quote"
                      className="border border-hairline bg-ivory px-3 py-2 text-[13px] sm:col-span-2"
                    />
                    <input
                      type="text"
                      value={termsLabels.signoffTitle}
                      onChange={(e) =>
                        setTermsLabels({ ...termsLabels, signoffTitle: e.target.value })
                      }
                      placeholder="Sign-off title"
                      className="border border-hairline bg-ivory px-3 py-2 text-[13px]"
                    />
                    <input
                      type="text"
                      value={termsLabels.badgeBottom}
                      onChange={(e) =>
                        setTermsLabels({ ...termsLabels, badgeBottom: e.target.value })
                      }
                      placeholder="Badge bottom text"
                      className="border border-hairline bg-ivory px-3 py-2 font-mono text-[12px]"
                    />
                  </div>
                </div>
              )}
            </div>
          )
        )}
      </div>
    </form>
  );
};
