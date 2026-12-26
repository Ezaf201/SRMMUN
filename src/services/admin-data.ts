import { requireSupabase } from '@/services/supabase';

/** Read-only staff queries. Row visibility is still enforced by Supabase RLS. */
export async function getAdminAuditLogs() {
  const { data, error } = await requireSupabase()
    .from('audit_logs')
    .select('id,action,entity_type,entity_id,metadata,created_at,actor_profile_id')
    .order('created_at', { ascending: false })
    .limit(200);
  if (error) throw error;
  return data ?? [];
}

export async function getAdminEnquiries() {
  const { data, error } = await requireSupabase()
    .from('contact_enquiries')
    .select('id,name,email,subject,message,enquiry_type,status,created_at')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function getAdminAnnouncements() {
  const { data, error } = await requireSupabase()
    .from('announcements')
    .select('id,title,content,published,published_at,created_at')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function getAdminEvents() {
  const { data, error } = await requireSupabase()
    .from('events')
    .select('id,title,slug,category,fee_paise,capacity,registration_open,is_published,is_featured,display_order')
    .order('display_order', { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function getAdminSponsors() {
  const { data, error } = await requireSupabase()
    .from('sponsors')
    .select('id,name,tier,description,is_active,website_url,logo_path')
    .order('name', { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function getAdminTeam() {
  const { data, error } = await requireSupabase()
    .from('profiles')
    .select('id,full_name,email,role,created_at')
    .order('full_name', { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function getAdminRegistrations() {
  const { data, error } = await requireSupabase()
    .from('registrations')
    .select('id,registration_code,event_id,full_name,email,institution_type,institution_name,email_verified_at,status,amount_paise,created_at,events(title)')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function getAdminPayments() {
  const { data, error } = await requireSupabase()
    .from('payments')
    .select('registration_id,status,amount_paise,currency,created_at,registrations(full_name,email,registration_code)')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function getAdminCheckIns() {
  const { data, error } = await requireSupabase()
    .from('participant_passes')
    .select('registration_id,checked_in,checked_in_at,registrations(full_name,registration_code)')
    .order('checked_in_at', { ascending: false, nullsFirst: false });
  if (error) throw error;
  return data ?? [];
}

export async function getAdminSiteSettings() {
  const { data, error } = await requireSupabase()
    .from('site_settings')
    .select('id,fest_name,edition,event_date,venue,registration_open,contact_email,contact_phone')
    .eq('singleton', true)
    .single();
  if (error) throw error;
  return data;
}

export async function getAdminSummary() {
  const client = requireSupabase();
  const [registrations, payments, passes] = await Promise.all([
    client.from('registrations').select('status'),
    client.from('payments').select('status,amount_paise'),
    client.from('participant_passes').select('checked_in'),
  ]);
  if (registrations.error) throw registrations.error;
  if (payments.error) throw payments.error;
  if (passes.error) throw passes.error;
  const registrationRows = registrations.data ?? [];
  const paymentRows = payments.data ?? [];
  return {
    totalRegistrations: registrationRows.length,
    confirmed: registrationRows.filter((row) => row.status === 'CONFIRMED').length,
    pending: registrationRows.filter((row) => row.status === 'PENDING').length,
    checkedIn: (passes.data ?? []).filter((row) => row.checked_in).length,
    capturedRevenuePaise: paymentRows.filter((row) => row.status === 'CAPTURED').reduce((total, row) => total + row.amount_paise, 0),
  };
}

export async function setEventRegistrationOpen(id: string, open: boolean) {
  const { error } = await requireSupabase()
    .from('events')
    .update({ registration_open: open })
    .eq('id', id)
    .select('id')
    .single();
  if (error) throw error;
}

export async function setSponsorActive(id: string, active: boolean) {
  const { error } = await requireSupabase()
    .from('sponsors')
    .update({ is_active: active })
    .eq('id', id)
    .select('id')
    .single();
  if (error) throw error;
}

export async function publishAdminAnnouncement(title: string, content: string) {
  const { data, error } = await requireSupabase()
    .from('announcements')
    .insert({ title, content, published: true, published_at: new Date().toISOString() })
    .select('id,title,content,published,published_at,created_at')
    .single();
  if (error) throw error;
  return data;
}

export async function setEnquiryStatus(id: string, status: 'NEW' | 'RESOLVED') {
  const { error } = await requireSupabase()
    .from('contact_enquiries')
    .update({ status })
    .eq('id', id)
    .select('id')
    .single();
  if (error) throw error;
}

export async function saveAdminSiteSettings(values: {
  fest_name: string;
  edition: string | null;
  event_date: string | null;
  venue: string;
  registration_open: boolean;
  contact_email: string | null;
  contact_phone: string | null;
}) {
  const { error } = await requireSupabase()
    .from('site_settings')
    .update(values)
    .eq('singleton', true)
    .select('id')
    .single();
  if (error) throw error;
}
