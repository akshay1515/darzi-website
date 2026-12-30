import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  Bell,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  MailPlus,
  PlugZap,
  RotateCcw,
  Save,
  Send,
  Server,
  ShieldCheck,
  X,
} from 'lucide-react';
import { authFetch } from '../lib/firebase';
import { useCms } from '../context/CmsContext';
import type {
  NotificationAccount,
  NotificationSettings,
  SmtpConfigPublic,
  SmtpStatusInfo,
} from '../types/cms';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DEFAULT_PREFS: NotificationSettings = {
  enabled: true,
  notifyOnInquiry: true,
  notifyOnComplaint: true,
  recipientEmails: [],
  accounts: [],
  subjectPrefix: '[Darzi]',
};

interface SmtpDraft {
  host: string;
  port: string;
  secure: boolean;
  user: string;
  password: string;
  fromAddress: string;
  fromName: string;
}

const EMPTY_SMTP_DRAFT: SmtpDraft = {
  host: '',
  port: '465',
  secure: true,
  user: '',
  password: '',
  fromAddress: '',
  fromName: 'Darzi Alerts',
};

function toAccountsList(settings: NotificationSettings): NotificationAccount[] {
  if (Array.isArray(settings.accounts) && settings.accounts.length > 0) {
    return settings.accounts;
  }
  return (settings.recipientEmails ?? []).map((email) => ({
    email,
    label: '',
    notifyOnInquiry: true,
    notifyOnComplaint: true,
  }));
}

export const NotificationSettingsPanel: React.FC = () => {
  const { showToast } = useCms();
  const [settings, setSettings] = useState<NotificationSettings>(DEFAULT_PREFS);
  const [accounts, setAccounts] = useState<NotificationAccount[]>([]);
  const [smtp, setSmtp] = useState<SmtpStatusInfo | null>(null);
  const [smtpConfig, setSmtpConfig] = useState<SmtpConfigPublic | null>(null);
  const [smtpDraft, setSmtpDraft] = useState<SmtpDraft>(EMPTY_SMTP_DRAFT);

  const [loading, setLoading] = useState(true);
  const [savingAlerts, setSavingAlerts] = useState(false);
  const [savingSmtp, setSavingSmtp] = useState(false);
  const [verifyingSmtp, setVerifyingSmtp] = useState(false);
  const [clearingSmtp, setClearingSmtp] = useState(false);
  const [testing, setTesting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [newEmail, setNewEmail] = useState('');
  const [newLabel, setNewLabel] = useState('');
  const [newForInquiry, setNewForInquiry] = useState(true);
  const [newForComplaint, setNewForComplaint] = useState(true);
  const [emailError, setEmailError] = useState<string | null>(null);

  const [smtpMessage, setSmtpMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [testResult, setTestResult] = useState<{ ok: boolean; message: string } | null>(null);

  const hydrateSmtpDraft = (cfg: SmtpConfigPublic) => {
    setSmtpDraft({
      host: cfg.host || '',
      port: String(cfg.port || 465),
      secure: cfg.secure,
      user: cfg.user || '',
      password: '',
      fromAddress: cfg.fromAddress || '',
      fromName: cfg.fromName || 'Darzi Alerts',
    });
  };

  const loadSettings = useCallback(async () => {
    setLoading(true);
    try {
      const res = await authFetch('/api/admin/notifications');
      const json = (await res.json()) as {
        settings?: NotificationSettings;
        smtp?: SmtpStatusInfo;
        smtpConfig?: SmtpConfigPublic;
        error?: string;
      };
      if (!res.ok) {
        throw new Error(json.error ?? 'Could not load email notification settings.');
      }
      if (json.settings) {
        setSettings(json.settings);
        setAccounts(toAccountsList(json.settings));
      }
      if (json.smtp) setSmtp(json.smtp);
      if (json.smtpConfig) {
        setSmtpConfig(json.smtpConfig);
        hydrateSmtpDraft(json.smtpConfig);
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not load notifications.', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    void loadSettings();
  }, [loadSettings]);

  const handleApplyGmailPreset = () => {
    setSmtpDraft((prev) => ({
      ...prev,
      host: 'smtp.gmail.com',
      port: '465',
      secure: true,
    }));
    setSmtpMessage({
      ok: true,
      text: 'Filled Gmail SMTP settings. Enter your Gmail address and a Google App Password, then click Save SMTP.',
    });
  };

  const handleVerifySmtp = async () => {
    setVerifyingSmtp(true);
    setSmtpMessage(null);
    try {
      const res = await authFetch('/api/admin/notifications/smtp/verify', {
        method: 'POST',
        body: JSON.stringify({
          host: smtpDraft.host.trim(),
          port: Number.parseInt(smtpDraft.port, 10),
          secure: smtpDraft.secure,
          user: smtpDraft.user.trim(),
          password: smtpDraft.password,
          fromAddress: smtpDraft.fromAddress.trim(),
          fromName: smtpDraft.fromName.trim(),
        }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        const msg = json.error ?? 'SMTP connection test failed.';
        setSmtpMessage({ ok: false, text: msg });
        showToast(msg, 'error');
        return;
      }
      const msg = 'Connected successfully to the SMTP mail server.';
      setSmtpMessage({ ok: true, text: msg });
      showToast(msg, 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'SMTP verification failed.';
      setSmtpMessage({ ok: false, text: msg });
      showToast(msg, 'error');
    } finally {
      setVerifyingSmtp(false);
    }
  };

  const handleSaveSmtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSmtp(true);
    setSmtpMessage(null);
    try {
      const res = await authFetch('/api/admin/notifications/smtp', {
        method: 'PUT',
        body: JSON.stringify({
          host: smtpDraft.host.trim(),
          port: Number.parseInt(smtpDraft.port, 10),
          secure: smtpDraft.secure,
          user: smtpDraft.user.trim(),
          password: smtpDraft.password,
          fromAddress: smtpDraft.fromAddress.trim(),
          fromName: smtpDraft.fromName.trim(),
        }),
      });
      const json = (await res.json()) as {
        smtp?: SmtpStatusInfo;
        smtpConfig?: SmtpConfigPublic;
        error?: string;
      };
      if (!res.ok || !json.smtpConfig) {
        const msg = json.error ?? 'Could not save SMTP settings.';
        setSmtpMessage({ ok: false, text: msg });
        showToast(msg, 'error');
        return;
      }
      if (json.smtp) setSmtp(json.smtp);
      setSmtpConfig(json.smtpConfig);
      hydrateSmtpDraft(json.smtpConfig);
      const msg = 'SMTP settings encrypted and saved to database.';
      setSmtpMessage({ ok: true, text: msg });
      showToast(msg, 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Could not save SMTP settings.';
      setSmtpMessage({ ok: false, text: msg });
      showToast(msg, 'error');
    } finally {
      setSavingSmtp(false);
    }
  };

  const handleClearSmtp = async () => {
    setClearingSmtp(true);
    setSmtpMessage(null);
    try {
      const res = await authFetch('/api/admin/notifications/smtp', {
        method: 'DELETE',
      });
      const json = (await res.json()) as {
        smtp?: SmtpStatusInfo;
        smtpConfig?: SmtpConfigPublic;
        error?: string;
      };
      if (!res.ok) {
        showToast(json.error ?? 'Could not clear saved SMTP settings.', 'error');
        return;
      }
      if (json.smtp) setSmtp(json.smtp);
      if (json.smtpConfig) {
        setSmtpConfig(json.smtpConfig);
        hydrateSmtpDraft(json.smtpConfig);
      }
      setSmtpMessage({ ok: true, text: 'Cleared database SMTP settings.' });
      showToast('Reverted to server environment SMTP settings.', 'info');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to reset SMTP.', 'error');
    } finally {
      setClearingSmtp(false);
    }
  };

  const handleAddAccount = () => {
    const cleaned = newEmail.trim().toLowerCase();
    if (!cleaned) return;
    if (!EMAIL_RE.test(cleaned)) {
      setEmailError('Enter a valid email address.');
      return;
    }
    if (accounts.some((a) => a.email === cleaned)) {
      setEmailError('This email account is already added.');
      return;
    }
    if (accounts.length >= 50) {
      setEmailError('You can add up to 50 notifying accounts.');
      return;
    }
    if (!newForInquiry && !newForComplaint) {
      setEmailError('Select at least Enquiries or Complaints for this account.');
      return;
    }
    setEmailError(null);
    setAccounts((prev) => [
      ...prev,
      {
        email: cleaned,
        label: newLabel.trim().slice(0, 60),
        notifyOnInquiry: newForInquiry,
        notifyOnComplaint: newForComplaint,
      },
    ]);
    setNewEmail('');
    setNewLabel('');
    setNewForInquiry(true);
    setNewForComplaint(true);
  };

  const handleToggleAccountFlag = (
    email: string,
    field: 'notifyOnInquiry' | 'notifyOnComplaint'
  ) => {
    setAccounts((prev) =>
      prev.map((acct) => (acct.email === email ? { ...acct, [field]: !acct[field] } : acct))
    );
  };

  const handleUpdateAccountLabel = (email: string, label: string) => {
    setAccounts((prev) =>
      prev.map((acct) => (acct.email === email ? { ...acct, label: label.slice(0, 60) } : acct))
    );
  };

  const handleRemoveAccount = (email: string) => {
    setAccounts((prev) => prev.filter((item) => item.email !== email));
  };

  const handleSaveAlerts = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingAlerts(true);
    setTestResult(null);
    try {
      const res = await authFetch('/api/admin/notifications', {
        method: 'PUT',
        body: JSON.stringify({
          enabled: settings.enabled,
          notifyOnInquiry: settings.notifyOnInquiry,
          notifyOnComplaint: settings.notifyOnComplaint,
          accounts,
          recipientEmails: accounts.map((a) => a.email),
          subjectPrefix: settings.subjectPrefix,
        }),
      });
      const json = (await res.json()) as {
        settings?: NotificationSettings;
        smtp?: SmtpStatusInfo;
        error?: string;
      };
      if (!res.ok || !json.settings) {
        showToast(json.error ?? 'Could not save notifying accounts.', 'error');
        return;
      }
      setSettings(json.settings);
      setAccounts(toAccountsList(json.settings));
      if (json.smtp) setSmtp(json.smtp);
      showToast('Notifying accounts & alert preferences saved.', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Save failed.', 'error');
    } finally {
      setSavingAlerts(false);
    }
  };

  const handleSendTest = async () => {
    setTesting(true);
    setTestResult(null);
    try {
      const res = await authFetch('/api/admin/notifications/test', {
        method: 'POST',
        body: JSON.stringify({
          accounts,
          recipientEmails: accounts.map((a) => a.email),
          subjectPrefix: settings.subjectPrefix,
          notifyOnInquiry: settings.notifyOnInquiry,
          notifyOnComplaint: settings.notifyOnComplaint,
        }),
      });
      const json = (await res.json()) as {
        sent?: boolean;
        accepted?: string[];
        smtp?: SmtpStatusInfo;
        error?: string;
      };
      if (json.smtp) setSmtp(json.smtp);
      if (!res.ok || !json.sent) {
        const msg = json.error ?? 'Could not send test email.';
        setTestResult({ ok: false, message: msg });
        showToast(msg, 'error');
        return;
      }
      const count = json.accepted?.length ?? accounts.length;
      const msg = `Test email sent to ${count} account${count === 1 ? '' : 's'}.`;
      setTestResult({ ok: true, message: msg });
      showToast(msg, 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Could not send test email.';
      setTestResult({ ok: false, message: msg });
      showToast(msg, 'error');
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Sender Mail Server (SMTP) Configuration */}
      <form
        onSubmit={(e) => void handleSaveSmtp(e)}
        className="border border-hairline bg-paper p-6 md:p-8"
      >
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oxblood">
              <Server size={12} />
              <span>Sender Mail Server</span>
            </div>
            <h3 className="mt-1 font-display text-[28px] font-semibold leading-none text-ink">
              SMTP Configuration
            </h3>
            <p className="mt-1.5 text-[13px] text-ink-muted">
              Update the outgoing email server used to send enquiry and complaint alerts. Passwords
              are encrypted before saving and never shown again.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={verifyingSmtp || loading}
              onClick={() => void handleVerifySmtp()}
              className="inline-flex items-center gap-2 border border-hairline bg-ivory px-4 py-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-widest text-ink hover:border-oxblood hover:text-oxblood disabled:opacity-60"
            >
              {verifyingSmtp ? (
                <Loader2 size={13} className="animate-spin" />
              ) : (
                <PlugZap size={13} />
              )}
              <span>Verify</span>
            </button>
            <button
              type="submit"
              disabled={savingSmtp || loading}
              className="inline-flex items-center gap-2 rounded-full bg-oxblood px-6 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-white hover:bg-oxblood-deep disabled:opacity-60"
            >
              {savingSmtp ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
              <span>Save SMTP</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 size={20} className="animate-spin text-oxblood" />
          </div>
        ) : (
          <div className="space-y-5">
            {/* Active SMTP Status Bar */}
            {smtp && (
              <div
                className={`flex flex-wrap items-center justify-between gap-3 border px-4 py-3 text-[13px] ${
                  smtp.configured
                    ? 'border-emerald-700/30 bg-emerald-50/60 text-emerald-950'
                    : 'border-amber-700/30 bg-ivory text-ink'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {smtp.configured ? (
                    <CheckCircle2 size={16} className="shrink-0 text-emerald-700" />
                  ) : (
                    <AlertCircle size={16} className="shrink-0 text-oxblood" />
                  )}
                  <div>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider">
                      {smtp.configured
                        ? `Ready · ${smtp.hostSummary}:${smtp.port ?? 465}`
                        : 'Not Configured Yet'}
                    </span>
                    <span className="ml-2 font-mono text-[10.5px] text-ink-muted">
                      {smtp.source === 'database'
                        ? '(Saved in Admin Panel)'
                        : smtp.source === 'env'
                          ? '(From server environment)'
                          : smtp.missingVars.length > 0
                            ? `Missing: ${smtp.missingVars.join(', ')}`
                            : ''}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleApplyGmailPreset}
                    className="border border-hairline bg-ivory px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted hover:border-oxblood hover:text-oxblood"
                  >
                    Use Gmail Preset
                  </button>
                  {smtpConfig?.source === 'database' && (
                    <button
                      type="button"
                      disabled={clearingSmtp}
                      onClick={() => void handleClearSmtp()}
                      className="inline-flex items-center gap-1 border border-hairline bg-ivory px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted hover:border-oxblood hover:text-oxblood disabled:opacity-50"
                    >
                      <RotateCcw size={11} />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            {smtpMessage && (
              <div
                className={`border px-4 py-2.5 text-[13px] ${
                  smtpMessage.ok
                    ? 'border-emerald-700/30 bg-emerald-50/50 text-emerald-900'
                    : 'border-oxblood/40 bg-oxblood/5 text-oxblood'
                }`}
              >
                {smtpMessage.text}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
              <div className="sm:col-span-6">
                <label
                  htmlFor="smtp-host"
                  className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-muted"
                >
                  SMTP Host *
                </label>
                <input
                  id="smtp-host"
                  type="text"
                  required
                  value={smtpDraft.host}
                  onChange={(e) => setSmtpDraft({ ...smtpDraft, host: e.target.value })}
                  placeholder="smtp.gmail.com"
                  className="w-full border border-hairline bg-ivory px-3.5 py-2.5 font-mono text-[13.5px] text-ink focus:border-oxblood focus:outline-none"
                />
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="smtp-port"
                  className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-muted"
                >
                  Port *
                </label>
                <input
                  id="smtp-port"
                  type="number"
                  required
                  min={1}
                  max={65535}
                  value={smtpDraft.port}
                  onChange={(e) => {
                    const nextPort = e.target.value;
                    setSmtpDraft({
                      ...smtpDraft,
                      port: nextPort,
                      secure: nextPort === '465' ? true : nextPort === '587' ? false : smtpDraft.secure,
                    });
                  }}
                  placeholder="465"
                  className="w-full border border-hairline bg-ivory px-3.5 py-2.5 font-mono text-[13.5px] text-ink focus:border-oxblood focus:outline-none"
                />
              </div>

              <div className="flex items-end sm:col-span-3">
                <label className="flex w-full cursor-pointer items-center justify-between gap-2 border border-hairline bg-ivory px-3.5 py-2.5 text-[13px]">
                  <span className="font-medium text-ink">SSL / TLS</span>
                  <input
                    type="checkbox"
                    checked={smtpDraft.secure}
                    onChange={(e) => setSmtpDraft({ ...smtpDraft, secure: e.target.checked })}
                    className="h-4 w-4 accent-oxblood"
                  />
                </label>
              </div>

              <div className="sm:col-span-6">
                <label
                  htmlFor="smtp-user"
                  className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-muted"
                >
                  Username / Sender Account *
                </label>
                <input
                  id="smtp-user"
                  type="text"
                  required
                  autoComplete="off"
                  value={smtpDraft.user}
                  onChange={(e) => setSmtpDraft({ ...smtpDraft, user: e.target.value })}
                  placeholder="alerts@yourshop.com"
                  className="w-full border border-hairline bg-ivory px-3.5 py-2.5 font-mono text-[13.5px] text-ink focus:border-oxblood focus:outline-none"
                />
              </div>

              <div className="sm:col-span-6">
                <label
                  htmlFor="smtp-pass"
                  className="mb-1.5 flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-muted"
                >
                  <span>Password / App Password</span>
                  {smtpConfig?.hasPassword && (
                    <span className="inline-flex items-center gap-1 text-emerald-700 normal-case tracking-normal">
                      <ShieldCheck size={11} />
                      <span>Saved</span>
                    </span>
                  )}
                </label>
                <div className="relative">
                  <input
                    id="smtp-pass"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={smtpDraft.password}
                    onChange={(e) => setSmtpDraft({ ...smtpDraft, password: e.target.value })}
                    placeholder={
                      smtpConfig?.hasPassword
                        ? 'Leave blank to keep saved password'
                        : 'Enter SMTP password or App Password'
                    }
                    className="w-full border border-hairline bg-ivory py-2.5 pl-3.5 pr-10 font-mono text-[13.5px] text-ink focus:border-oxblood focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <div className="sm:col-span-6">
                <label
                  htmlFor="smtp-from-addr"
                  className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-muted"
                >
                  From Email Address
                </label>
                <input
                  id="smtp-from-addr"
                  type="email"
                  value={smtpDraft.fromAddress}
                  onChange={(e) => setSmtpDraft({ ...smtpDraft, fromAddress: e.target.value })}
                  placeholder="Defaults to Username above"
                  className="w-full border border-hairline bg-ivory px-3.5 py-2.5 font-mono text-[13.5px] text-ink focus:border-oxblood focus:outline-none"
                />
              </div>

              <div className="sm:col-span-6">
                <label
                  htmlFor="smtp-from-name"
                  className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-muted"
                >
                  Sender Display Name
                </label>
                <input
                  id="smtp-from-name"
                  type="text"
                  maxLength={80}
                  value={smtpDraft.fromName}
                  onChange={(e) => setSmtpDraft({ ...smtpDraft, fromName: e.target.value })}
                  placeholder="Darzi Alerts"
                  className="w-full border border-hairline bg-ivory px-3.5 py-2.5 text-[13.5px] text-ink focus:border-oxblood focus:outline-none"
                />
              </div>
            </div>

            {smtpConfig?.updatedAt && smtpConfig.source === 'database' && (
              <p className="font-mono text-[10.5px] text-ink-muted">
                SMTP last updated {new Date(smtpConfig.updatedAt).toLocaleString('en-IN')}
                {smtpConfig.updatedBy ? ` by ${smtpConfig.updatedBy}` : ''}
              </p>
            )}
          </div>
        )}
      </form>

      {/* 2. Notifying Email Accounts & Alert Preferences */}
      <form
        onSubmit={(e) => void handleSaveAlerts(e)}
        className="border border-hairline bg-paper p-6 md:p-8"
      >
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oxblood">
              <Bell size={12} />
              <span>Alert Recipients</span>
            </div>
            <h3 className="mt-1 font-display text-[28px] font-semibold leading-none text-ink">
              Notifying Accounts
            </h3>
            <p className="mt-1.5 text-[13px] text-ink-muted">
              Add every email account that should receive alerts for new enquiries or complaints.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={testing || accounts.length === 0 || loading}
              onClick={() => void handleSendTest()}
              className="inline-flex items-center gap-1.5 border border-hairline bg-ivory px-4 py-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-widest text-ink transition-colors hover:border-oxblood hover:text-oxblood disabled:opacity-50"
            >
              {testing ? <Loader2 size={13} className="animate-spin" /> : <Send size={13} />}
              <span>Send Test Email</span>
            </button>
            <button
              type="submit"
              disabled={savingAlerts || loading}
              className="inline-flex items-center gap-2 rounded-full bg-oxblood px-6 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-white hover:bg-oxblood-deep disabled:opacity-60"
            >
              {savingAlerts ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
              <span>Save Accounts</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 size={20} className="animate-spin text-oxblood" />
          </div>
        ) : (
          <div className="space-y-6">
            {testResult && (
              <div
                className={`border px-4 py-2.5 text-[13px] ${
                  testResult.ok
                    ? 'border-emerald-700/30 bg-emerald-50/50 text-emerald-900'
                    : 'border-oxblood/40 bg-oxblood/5 text-oxblood'
                }`}
              >
                {testResult.message}
              </div>
            )}

            {/* Global Toggles & Subject Prefix */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="space-y-3 border border-hairline bg-ivory p-4">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Master Alert Switches
                </div>

                <label className="flex cursor-pointer items-center justify-between gap-3 text-[14px]">
                  <span className="font-medium text-ink">Enable email alerts</span>
                  <input
                    type="checkbox"
                    checked={settings.enabled}
                    onChange={(e) => setSettings({ ...settings, enabled: e.target.checked })}
                    className="h-4 w-4 accent-oxblood"
                  />
                </label>

                <label className="flex cursor-pointer items-center justify-between gap-3 border-t border-hairline pt-3 text-[13.5px]">
                  <span className="text-ink-muted">Send alerts for Enquiries &amp; Demos</span>
                  <input
                    type="checkbox"
                    disabled={!settings.enabled}
                    checked={settings.notifyOnInquiry}
                    onChange={(e) =>
                      setSettings({ ...settings, notifyOnInquiry: e.target.checked })
                    }
                    className="h-4 w-4 accent-oxblood disabled:opacity-40"
                  />
                </label>

                <label className="flex cursor-pointer items-center justify-between gap-3 text-[13.5px]">
                  <span className="text-ink-muted">Send alerts for Complaints</span>
                  <input
                    type="checkbox"
                    disabled={!settings.enabled}
                    checked={settings.notifyOnComplaint}
                    onChange={(e) =>
                      setSettings({ ...settings, notifyOnComplaint: e.target.checked })
                    }
                    className="h-4 w-4 accent-oxblood disabled:opacity-40"
                  />
                </label>
              </div>

              <div className="border border-hairline bg-ivory p-4">
                <label
                  htmlFor="notif-subject-prefix"
                  className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted"
                >
                  Email Subject Prefix
                </label>
                <input
                  id="notif-subject-prefix"
                  type="text"
                  maxLength={40}
                  value={settings.subjectPrefix}
                  onChange={(e) => setSettings({ ...settings, subjectPrefix: e.target.value })}
                  placeholder="[Darzi]"
                  className="mt-2 w-full border border-hairline bg-paper px-3.5 py-2.5 font-mono text-[13px] text-ink focus:border-oxblood focus:outline-none"
                />
                <p className="mt-2 text-[12px] leading-relaxed text-ink-muted">
                  Example:{' '}
                  <span className="font-mono text-[11px] text-ink">
                    {settings.subjectPrefix || '[Darzi]'} New Complaint · Royal Tailors (DZ-0412)
                  </span>
                </p>
              </div>
            </div>

            {/* Add Additional Notifying Account */}
            <div className="border border-hairline bg-ivory p-4">
              <div className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-oxblood">
                Add Notifying Account
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                <input
                  id="notif-add-email"
                  type="email"
                  value={newEmail}
                  onChange={(e) => {
                    setNewEmail(e.target.value);
                    if (emailError) setEmailError(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddAccount();
                    }
                  }}
                  placeholder="manager@yourshop.com"
                  className="border border-hairline bg-paper px-3.5 py-2.5 text-[14px] text-ink focus:border-oxblood focus:outline-none sm:col-span-5"
                />
                <input
                  id="notif-add-label"
                  type="text"
                  maxLength={60}
                  value={newLabel}
                  onChange={(e) => setNewLabel(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddAccount();
                    }
                  }}
                  placeholder="Label (e.g. Support Desk)"
                  className="border border-hairline bg-paper px-3.5 py-2.5 text-[14px] text-ink focus:border-oxblood focus:outline-none sm:col-span-4"
                />
                <button
                  type="button"
                  onClick={handleAddAccount}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-ivory hover:bg-oxblood sm:col-span-3"
                >
                  <MailPlus size={14} />
                  <span>Add Account</span>
                </button>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-5 text-[12.5px] text-ink-muted">
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={newForInquiry}
                    onChange={(e) => setNewForInquiry(e.target.checked)}
                    className="h-3.5 w-3.5 accent-oxblood"
                  />
                  <span>Receive Enquiries</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={newForComplaint}
                    onChange={(e) => setNewForComplaint(e.target.checked)}
                    className="h-3.5 w-3.5 accent-oxblood"
                  />
                  <span>Receive Complaints</span>
                </label>
              </div>
              {emailError && <p className="mt-2 text-[12px] text-oxblood">{emailError}</p>}
            </div>

            {/* Active Notifying Accounts Table */}
            <div>
              <div className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Active Notifying Accounts ({accounts.length}/50)
              </div>
              <div className="divide-y divide-hairline border border-hairline bg-ivory">
                {accounts.length === 0 ? (
                  <div className="px-4 py-6 text-center text-[13px] text-ink-muted">
                    No notifying accounts added yet. Add at least one email address above.
                  </div>
                ) : (
                  accounts.map((acct) => (
                    <div
                      key={acct.email}
                      className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
                    >
                      <div className="min-w-[200px] flex-1">
                        <div className="truncate font-mono text-[12.5px] font-semibold text-ink">
                          {acct.email}
                        </div>
                        <input
                          type="text"
                          value={acct.label}
                          onChange={(e) => handleUpdateAccountLabel(acct.email, e.target.value)}
                          placeholder="Add label (optional)"
                          className="mt-1 w-full max-w-[240px] border-b border-transparent bg-transparent text-[12px] text-ink-muted placeholder:text-ink-muted/50 hover:border-hairline focus:border-oxblood focus:outline-none"
                        />
                      </div>

                      <div className="flex items-center gap-4 text-[12px]">
                        <label className="flex cursor-pointer items-center gap-1.5 text-ink-muted">
                          <input
                            type="checkbox"
                            checked={acct.notifyOnInquiry}
                            onChange={() => handleToggleAccountFlag(acct.email, 'notifyOnInquiry')}
                            className="h-3.5 w-3.5 accent-oxblood"
                          />
                          <span>Enquiries</span>
                        </label>
                        <label className="flex cursor-pointer items-center gap-1.5 text-ink-muted">
                          <input
                            type="checkbox"
                            checked={acct.notifyOnComplaint}
                            onChange={() =>
                              handleToggleAccountFlag(acct.email, 'notifyOnComplaint')
                            }
                            className="h-3.5 w-3.5 accent-oxblood"
                          />
                          <span>Complaints</span>
                        </label>
                        <button
                          type="button"
                          onClick={() => handleRemoveAccount(acct.email)}
                          aria-label={`Remove ${acct.email}`}
                          className="flex h-7 w-7 shrink-0 items-center justify-center border border-transparent text-ink-muted hover:border-oxblood/40 hover:text-oxblood"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
              {settings.updatedAt && (
                <p className="mt-2 font-mono text-[10.5px] text-ink-muted">
                  Alerts last saved {new Date(settings.updatedAt).toLocaleString('en-IN')}
                  {settings.updatedBy ? ` by ${settings.updatedBy}` : ''}
                </p>
              )}
            </div>
          </div>
        )}
      </form>
    </div>
  );
};
