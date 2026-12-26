-- Grant only the columns used by the non-payment staff editing screens.
-- Existing RLS policies still decide which staff roles may change each row.
-- Payment and check-in writes intentionally remain unavailable here.

grant update (registration_open) on public.events to authenticated;
grant update (is_active) on public.sponsors to authenticated;

grant insert (title, content, published, published_at)
  on public.announcements to authenticated;
grant update (title, content, published, published_at)
  on public.announcements to authenticated;

grant update (status) on public.contact_enquiries to authenticated;

grant update (
  fest_name,
  edition,
  event_date,
  venue,
  registration_open,
  contact_email,
  contact_phone
) on public.site_settings to authenticated;
