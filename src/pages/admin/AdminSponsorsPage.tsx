import { useState } from 'react';
import { useAdminData } from '@/hooks/useAdminData';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { getAdminSponsors, setSponsorActive } from '@/services/admin-data';

export function AdminSponsorsPage() {
  useDocumentTitle('Staff Console — Sponsors & Ads');
  const { data: sponsors, loading, error } = useAdminData(getAdminSponsors);
  const [activeOverrides, setActiveOverrides] = useState<Record<string, boolean>>({});
  const [busyId, setBusyId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const toggleActive = async (id: string, active: boolean) => {
    setBusyId(id);
    setActionError(null);
    try {
      await setSponsorActive(id, !active);
      setActiveOverrides((current) => ({ ...current, [id]: !active }));
    } catch (cause) {
      setActionError(cause instanceof Error ? cause.message : 'Could not update sponsor status.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <section className="flex flex-col gap-gutter-md rounded-sm border border-border-hairline bg-pure-white p-gutter-lg lg:p-gutter-xl">
      <div className="border-b border-border-hairline pb-gutter-md"><h1 className="font-headline text-headline-md text-midnight-navy">Sponsors &amp; Placement Slots</h1><p className="font-body text-body-md text-light-on-surface-variant">Sponsor details and active status are saved in Supabase.</p></div>
      {loading ? <p role="status">Loading sponsors…</p> : null}
      {error ? <p role="alert" className="text-error">Could not load sponsors: {error}</p> : null}
      {actionError ? <p role="alert" className="text-error">{actionError}</p> : null}
      {!loading && !error && sponsors?.length === 0 ? <p className="py-4 text-slate-accessible">No sponsors found.</p> : null}
      <div className="divide-y divide-border-hairline">{(sponsors ?? []).map((sponsor) => { const active = activeOverrides[sponsor.id] ?? sponsor.is_active; return <article key={sponsor.id} className="flex flex-wrap items-center justify-between gap-4 py-3"><div><h2 className="font-title text-title-md text-midnight-navy">{sponsor.name}</h2><p className="font-body text-label-md text-slate-accessible">{sponsor.tier}{sponsor.website_url ? ` · ${sponsor.website_url}` : ''}</p>{sponsor.description ? <p className="mt-1 font-body text-body-sm">{sponsor.description}</p> : null}</div><button type="button" disabled={busyId === sponsor.id} onClick={() => void toggleActive(sponsor.id, active)} className={`rounded-sm px-3 py-1.5 font-label text-label-sm uppercase disabled:opacity-50 ${active ? 'bg-success text-on-success' : 'bg-warning text-on-warning'}`}>{busyId === sponsor.id ? 'Saving…' : active ? 'Active · click to hide' : 'Inactive · click to show'}</button></article>; })}</div>
    </section>
  );
}
