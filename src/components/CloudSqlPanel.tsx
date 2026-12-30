import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Database,
  ExternalLink,
  Loader2,
  RefreshCw,
  Server,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { authFetch } from '../lib/firebase';
import { useCms } from '../context/CmsContext';
import type { DatabaseStatusReport } from '../types/cms';
import { formatRelativeTime } from '../utils/editorial';

function formatBytes(bytes: number | null): string {
  if (bytes === null || !Number.isFinite(bytes)) return '—';
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  if (mb < 1024) return `${mb.toFixed(2)} MB`;
  return `${(mb / 1024).toFixed(2)} GB`;
}

export const CloudSqlPanel: React.FC = () => {
  const { reloadContent, showToast } = useCms();
  const [report, setReport] = useState<DatabaseStatusReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [checking, setChecking] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const fetchStatus = useCallback(async (showFeedback = false) => {
    setChecking(true);
    setFetchError(null);
    try {
      const res = await authFetch('/api/admin/database/status');
      const json = (await res.json()) as { report?: DatabaseStatusReport; error?: string };
      if (!res.ok || !json.report) {
        throw new Error(json.error ?? 'Could not load database status.');
      }
      setReport(json.report);
      if (showFeedback) {
        showToast(
          json.report.status === 'connected'
            ? `Cloud SQL connected (${json.report.latencyMs ?? 0} ms).`
            : 'Unable to reach Cloud SQL instance.',
          json.report.status === 'connected' ? 'success' : 'error'
        );
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to check database status.';
      setFetchError(message);
      if (showFeedback) showToast(message, 'error');
    } finally {
      setLoading(false);
      setChecking(false);
    }
  }, [showToast]);

  useEffect(() => {
    void fetchStatus(false);
  }, [fetchStatus]);

  const handleSyncDefaults = async () => {
    setSyncing(true);
    try {
      const res = await authFetch('/api/admin/database/sync-defaults', { method: 'POST' });
      const json = (await res.json()) as { insertedKeys?: string[]; error?: string };
      if (!res.ok) {
        throw new Error(json.error ?? 'Could not sync default sections.');
      }
      const inserted = json.insertedKeys?.length ?? 0;
      await Promise.all([reloadContent(), fetchStatus(false)]);
      showToast(
        inserted > 0
          ? `Added ${inserted} missing section${inserted === 1 ? '' : 's'} without overwriting existing edits.`
          : 'All 9 CMS sections are already present in PostgreSQL.',
        'success'
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Sync failed.', 'error');
    } finally {
      setSyncing(false);
    }
  };

  const isConnected = report?.status === 'connected';
  const configuredEnvCount = report ? report.envFlags.filter((f) => f.isSet).length : 0;

  return (
    <section className="border border-hairline bg-paper p-6 md:p-8" aria-label="Google Cloud SQL configuration">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-hairline pb-5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oxblood">
            <Database size={13} />
            <span>Google Cloud SQL · PostgreSQL</span>
          </div>
          <h3 className="font-display text-[30px] font-semibold leading-none text-ink">
            Database Connection &amp; Instance Panel
          </h3>
          <p className="text-[13px] text-ink-muted">
            Live status, table inventory, and runtime configuration for your{' '}
            <span className="font-mono text-[12px] text-ink">
              {report?.instance.region ?? 'asia-southeast1'}
            </span>{' '}
            instance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={checking}
            onClick={() => void fetchStatus(true)}
            className="inline-flex items-center gap-2 rounded-full bg-oxblood px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-white transition-colors hover:bg-oxblood-deep disabled:opacity-60"
          >
            {checking ? (
              <Loader2 size={13} className="animate-spin" />
            ) : (
              <RefreshCw size={13} />
            )}
            <span>Test Connection</span>
          </button>

          {report?.instance.consoleUrl && (
            <a
              href={report.instance.consoleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-hairline bg-ivory px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-ink transition-colors hover:border-oxblood hover:text-oxblood"
            >
              <span>Cloud Console</span>
              <ExternalLink size={12} />
            </a>
          )}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center gap-2.5 py-10 text-[13.5px] text-ink-muted">
          <Loader2 size={18} className="animate-spin text-oxblood" />
          <span>Checking PostgreSQL instance in asia-southeast1...</span>
        </div>
      ) : fetchError && !report ? (
        <div className="border border-oxblood/40 bg-oxblood/5 p-5 text-[13.5px] text-oxblood">
          {fetchError}
        </div>
      ) : report ? (
        <div className="space-y-6">
          {/* Status Summary Strip */}
          <div className="grid grid-cols-1 border border-hairline bg-ivory sm:grid-cols-2 lg:grid-cols-4">
            <div className="border-b border-hairline p-4 sm:border-r lg:border-b-0">
              <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Connection
              </div>
              <div
                className={`mt-1.5 flex items-center gap-2 font-mono text-[14px] font-semibold ${
                  isConnected ? 'text-emerald-700' : 'text-oxblood'
                }`}
              >
                {isConnected ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                <span>{isConnected ? 'Connected' : 'Unreachable'}</span>
              </div>
              <div className="mt-1 font-mono text-[11px] text-ink-muted">
                {report.latencyMs !== null ? `${report.latencyMs} ms round-trip` : 'No response'}
              </div>
            </div>

            <div className="border-b border-hairline p-4 lg:border-b-0 lg:border-r">
              <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Instance &amp; Region
              </div>
              <div className="mt-1.5 truncate font-mono text-[13.5px] font-semibold text-ink">
                {report.instance.instanceName}
              </div>
              <div className="mt-1 font-mono text-[11px] text-oxblood">
                {report.instance.region}
              </div>
            </div>

            <div className="border-b border-hairline p-4 sm:border-b-0 sm:border-r">
              <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Engine &amp; Size
              </div>
              <div className="mt-1.5 truncate font-mono text-[13.5px] font-semibold text-ink">
                {report.instance.postgresVersion}
              </div>
              <div className="mt-1 font-mono text-[11px] text-ink-muted tabular-nums">
                {formatBytes(report.instance.databaseSizeBytes)} used
              </div>
            </div>

            <div className="p-4">
              <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Active Pool
              </div>
              <div className="mt-1.5 font-mono text-[13.5px] font-semibold text-ink tabular-nums">
                {report.pool.total} / {report.pool.max} connections
              </div>
              <div className="mt-1 font-mono text-[11px] text-ink-muted tabular-nums">
                {report.pool.idle} idle · {report.pool.waiting} waiting
              </div>
            </div>
          </div>

          {report.errorMessage && (
            <div className="border border-oxblood/40 bg-oxblood/5 px-4 py-3 text-[13px] text-oxblood">
              {report.errorMessage}
            </div>
          )}

          {/* Instance Config + Environment Presence */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="border border-hairline bg-ivory p-5">
              <div className="mb-3 flex items-center gap-2 border-b border-hairline pb-2.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-oxblood">
                <Server size={13} />
                <span>Instance Configuration</span>
              </div>
              <dl className="space-y-2.5 text-[13px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-muted">GCP Project</dt>
                  <dd className="truncate font-mono text-[12px] font-medium text-ink">
                    {report.instance.projectId || '—'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-muted">Edition</dt>
                  <dd className="text-right font-medium text-ink">{report.instance.edition}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-muted">Database</dt>
                  <dd className="font-mono text-[12px] font-medium text-ink">
                    {report.instance.databaseName || '—'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-muted">Host Route</dt>
                  <dd className="font-mono text-[12px] text-ink">{report.instance.hostSummary}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-muted">Transport</dt>
                  <dd className="font-mono text-[12px] text-ink">{report.instance.sslMode}</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-hairline pt-2.5">
                  <dt className="text-ink-muted">Last Checked</dt>
                  <dd className="font-mono text-[11px] text-ink-muted tabular-nums">
                    {formatRelativeTime(report.checkedAt)}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="border border-hairline bg-ivory p-5">
              <div className="mb-3 flex items-center justify-between border-b border-hairline pb-2.5">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-oxblood">
                  <ShieldCheck size={13} />
                  <span>Runtime Variables</span>
                </span>
                <span className="font-mono text-[10px] text-ink-muted tabular-nums">
                  {configuredEnvCount}/{report.envFlags.length} set
                </span>
              </div>
              <div className="divide-y divide-hairline">
                {report.envFlags.map((flag) => (
                  <div
                    key={flag.key}
                    className="flex items-center justify-between gap-3 py-2 text-[12.5px]"
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-[11.5px] font-semibold text-ink">
                        {flag.key}
                      </span>
                      <span className="ml-2 hidden text-[12px] text-ink-muted sm:inline">
                        {flag.label}
                      </span>
                    </div>
                    <span
                      className={`shrink-0 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                        flag.isSet ? 'text-emerald-700' : 'text-oxblood'
                      }`}
                    >
                      {flag.isSet ? 'Configured' : 'Missing'}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-3 border-t border-hairline pt-2.5 text-[11.5px] leading-relaxed text-ink-muted">
                Credentials stay strictly on the server. Manage backups, scaling, and password
                rotation directly in Google Cloud Console.
              </p>
            </div>
          </div>

          {/* Tables + Section Sync */}
          {report.tables.length > 0 && (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="border border-hairline bg-ivory p-5 lg:col-span-4">
                <div className="mb-3 border-b border-hairline pb-2.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-oxblood">
                  Tables &amp; Row Counts
                </div>
                <div className="divide-y divide-hairline">
                  {report.tables.map((t) => (
                    <div
                      key={t.name}
                      className="flex items-center justify-between py-2.5 text-[13px]"
                    >
                      <span className="font-mono text-[12px] text-ink">{t.name}</span>
                      <span className="font-mono text-[13px] font-semibold text-oxblood tabular-nums">
                        {t.rowCount}
                      </span>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  disabled={syncing}
                  onClick={() => void handleSyncDefaults()}
                  className="mt-4 flex w-full items-center justify-center gap-2 border border-hairline bg-paper px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-ink transition-colors hover:border-oxblood hover:text-oxblood disabled:opacity-60"
                >
                  {syncing ? (
                    <Loader2 size={12} className="animate-spin" />
                  ) : (
                    <RefreshCw size={12} />
                  )}
                  <span>
                    {report.missingSectionKeys.length > 0
                      ? `Sync ${report.missingSectionKeys.length} Missing Section${report.missingSectionKeys.length === 1 ? '' : 's'}`
                      : 'Verify Default Sections'}
                  </span>
                </button>
              </div>

              <div className="border border-hairline bg-ivory p-5 lg:col-span-8">
                <div className="mb-3 flex items-center justify-between border-b border-hairline pb-2.5">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-oxblood">
                    CMS Sections Stored in PostgreSQL
                  </span>
                  <span className="font-mono text-[10px] text-ink-muted tabular-nums">
                    {report.sections.length} live
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[420px] border-collapse text-left text-[12.5px]">
                    <thead>
                      <tr className="border-b border-hairline font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        <th className="py-2 pr-3">Section Key</th>
                        <th className="py-2 pr-3">Last Updated By</th>
                        <th className="py-2 text-right">Updated</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-hairline">
                      {report.sections.map((sec) => (
                        <tr key={sec.sectionKey}>
                          <td className="py-2 pr-3 font-mono text-[12px] font-semibold text-ink">
                            {sec.sectionKey}
                          </td>
                          <td className="py-2 pr-3 truncate text-ink-muted">{sec.updatedBy}</td>
                          <td className="py-2 text-right font-mono text-[11px] text-ink-muted tabular-nums">
                            {formatRelativeTime(sec.updatedAt)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : null}
    </section>
  );
};
