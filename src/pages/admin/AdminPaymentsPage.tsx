import { useAdminData } from '@/hooks/useAdminData';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { getAdminPayments } from '@/services/admin-data';

export function AdminPaymentsPage() {
  useDocumentTitle('Staff Console — Payments & Reconciliation');
  const { data: payments, loading, error } = useAdminData(getAdminPayments);
  return (
    <section className="flex flex-col gap-gutter-md rounded-sm border border-border-hairline bg-pure-white p-gutter-lg lg:p-gutter-xl">
      <h1 className="font-headline text-headline-md text-midnight-navy">Payments Ledger</h1>
      <p className="font-body text-body-md text-slate-accessible">Payment rows from Supabase. Reconciliation and refunds are not enabled here.</p>
      {loading ? <p role="status">Loading payments…</p> : null}
      {error ? <p role="alert" className="text-error">Could not load payments: {error}</p> : null}
      {!loading && !error && payments?.length === 0 ? <p className="py-4 text-slate-accessible">No payment records found.</p> : null}
      <div className="overflow-x-auto"><table className="w-full border-collapse text-left"><thead><tr className="border-b border-border-hairline bg-light-surface">{['Delegate', 'Registration', 'Amount', 'Currency', 'Status', 'Created'].map((x) => <th key={x} className="p-3 font-label text-label-sm uppercase">{x}</th>)}</tr></thead><tbody className="divide-y divide-border-hairline">{(payments ?? []).map((row) => { const registration = Array.isArray(row.registrations) ? row.registrations[0] : row.registrations; return <tr key={`${row.registration_id}-${row.created_at}`}><td className="p-3">{registration?.full_name ?? registration?.email ?? '—'}</td><td className="p-3 font-label text-label-sm">{registration?.registration_code ?? row.registration_id}</td><td className="p-3">₹{(row.amount_paise / 100).toFixed(2)}</td><td className="p-3">{row.currency}</td><td className="p-3">{row.status}</td><td className="p-3">{new Date(row.created_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</td></tr>; })}</tbody></table></div>
    </section>
  );
}
