import { useState } from 'react';
import { useAdminData } from '@/hooks/useAdminData';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { getAdminAuditLogs } from '@/services/admin-data';

type AuditFilter = 'all' | 'webhook' | 'rbac';

export function AdminAuditLogsPage() {
  useDocumentTitle('Staff Console — Audit Logs');
  const { data: entries, loading, error } = useAdminData(getAdminAuditLogs);
  const [filter, setFilter] = useState<AuditFilter>('all');

  const visibleEntries = (entries ?? []).filter((entry) => {
    if (filter === 'all') return true;
    return filter === 'webhook'
      ? entry.entity_type.toLowerCase().includes('webhook')
      : entry.entity_type.toLowerCase() !== 'webhook';
  });

  return (
    <section className="flex flex-col gap-gutter-md rounded-sm border border-border-hairline bg-pure-white p-gutter-lg lg:p-gutter-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-hairline pb-gutter-md">
        <h1 className="font-headline text-headline-md text-midnight-navy">Staff Audit Trail</h1>
        <div className="flex flex-wrap items-center gap-2">
          {(['all', 'webhook', 'rbac'] as const).map((value) => (
            <button key={value} type="button" onClick={() => setFilter(value)} className={`rounded-sm px-3 py-1 font-label text-label-sm uppercase ${filter === value ? 'bg-midnight-navy text-pure-white' : 'border border-border-hairline bg-light-surface text-navy-70'}`}>
              {value === 'rbac' ? 'Staff activity' : value}
            </button>
          ))}
        </div>
      </div>
      {loading ? <p role="status">Loading audit records…</p> : null}
      {error ? <p role="alert" className="text-error">Could not load audit records: {error}</p> : null}
      {!loading && !error && visibleEntries.length === 0 ? <p className="py-4 text-slate-accessible">No audit records are available.</p> : null}
      <div className="divide-y divide-border-hairline">
        {visibleEntries.map((entry) => (
          <div key={entry.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
            <div>
              <p className="font-body text-body-md text-midnight-navy">{entry.action}</p>
              <p className="font-label text-label-sm text-slate-accessible">{entry.entity_type}{entry.entity_id ? ` • ${entry.entity_id}` : ''}</p>
            </div>
            <time className="font-label text-label-sm tabular-nums text-slate-accessible" dateTime={entry.created_at}>
              {new Date(entry.created_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
            </time>
          </div>
        ))}
      </div>
    </section>
  );
}
