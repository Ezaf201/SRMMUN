import { useAdminData } from '@/hooks/useAdminData';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { getAdminCheckIns } from '@/services/admin-data';

export function AdminCheckInPage() {
  useDocumentTitle('Staff Console — QR Check-in');
  const { data: passes, loading, error } = useAdminData(getAdminCheckIns);
  const checked = (passes ?? []).filter((pass) => pass.checked_in);
  return (
    <section className="flex flex-col gap-gutter-md rounded-sm border border-border-hairline bg-pure-white p-gutter-lg lg:p-gutter-xl">
      <div className="flex flex-wrap items-center justify-between gap-3"><div><h1 className="font-headline text-headline-md text-midnight-navy">Gate Check-in</h1><p className="font-body text-body-md text-slate-accessible">Pass status read from Supabase. Check-in writes are not enabled yet.</p></div><span className="rounded-sm bg-ice-blue px-3 py-1 font-label text-label-sm uppercase">{checked.length} / {(passes ?? []).length} checked in</span></div>
      {loading ? <p role="status">Loading passes…</p> : null}
      {error ? <p role="alert" className="text-error">Could not load passes: {error}</p> : null}
      {!loading && !error && passes?.length === 0 ? <p className="py-4 text-slate-accessible">No passes have been issued.</p> : null}
      <div className="overflow-x-auto"><table className="w-full border-collapse text-left"><thead><tr className="border-b border-border-hairline bg-light-surface">{['Delegate', 'Registration', 'Entry status', 'Checked in at'].map((x) => <th key={x} className="p-3 font-label text-label-sm uppercase">{x}</th>)}</tr></thead><tbody className="divide-y divide-border-hairline">{(passes ?? []).map((pass) => { const reg = Array.isArray(pass.registrations) ? pass.registrations[0] : pass.registrations; return <tr key={pass.registration_id}><td className="p-3">{reg?.full_name ?? '—'}</td><td className="p-3 font-label text-label-sm">{reg?.registration_code ?? pass.registration_id}</td><td className="p-3">{pass.checked_in ? 'Checked in' : 'Not checked in'}</td><td className="p-3">{pass.checked_in_at ? `${new Date(pass.checked_in_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST` : '—'}</td></tr>; })}</tbody></table></div>
    </section>
  );
}
