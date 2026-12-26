import { useAdminData } from '@/hooks/useAdminData';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { getAdminTeam } from '@/services/admin-data';

export function AdminTeamPage() {
  useDocumentTitle('Staff Console — Team Access & RBAC');
  const { data: staff, loading, error } = useAdminData(getAdminTeam);

  return (
    <section className="flex flex-col gap-gutter-md rounded-sm border border-border-hairline bg-pure-white p-gutter-lg lg:p-gutter-xl">
      <div className="border-b border-border-hairline pb-gutter-md">
        <h1 className="font-headline text-headline-md text-midnight-navy">Team Access &amp; Staff RBAC</h1>
        <p className="font-body text-body-md text-light-on-surface-variant">Staff profiles and roles read from Supabase. Account provisioning is managed separately.</p>
      </div>
      {loading ? <p role="status">Loading staff profiles…</p> : null}
      {error ? <p role="alert" className="text-error">Could not load staff profiles: {error}</p> : null}
      {!loading && !error && staff?.length === 0 ? <p className="py-4 text-slate-accessible">No staff profiles found.</p> : null}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead><tr className="border-b border-border-hairline bg-light-surface"><th className="p-gutter-md font-label text-label-md uppercase">Staff Member</th><th className="p-gutter-md font-label text-label-md uppercase">Role</th><th className="p-gutter-md font-label text-label-md uppercase">Profile Created</th></tr></thead>
          <tbody className="divide-y divide-border-hairline">{(staff ?? []).map((member) => <tr key={member.id}><td className="p-gutter-md font-body text-body-md text-midnight-navy">{member.full_name}<span className="block text-label-md text-slate-accessible">{member.email}</span></td><td className="p-gutter-md font-label text-label-sm uppercase text-navy-70">{member.role.replaceAll('_', ' ')}</td><td className="p-gutter-md font-label text-label-sm text-slate-accessible">{new Date(member.created_at).toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata' })}</td></tr>)}</tbody>
        </table>
      </div>
    </section>
  );
}
