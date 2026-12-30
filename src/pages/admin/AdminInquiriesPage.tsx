import React, { useEffect, useMemo, useState } from 'react';
import { Loader2, Mail, Phone, Search, Trash2 } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import type { InquiryStatus, InquiryType } from '../../types/cms';
import {
  INQUIRY_STATUS_META,
  INQUIRY_TYPE_META,
  filterInquiries,
  formatRelativeTime,
} from '../../utils/editorial';

const FILTER_OPTIONS: Array<{ value: InquiryStatus | 'all'; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'new', label: 'New' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'closed', label: 'Closed' },
];

export const AdminInquiriesPage: React.FC = () => {
  const { inquiries, isInquiriesLoading, updateInquiryStatus, deleteInquiry, showToast } = useCms();
  const [statusFilter, setStatusFilter] = useState<InquiryStatus | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<InquiryType | 'all'>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(inquiries[0]?.id ?? '');
  const [noteDraft, setNoteDraft] = useState<string>('');
  const [busy, setBusy] = useState(false);

  const filtered = useMemo(
    () => filterInquiries(inquiries, statusFilter, query, typeFilter),
    [inquiries, statusFilter, query, typeFilter]
  );

  const activeInquiry = filtered.find((x) => x.id === selectedId) ?? filtered[0] ?? null;

  useEffect(() => {
    setNoteDraft(activeInquiry?.adminNotes ?? '');
  }, [activeInquiry?.id, activeInquiry?.adminNotes]);

  const handleSelect = (id: string, currentNotes: string) => {
    setSelectedId(id);
    setNoteDraft(currentNotes);
  };

  const handleStatusChange = async (id: string, nextStatus: InquiryStatus) => {
    setBusy(true);
    try {
      const ok = await updateInquiryStatus(id, nextStatus);
      if (ok) {
        showToast(`Status updated to ${INQUIRY_STATUS_META[nextStatus].label}.`, 'success');
      }
    } finally {
      setBusy(false);
    }
  };

  const handleSaveNotes = async () => {
    if (!activeInquiry) return;
    setBusy(true);
    try {
      const ok = await updateInquiryStatus(activeInquiry.id, activeInquiry.status, noteDraft);
      if (ok) showToast('Notes saved to database.', 'success');
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id: string) => {
    setBusy(true);
    try {
      const ok = await deleteInquiry(id);
      if (ok) showToast('Inquiry deleted.', 'info');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border border-hairline bg-paper p-5 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-2">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setStatusFilter(opt.value)}
                className={`border px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                  statusFilter === opt.value
                    ? 'border-oxblood bg-oxblood text-white'
                    : 'border-hairline bg-ivory text-ink-muted hover:border-oxblood hover:text-oxblood'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <div className="flex gap-1 border-l border-hairline pl-3">
            {(
              [
                { value: 'all', label: 'All Types' },
                { value: 'enquiry', label: 'Enquiries' },
                { value: 'complaint', label: 'Complaints' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setTypeFilter(opt.value)}
                className={`border px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                  typeFilter === opt.value
                    ? 'border-ink bg-ink text-ivory'
                    : 'border-hairline bg-ivory text-ink-muted hover:border-ink hover:text-ink'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search shop, owner, garment..."
            className="w-full border border-hairline bg-ivory py-2 pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-muted/60 focus:border-oxblood focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="border border-hairline bg-ivory xl:col-span-7">
          {isInquiriesLoading && inquiries.length === 0 ? (
            <div className="flex items-center justify-center p-10">
              <Loader2 size={22} className="animate-spin text-oxblood" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-10 text-center text-[14px] text-ink-muted">
              No inquiries match the selected filter.
            </div>
          ) : (
            <div className="divide-y divide-hairline">
              {filtered.map((inq) => {
                const selected = activeInquiry?.id === inq.id;
                const meta = INQUIRY_STATUS_META[inq.status];
                return (
                  <button
                    key={inq.id}
                    type="button"
                    onClick={() => handleSelect(inq.id, inq.adminNotes)}
                    className={`flex w-full items-start justify-between gap-4 px-6 py-4 text-left transition-colors ${
                      selected ? 'bg-paper' : 'hover:bg-paper/50'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-ink">{inq.atelierName}</span>
                        <span
                          className={`inline-flex items-center border px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-wider ${
                            INQUIRY_TYPE_META[inq.inquiryType === 'complaint' ? 'complaint' : 'enquiry'].className
                          }`}
                        >
                          {INQUIRY_TYPE_META[inq.inquiryType === 'complaint' ? 'complaint' : 'enquiry'].label}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-ivory px-2.5 py-0.5 font-mono text-[10px] font-semibold">
                          <span className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`} />
                          <span>{meta.label}</span>
                        </span>
                      </div>
                      <div className="mt-0.5 text-[12.5px] text-ink-muted">
                        {inq.name} · {inq.atelierSize}
                      </div>
                      <div className="mt-1 truncate text-[12.5px] text-ink-muted">
                        {inq.garments}
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] tabular-nums text-ink-muted">
                      {formatRelativeTime(inq.submittedAt)}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="border border-hairline bg-paper p-6 xl:col-span-5">
          {activeInquiry ? (
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-oxblood">
                      Dossier · {activeInquiry.id}
                    </span>
                    <span
                      className={`inline-flex items-center border px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-wider ${
                        INQUIRY_TYPE_META[activeInquiry.inquiryType === 'complaint' ? 'complaint' : 'enquiry'].className
                      }`}
                    >
                      {INQUIRY_TYPE_META[activeInquiry.inquiryType === 'complaint' ? 'complaint' : 'enquiry'].label}
                    </span>
                  </div>
                  <h2 className="mt-1 font-display text-[30px] font-semibold leading-tight text-ink">
                    {activeInquiry.atelierName}
                  </h2>
                  <p className="text-[13px] text-ink-muted">{activeInquiry.name}</p>
                </div>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleDelete(activeInquiry.id)}
                  aria-label="Delete inquiry"
                  className="flex h-9 w-9 items-center justify-center border border-hairline bg-ivory text-ink-muted transition-colors hover:border-oxblood hover:text-oxblood disabled:opacity-50"
                >
                  <Trash2 size={15} />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={`mailto:${activeInquiry.email}`}
                  className="flex items-center gap-2 border border-hairline bg-ivory px-3.5 py-2.5 text-[12.5px] text-ink hover:border-oxblood hover:text-oxblood"
                >
                  <Mail size={14} className="shrink-0 text-oxblood" />
                  <span className="truncate">{activeInquiry.email}</span>
                </a>
                <a
                  href={`tel:${activeInquiry.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2 border border-hairline bg-ivory px-3.5 py-2.5 font-mono text-[12px] text-ink hover:border-oxblood hover:text-oxblood"
                >
                  <Phone size={14} className="shrink-0 text-oxblood" />
                  <span className="truncate">{activeInquiry.phone}</span>
                </a>
              </div>

              <div className="space-y-2 border border-hairline bg-ivory p-4 text-[13.5px]">
                <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                  Message
                </div>
                <p className="leading-relaxed text-ink">{activeInquiry.message}</p>
                <div className="flex flex-wrap justify-between gap-2 border-t border-hairline pt-2 font-mono text-[11px] text-ink-muted">
                  <span>Scale: {activeInquiry.atelierSize}</span>
                  <span>{activeInquiry.garments}</span>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                  Workflow Status
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(INQUIRY_STATUS_META) as InquiryStatus[]).map((st) => {
                    const meta = INQUIRY_STATUS_META[st];
                    const active = activeInquiry.status === st;
                    return (
                      <button
                        key={st}
                        type="button"
                        disabled={busy}
                        onClick={() => void handleStatusChange(activeInquiry.id, st)}
                        className={`flex items-center gap-2 border px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors disabled:opacity-60 ${
                          active
                            ? 'border-oxblood bg-oxblood text-white'
                            : 'border-hairline bg-ivory text-ink-muted hover:border-oxblood hover:text-ink'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            active ? 'bg-white' : meta.dotClass
                          }`}
                        />
                        <span>{meta.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="crm-notes"
                  className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink-muted"
                >
                  Internal Admin Notes
                </label>
                <textarea
                  id="crm-notes"
                  rows={3}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Record follow-up notes or printer model..."
                  className="w-full border border-hairline bg-ivory p-3 text-[13px] text-ink focus:border-oxblood focus:outline-none"
                />
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleSaveNotes()}
                  className="mt-2 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-ivory transition-colors hover:bg-oxblood disabled:opacity-60"
                >
                  {busy && <Loader2 size={12} className="animate-spin" />}
                  <span>Save Notes</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-[14px] text-ink-muted">
              Select an inquiry record to inspect details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
