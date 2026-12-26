import { useEffect, useState, type FormEvent } from 'react';
import { useAdminData } from '@/hooks/useAdminData';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { getAdminSiteSettings, saveAdminSiteSettings } from '@/services/admin-data';

export function AdminSettingsPage() {
  useDocumentTitle('Staff Console — Site Settings');
  const { data: settings, loading, error } = useAdminData(getAdminSiteSettings);
  const [values, setValues] = useState({ fest_name: '', edition: '', event_date: '', venue: '', registration_open: false, contact_email: '', contact_phone: '' });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!settings) return;
    const localDate = settings.event_date ? new Date(settings.event_date).toISOString().slice(0, 16) : '';
    setValues({ fest_name: settings.fest_name, edition: settings.edition ?? '', event_date: localDate, venue: settings.venue, registration_open: settings.registration_open, contact_email: settings.contact_email ?? '', contact_phone: settings.contact_phone ?? '' });
  }, [settings]);

  const save = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      await saveAdminSiteSettings({ ...values, edition: values.edition.trim() || null, event_date: values.event_date ? new Date(values.event_date).toISOString() : null, contact_email: values.contact_email.trim() || null, contact_phone: values.contact_phone.trim() || null });
      setMessage('Settings saved to Supabase.');
    } catch (cause) {
      setMessage(cause instanceof Error ? cause.message : 'Could not save settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="flex flex-col gap-gutter-lg rounded-sm border border-border-hairline bg-pure-white p-gutter-lg lg:p-gutter-xl">
      <h1 className="font-headline text-headline-md text-midnight-navy">Conference Site Settings</h1>
      {loading ? <p role="status">Loading site settings…</p> : null}
      {error ? <p role="alert" className="text-error">Could not load site settings: {error}</p> : null}
      {settings ? <form onSubmit={(event) => void save(event)} className="flex flex-col gap-gutter-lg">
        <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
          <label className="flex flex-col gap-1.5"><span className="font-label text-label-sm uppercase">Fest name</span><input required value={values.fest_name} onChange={(e) => setValues({ ...values, fest_name: e.target.value })} className="rounded-sm border border-light-outline-variant px-3 py-2" /></label>
          <label className="flex flex-col gap-1.5"><span className="font-label text-label-sm uppercase">Edition</span><input value={values.edition} onChange={(e) => setValues({ ...values, edition: e.target.value })} className="rounded-sm border border-light-outline-variant px-3 py-2" /></label>
          <label className="flex flex-col gap-1.5"><span className="font-label text-label-sm uppercase">Event date and time</span><input type="datetime-local" value={values.event_date} onChange={(e) => setValues({ ...values, event_date: e.target.value })} className="rounded-sm border border-light-outline-variant px-3 py-2" /></label>
          <label className="flex flex-col gap-1.5"><span className="font-label text-label-sm uppercase">Primary venue</span><input value={values.venue} onChange={(e) => setValues({ ...values, venue: e.target.value })} className="rounded-sm border border-light-outline-variant px-3 py-2" /></label>
          <label className="flex flex-col gap-1.5"><span className="font-label text-label-sm uppercase">Contact email</span><input type="email" value={values.contact_email} onChange={(e) => setValues({ ...values, contact_email: e.target.value })} className="rounded-sm border border-light-outline-variant px-3 py-2" /></label>
          <label className="flex flex-col gap-1.5"><span className="font-label text-label-sm uppercase">Contact phone</span><input value={values.contact_phone} onChange={(e) => setValues({ ...values, contact_phone: e.target.value })} className="rounded-sm border border-light-outline-variant px-3 py-2" /></label>
        </div>
        <label className="flex items-center gap-2"><input type="checkbox" checked={values.registration_open} onChange={(e) => setValues({ ...values, registration_open: e.target.checked })} /><span className="font-label text-label-md uppercase">Registration open</span></label>
        <div className="flex flex-wrap items-center gap-gutter-md"><button disabled={saving} type="submit" className="rounded-sm bg-midnight-navy px-gutter-lg py-2.5 font-label text-label-md uppercase text-pure-white disabled:opacity-50">{saving ? 'Saving…' : 'Save settings'}</button>{message ? <p role="status" className="text-body-sm">{message}</p> : null}</div>
      </form> : null}
    </section>
  );
}
