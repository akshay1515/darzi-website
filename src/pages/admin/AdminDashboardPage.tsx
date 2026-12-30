import React from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Compass,
  CreditCard,
  Edit3,
  HelpCircle,
  History,
  Layers,
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import {
  INQUIRY_STATUS_META,
  INQUIRY_TYPE_META,
  computeInquiryKpis,
  formatRelativeTime,
} from '../../utils/editorial';

const QUICK_SHORTCUTS = [
  { label: 'Edit Navigation, Logo & Demo Modal', path: '/admin/navigation', icon: Compass },
  { label: 'Edit Hero Headline & Metrics', path: '/admin/hero', icon: Edit3 },
  { label: 'Edit Home Cards, Workflow & Reviews', path: '/admin/home-sections', icon: Layers },
  { label: 'Update Product & Pricing Tiers', path: '/admin/product', icon: CreditCard },
  { label: 'Manage Contact & FAQ Entries', path: '/admin/contact', icon: HelpCircle },
  { label: 'Settings, Admins & JSON Backup', path: '/admin/settings', icon: History },
];

export const AdminDashboardPage: React.FC = () => {
  const { inquiries, adminUsers, content } = useCms();
  const kpis = computeInquiryKpis(inquiries);
  const recent = inquiries.slice(0, 6);
  const sectionCount = content ? Object.keys(content).length : 0;

  return (
    <div className="space-y-8">
      <section className="grid grid-cols-1 border border-hairline bg-paper sm:grid-cols-2 xl:grid-cols-4">
        <div className="border-b border-hairline p-6 sm:border-r xl:border-b-0">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
            Total Inquiries
          </div>
          <div className="mt-2 font-mono text-[34px] font-semibold leading-none tabular-nums text-ink">
            {kpis.total}
          </div>
          <div className="mt-2 font-mono text-[11px] font-medium text-emerald-700">
            {kpis.newCount} new · {kpis.complaintCount} complaint{kpis.complaintCount === 1 ? '' : 's'}
          </div>
        </div>

        <div className="border-b border-hairline p-6 xl:border-b-0 xl:border-r">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
            Active Pipeline
          </div>
          <div className="mt-2 font-mono text-[34px] font-semibold leading-none tabular-nums text-oxblood">
            {kpis.inProgressCount + kpis.contactedCount}
          </div>
          <div className="mt-2 font-mono text-[11px] text-ink-muted">
            {kpis.inProgressCount} in progress · {kpis.contactedCount} contacted
          </div>
        </div>

        <div className="border-b border-hairline p-6 sm:border-b-0 sm:border-r">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
            Editable Sections
          </div>
          <div className="mt-2 font-mono text-[34px] font-semibold leading-none tabular-nums text-oxblood">
            {sectionCount}
          </div>
          <div className="mt-2 font-mono text-[11px] text-ink-muted">
            {content?.settings.version ?? ''}
          </div>
        </div>

        <div className="p-6">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
            Authorized Admins
          </div>
          <div className="mt-2 font-mono text-[34px] font-semibold leading-none tabular-nums text-ink">
            {adminUsers.length}
          </div>
          <div className="mt-2 font-mono text-[11px] font-medium text-emerald-700">
            {kpis.closedCount} closed inquiries
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-7 xl:grid-cols-12">
        <div className="border border-hairline bg-ivory xl:col-span-8">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-hairline px-6 py-5">
            <div>
              <h2 className="font-display text-[28px] font-semibold leading-none text-ink">
                Recent Inquiries CRM
              </h2>
              <p className="mt-1.5 text-[13px] text-ink-muted">
                Latest demo requests saved in PostgreSQL
              </p>
            </div>
            <Link
              to="/admin/inquiries"
              className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-oxblood hover:underline"
            >
              {inquiries.length} Total Records →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[660px] border-collapse text-left">
              <thead>
                <tr className="border-b border-hairline bg-paper/60 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-ink-muted">
                  <th className="whitespace-nowrap px-6 py-3.5">Shop &amp; Contact</th>
                  <th className="whitespace-nowrap px-4 py-3.5">Scale</th>
                  <th className="whitespace-nowrap px-4 py-3.5">Clothes</th>
                  <th className="whitespace-nowrap px-4 py-3.5">Status</th>
                  <th className="whitespace-nowrap px-6 py-3.5 text-right">Received</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline text-[13px]">
                {recent.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-10 text-center text-ink-muted">
                      No inquiries saved yet.
                    </td>
                  </tr>
                ) : (
                  recent.map((inq) => {
                    const meta = INQUIRY_STATUS_META[inq.status];
                    return (
                      <tr key={inq.id} className="transition-colors hover:bg-paper/60">
                        <td className="px-6 py-4">
                          <div className="flex flex-wrap items-center gap-2">
                            <Link
                              to="/admin/inquiries"
                              className="font-semibold text-ink hover:text-oxblood"
                            >
                              {inq.atelierName}
                            </Link>
                            {inq.inquiryType === 'complaint' && (
                              <span
                                className={`inline-flex items-center border px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider ${INQUIRY_TYPE_META.complaint.className}`}
                              >
                                {INQUIRY_TYPE_META.complaint.label}
                              </span>
                            )}
                          </div>
                          <div className="mt-0.5 text-[12px] text-ink-muted">{inq.name}</div>
                        </td>
                        <td className="whitespace-nowrap px-4 py-4 font-mono text-[12px] text-ink-muted">
                          {inq.atelierSize}
                        </td>
                        <td className="px-4 py-4 text-[12.5px] text-ink-muted">{inq.garments}</td>
                        <td className="whitespace-nowrap px-4 py-4">
                          <span
                            className={`inline-flex whitespace-nowrap items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-semibold ${meta.badgeClass}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 shrink-0 rounded-full ${meta.dotClass}`}
                              aria-hidden="true"
                            />
                            <span>{meta.label}</span>
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-right font-mono text-[12px] text-ink-muted tabular-nums">
                          {formatRelativeTime(inq.submittedAt)}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="border border-hairline bg-paper p-6 xl:col-span-4">
          <h2 className="font-display text-[28px] font-semibold leading-none text-ink">
            Quick-Edit Shortcuts
          </h2>
          <p className="mt-1.5 text-[13px] text-ink-muted">
            Jump directly to live database editors
          </p>

          <div className="mt-5 space-y-2.5">
            {QUICK_SHORTCUTS.map((sc) => {
              const Icon = sc.icon;
              return (
                <Link
                  key={sc.path}
                  to={sc.path}
                  className="flex items-center justify-between border border-hairline bg-ivory px-4 py-3.5 text-[13.5px] font-medium text-ink transition-colors hover:border-oxblood hover:text-oxblood"
                >
                  <span className="flex items-center gap-3">
                    <Icon size={16} className="text-oxblood" />
                    <span>{sc.label}</span>
                  </span>
                  <ChevronRight size={15} className="text-ink-muted" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
