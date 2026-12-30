import React, { useState } from 'react';
import { Download, Loader2, RotateCcw, Save, Trash2, Upload, UserPlus } from 'lucide-react';
import { useCms, useLoadedContent } from '../../context/CmsContext';
import { DEFAULT_SITE_CONTENT } from '../../data/defaultSiteContent';
import type { SiteSettings } from '../../types/cms';
import { CloudSqlPanel } from '../../components/CloudSqlPanel';
import { NotificationSettingsPanel } from '../../components/NotificationSettingsPanel';

export const AdminSettingsPage: React.FC = () => {
  const content = useLoadedContent();
  const {
    adminUsers,
    adminProfile,
    updateSettings,
    inviteAdmin,
    removeAdmin,
    exportContentAsJson,
    importContentFromJson,
    showToast,
  } = useCms();

  const [draft, setDraft] = useState<SiteSettings>(() => structuredClone(content.settings));
  const [saving, setSaving] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviting, setInviting] = useState(false);
  const [importing, setImporting] = useState(false);
  const [resetConfirm, setResetConfirm] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const ok = await updateSettings(draft);
      if (ok) showToast('Brand settings saved to database.', 'success');
    } finally {
      setSaving(false);
    }
  };

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;
    setInviting(true);
    try {
      const res = await inviteAdmin(inviteEmail.trim());
      if (res.ok) {
        setInviteEmail('');
        showToast('Authorized admin email added.', 'success');
      } else {
        showToast(res.error ?? 'Could not add admin.', 'error');
      }
    } finally {
      setInviting(false);
    }
  };

  const handleRemove = async (id: number) => {
    const res = await removeAdmin(id);
    if (res.ok) {
      showToast('Admin access revoked.', 'info');
    } else {
      showToast(res.error ?? 'Could not remove admin.', 'error');
    }
  };

  const handleExport = () => {
    const json = exportContentAsJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'darzi-cms-snapshot.json';
    link.click();
    URL.revokeObjectURL(url);
    showToast('Exported JSON snapshot.', 'info');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImporting(true);
    try {
      const text = await file.text();
      const ok = await importContentFromJson(text);
      if (ok) {
        showToast('Imported JSON snapshot into database.', 'success');
      } else {
        showToast('Invalid JSON backup file.', 'error');
      }
    } finally {
      setImporting(false);
      e.target.value = '';
    }
  };

  const handleResetDefaults = async () => {
    setSaving(true);
    try {
      const ok = await importContentFromJson(JSON.stringify(DEFAULT_SITE_CONTENT));
      if (ok) {
        setDraft(structuredClone(DEFAULT_SITE_CONTENT.settings));
        setResetConfirm(false);
        showToast('Restored default content into database.', 'success');
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <form onSubmit={(e) => void handleSave(e)} className="border border-hairline bg-paper p-6 md:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oxblood">
              System Configuration
            </div>
            <h2 className="mt-1 font-display text-[30px] font-semibold leading-none text-ink">
              Brand &amp; Site Settings
            </h2>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-oxblood px-6 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-white hover:bg-oxblood-deep disabled:opacity-60"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            <span>Save Settings</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Site Name
            </label>
            <input
              type="text"
              value={draft.siteName}
              onChange={(e) => setDraft({ ...draft, siteName: e.target.value })}
              className="w-full border border-hairline bg-ivory px-3.5 py-2.5 text-[14px]"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Tagline
            </label>
            <input
              type="text"
              value={draft.tagLine}
              onChange={(e) => setDraft({ ...draft, tagLine: e.target.value })}
              className="w-full border border-hairline bg-ivory px-3.5 py-2.5 text-[14px]"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Release Version
            </label>
            <input
              type="text"
              value={draft.version}
              onChange={(e) => setDraft({ ...draft, version: e.target.value })}
              className="w-full border border-hairline bg-ivory px-3.5 py-2.5 font-mono text-[14px]"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Copyright Notice
            </label>
            <input
              type="text"
              value={draft.copyrightNotice}
              onChange={(e) => setDraft({ ...draft, copyrightNotice: e.target.value })}
              className="w-full border border-hairline bg-ivory px-3.5 py-2.5 text-[14px]"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Twitter URL
            </label>
            <input
              type="text"
              value={draft.twitterUrl}
              onChange={(e) => setDraft({ ...draft, twitterUrl: e.target.value })}
              className="w-full border border-hairline bg-ivory px-3.5 py-2.5 font-mono text-[13px]"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              LinkedIn URL
            </label>
            <input
              type="text"
              value={draft.linkedinUrl}
              onChange={(e) => setDraft({ ...draft, linkedinUrl: e.target.value })}
              className="w-full border border-hairline bg-ivory px-3.5 py-2.5 font-mono text-[13px]"
            />
          </div>
        </div>
      </form>

      {/* Email Notifications for Enquiries & Complaints */}
      <NotificationSettingsPanel />

      {/* Google Cloud SQL Connection Status & Configuration Panel */}
      <CloudSqlPanel />

      {/* Authorized Admins */}
      <div className="border border-hairline bg-paper p-6 md:p-8">
        <div className="mb-5 border-b border-hairline pb-3">
          <h3 className="font-display text-[26px] font-semibold text-ink">
            Authorized Admin Accounts
          </h3>
          <p className="text-[13px] text-ink-muted">
            Only Google accounts listed here can access the Admin Panel and update the database.
          </p>
        </div>

        <form onSubmit={(e) => void handleInvite(e)} className="mb-5 flex flex-wrap gap-3">
          <input
            type="email"
            required
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            placeholder="teammate@gmail.com"
            className="min-w-[240px] flex-1 border border-hairline bg-ivory px-3.5 py-2.5 text-[14px]"
          />
          <button
            type="submit"
            disabled={inviting}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-ivory hover:bg-oxblood disabled:opacity-60"
          >
            {inviting ? <Loader2 size={14} className="animate-spin" /> : <UserPlus size={14} />}
            <span>Allow Email</span>
          </button>
        </form>

        <div className="divide-y divide-hairline border border-hairline bg-ivory">
          {adminUsers.map((u) => (
            <div key={u.id} className="flex items-center justify-between gap-4 px-4 py-3">
              <div className="min-w-0">
                <div className="truncate text-[14px] font-semibold text-ink">
                  {u.displayName || u.email}
                </div>
                <div className="truncate font-mono text-[11px] text-ink-muted">
                  {u.email} · {u.role}
                </div>
              </div>
              {u.role !== 'owner' && u.email !== adminProfile?.email && (
                <button
                  type="button"
                  onClick={() => void handleRemove(u.id)}
                  aria-label={`Remove ${u.email}`}
                  className="text-ink-muted hover:text-oxblood"
                >
                  <Trash2 size={15} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* JSON Backup & Import */}
      <div className="flex flex-wrap items-center justify-between gap-4 border border-hairline bg-paper p-6">
        <div>
          <h3 className="font-display text-[24px] font-semibold text-ink">
            Database Backup &amp; Restore
          </h3>
          <p className="text-[13px] text-ink-muted">
            Export or import all 9 CMS sections as JSON, or restore the default seed content.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 border border-hairline bg-ivory px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-ink hover:border-oxblood hover:text-oxblood"
          >
            <Download size={14} />
            <span>Export JSON</span>
          </button>

          <label className="inline-flex cursor-pointer items-center gap-2 border border-hairline bg-ivory px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-ink hover:border-oxblood hover:text-oxblood">
            {importing ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
            <span>Import JSON</span>
            <input
              type="file"
              accept="application/json"
              className="hidden"
              onChange={(e) => void handleImportFile(e)}
            />
          </label>

          {!resetConfirm ? (
            <button
              type="button"
              onClick={() => setResetConfirm(true)}
              className="inline-flex items-center gap-2 border border-oxblood/40 bg-ivory px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-oxblood hover:bg-oxblood hover:text-white"
            >
              <RotateCcw size={14} />
              <span>Restore Seed</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleResetDefaults()}
              className="inline-flex items-center gap-2 bg-oxblood px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-white"
            >
              <span>Confirm Reset</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
