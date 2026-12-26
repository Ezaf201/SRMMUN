import { useState } from 'react';
import { useAdminData } from '@/hooks/useAdminData';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { getAdminEvents, setEventRegistrationOpen } from '@/services/admin-data';

export function AdminEventsPage() {
  useDocumentTitle('Staff Console — Committees & Events');
  const { data: events, loading, error } = useAdminData(getAdminEvents);
  const [openOverrides, setOpenOverrides] = useState<Record<string, boolean>>({});
  const [busyId, setBusyId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const toggleRegistration = async (id: string, open: boolean) => {
    setBusyId(id);
    setActionError(null);
    try {
      await setEventRegistrationOpen(id, !open);
      setOpenOverrides((current) => ({ ...current, [id]: !open }));
    } catch (cause) {
      setActionError(cause instanceof Error ? cause.message : 'Could not update registration status.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <section className="flex flex-col gap-gutter-md rounded-sm border border-border-hairline bg-pure-white p-gutter-lg lg:p-gutter-xl">
      <div className="border-b border-border-hairline pb-gutter-md"><h1 className="font-headline text-headline-md text-midnight-navy">Committees &amp; Conference Events</h1><p className="font-body text-body-md text-light-on-surface-variant">Event details and registration settings read from Supabase.</p></div>
      {loading ? <p role="status">Loading events…</p> : null}
      {error ? <p role="alert" className="text-error">Could not load events: {error}</p> : null}
      {actionError ? <p role="alert" className="text-error">{actionError}</p> : null}
      {!loading && !error && events?.length === 0 ? <p className="py-4 text-slate-accessible">No events found.</p> : null}
      <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">{(events ?? []).map((event) => { const open = openOverrides[event.id] ?? event.registration_open; return <article key={event.id} className="flex flex-col gap-2 rounded-sm border border-border-hairline p-gutter-md"><h2 className="font-headline text-title-lg text-midnight-navy">{event.title}</h2><p className="font-label text-label-sm uppercase text-slate-accessible">{event.category} · {event.slug}</p><p className="font-body text-label-md">Fee: {event.fee_paise == null ? 'Not set' : `₹${(event.fee_paise / 100).toFixed(2)}`} · Seat limit: {event.capacity ?? 'Unlimited'}</p><p className="font-label text-label-sm uppercase">{open ? 'Registration open' : 'Registration closed'} · {event.is_published ? 'Published' : 'Draft'}</p><button type="button" disabled={busyId === event.id} onClick={() => void toggleRegistration(event.id, open)} className="self-start rounded-sm border border-midnight-navy px-3 py-1.5 font-label text-label-sm uppercase text-midnight-navy disabled:opacity-50">{busyId === event.id ? 'Saving…' : open ? 'Close registration' : 'Open registration'}</button></article>; })}</div>
    </section>
  );
}
