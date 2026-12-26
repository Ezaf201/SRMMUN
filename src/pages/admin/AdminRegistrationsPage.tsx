import { useAdminData } from '@/hooks/useAdminData';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { getAdminRegistrations } from '@/services/admin-data';

export function AdminRegistrationsPage() {
  useDocumentTitle('Staff Console — Registrations');
  const { data: registrations, loading, error } = useAdminData(getAdminRegistrations);
  return (
    <section className="flex flex-col gap-gutter-md rounded-sm border border-border-hairline bg-pure-white p-gutter-lg lg:p-gutter-xl">
      <h1 className="font-headline text-headline-md text-midnight-navy">Delegate Registrations</h1>
      <p className="font-body text-body-md text-slate-accessible">Participant records from Supabase. Non-SRM institution names are shown as entered; no College ID is collected.</p>
      {loading ? <p role="status">Loading registrations…</p> : null}
      {error ? <p role="alert" className="text-error">Could not load registrations: {error}</p> : null}
      {!loading && !error && registrations?.length === 0 ? <p className="py-4 text-slate-accessible">No registrations found.</p> : null}
      <div className="overflow-x-auto"><table className="w-full border-collapse text-left"><thead><tr className="border-b border-border-hairline bg-light-surface">{['Code', 'Delegate', 'Email', 'Institution', 'Event', 'Status', 'Email verified'].map((x) => <th key={x} className="p-3 font-label text-label-sm uppercase">{x}</th>)}</tr></thead><tbody className="divide-y divide-border-hairline">{(registrations ?? []).map((row) => { const event = Array.isArray(row.events) ? row.events[0] : row.events; return <tr key={row.id}><td className="p-3 font-label text-label-sm">{row.registration_code}</td><td className="p-3">{row.full_name}</td><td className="p-3">{row.email}</td><td className="p-3">{row.institution_type === 'SRM' ? `SRM · ${row.institution_name}` : `Non-SRM · ${row.institution_name}`}</td><td className="p-3">{event?.title ?? '—'}</td><td className="p-3">{row.status}</td><td className="p-3">{row.email_verified_at ? 'Yes' : 'No'}</td></tr>; })}</tbody></table></div>
    </section>
  );
}
