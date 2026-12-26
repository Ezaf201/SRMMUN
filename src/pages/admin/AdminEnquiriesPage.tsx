import { useState } from 'react';
import { useAdminData } from '@/hooks/useAdminData';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { getAdminEnquiries, setEnquiryStatus } from '@/services/admin-data';

export function AdminEnquiriesPage() {
  useDocumentTitle('Staff Console — Enquiries');
  const { data: enquiries, loading, error } = useAdminData(getAdminEnquiries);
  const [resolvedIds, setResolvedIds] = useState<string[]>([]);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const resolve = async (id: string) => {
    setBusyId(id);
    setActionError(null);
    try {
      await setEnquiryStatus(id, 'RESOLVED');
      setResolvedIds((current) => [...current, id]);
    } catch (cause) {
      setActionError(cause instanceof Error ? cause.message : 'Could not resolve enquiry.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <section className="flex flex-col gap-gutter-md rounded-sm border border-border-hairline bg-pure-white p-gutter-lg lg:p-gutter-xl">
      <h1 className="font-headline text-headline-md text-midnight-navy">Delegate &amp; Faculty Enquiries</h1>
      {loading ? <p role="status">Loading enquiries…</p> : null}
      {error ? <p role="alert" className="text-error">Could not load enquiries: {error}</p> : null}
      {actionError ? <p role="alert" className="text-error">{actionError}</p> : null}
      {!loading && !error && enquiries?.length === 0 ? <p className="py-4 text-slate-accessible">No enquiries have been submitted.</p> : null}
      <div className="divide-y divide-border-hairline">
        {(enquiries ?? []).map((item) => {
          const resolved = item.status === 'RESOLVED' || resolvedIds.includes(item.id);
          return (
          <article key={item.id} className="flex flex-col gap-2 py-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-title text-title-md text-midnight-navy">{item.subject}</h2>
                <p className="font-body text-label-md text-slate-accessible">{item.name} · {item.email} · {item.enquiry_type}</p>
              </div>
              {resolved ? <span className="rounded-sm bg-success px-2.5 py-1 font-label text-label-sm uppercase text-on-success">Resolved</span> : <button type="button" disabled={busyId === item.id} onClick={() => void resolve(item.id)} className="rounded-sm bg-midnight-navy px-3 py-1.5 font-label text-label-sm uppercase text-pure-white disabled:opacity-50">{busyId === item.id ? 'Saving…' : 'Mark resolved'}</button>}
            </div>
            <p className="whitespace-pre-wrap font-body text-body-md text-midnight-navy">{item.message}</p>
            <time className="font-label text-label-sm text-slate-accessible" dateTime={item.created_at}>{new Date(item.created_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</time>
          </article>
          );
        })}
      </div>
    </section>
  );
}
