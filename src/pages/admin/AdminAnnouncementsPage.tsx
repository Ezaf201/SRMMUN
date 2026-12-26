import { useState, type FormEvent } from 'react';
import { useAdminData } from '@/hooks/useAdminData';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { getAdminAnnouncements, publishAdminAnnouncement } from '@/services/admin-data';

type NewAnnouncement = { id: string; title: string; content: string; published: boolean; published_at: string; created_at: string };

export function AdminAnnouncementsPage() {
  useDocumentTitle('Staff Console — Announcements');
  const { data: announcements, loading, error } = useAdminData(getAdminAnnouncements);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [created, setCreated] = useState<NewAnnouncement[]>([]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handlePublish = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const announcement = await publishAdminAnnouncement(title.trim(), content.trim());
      setCreated((rows) => [announcement, ...rows]);
      setTitle('');
      setContent('');
      setMessage('Announcement published.');
    } catch (cause) {
      setMessage(cause instanceof Error ? cause.message : 'Could not publish announcement.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="flex flex-col gap-gutter-lg rounded-sm border border-border-hairline bg-pure-white p-gutter-lg lg:p-gutter-xl">
      <h1 className="font-headline text-headline-md text-midnight-navy">Delegate Announcements &amp; Bulletins</h1>
      <form onSubmit={handlePublish} className="flex flex-col gap-3 rounded-sm border border-border-hairline p-gutter-md">
        <label className="flex flex-col gap-1"><span className="font-label text-label-sm uppercase">Title</span><input required maxLength={160} value={title} onChange={(event) => setTitle(event.target.value)} className="rounded-sm border border-light-outline-variant px-3 py-2" /></label>
        <label className="flex flex-col gap-1"><span className="font-label text-label-sm uppercase">Announcement</span><textarea required maxLength={5000} rows={4} value={content} onChange={(event) => setContent(event.target.value)} className="rounded-sm border border-light-outline-variant px-3 py-2" /></label>
        <button disabled={saving} type="submit" className="self-start rounded-sm bg-midnight-navy px-gutter-lg py-2.5 font-label text-label-md uppercase text-pure-white disabled:opacity-50">{saving ? 'Publishing…' : 'Publish announcement'}</button>
        {message ? <p role="status" className="text-body-sm">{message}</p> : null}
      </form>
      {loading ? <p role="status">Loading announcements…</p> : null}
      {error ? <p role="alert" className="text-error">Could not load announcements: {error}</p> : null}
      {!loading && !error && announcements?.length === 0 ? <p className="py-4 text-slate-accessible">No announcements have been created.</p> : null}
      <ul className="divide-y divide-border-hairline">
        {[...created, ...(announcements ?? [])].map((item) => (
          <li key={item.id} className="flex flex-col gap-2 py-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-title text-title-md text-midnight-navy">{item.title}</h2>
              <span className={`rounded-sm px-2.5 py-0.5 font-label text-label-sm uppercase ${item.published ? 'bg-success text-on-success' : 'bg-warning text-on-warning'}`}>{item.published ? 'Published' : 'Draft'}</span>
            </div>
            <p className="whitespace-pre-wrap font-body text-body-md text-midnight-navy">{item.content}</p>
            <time className="font-label text-label-sm text-slate-accessible" dateTime={item.published_at ?? item.created_at}>{item.published_at ? new Date(item.published_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) : 'Not published'}</time>
          </li>
        ))}
      </ul>
    </section>
  );
}
