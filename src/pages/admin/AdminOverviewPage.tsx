import { useAdminData } from '@/hooks/useAdminData';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { getAdminSummary } from '@/services/admin-data';

export function AdminOverviewPage() {
  useDocumentTitle('Staff Console — Overview');
  const { data: summary, loading, error } = useAdminData(getAdminSummary);
  const cards = [
    { label: 'Registrations', value: summary?.totalRegistrations ?? '—', detail: `${summary?.confirmed ?? 0} confirmed` },
    { label: 'Awaiting payment', value: summary?.pending ?? '—', detail: 'Pending registrations' },
    { label: 'QR checked in', value: summary?.checkedIn ?? '—', detail: 'Issued passes scanned' },
    { label: 'Captured revenue', value: summary ? `₹${(summary.capturedRevenuePaise / 100).toFixed(2)}` : '—', detail: 'Captured payment records' },
  ];
  return (
    <section className="flex flex-col gap-gutter-xl">
      {loading ? <p role="status">Loading operational totals…</p> : null}
      {error ? <p role="alert" className="text-error">Could not load dashboard totals: {error}</p> : null}
      <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 xl:grid-cols-4" aria-label="Conference Operational Metrics">
        {cards.map((card) => <article key={card.label} className="flex flex-col gap-1 rounded-sm border border-border-hairline bg-pure-white p-gutter-lg"><span className="font-label text-label-sm uppercase text-navy-70">{card.label}</span><span className="font-headline text-headline-md tabular-nums text-midnight-navy">{card.value}</span><span className="font-label text-label-sm text-slate-accessible">{card.detail}</span></article>)}
      </div>
    </section>
  );
}
