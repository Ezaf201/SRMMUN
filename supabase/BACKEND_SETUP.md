# Supabase backend setup

## Connect the frontend

1. Create a Supabase project.
2. Copy its Project URL and publishable key (or legacy anon key) into `.env.local` as `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.
3. Never put a `service_role` / secret key or Razorpay secret in a `VITE_*` variable.

The frontend client is in `src/services/supabase.ts`; public event/settings reads are in `src/services/public-data.ts`.

The pinned `@supabase/supabase-js` dependency in `package.json` is the browser SDK used by that client. `package-lock.json` records the exact dependency tree so teammates install the same versions; JSON files do not support comments.

## Apply schema and create storage buckets

Use Supabase CLI after installing it and linking the project, or paste the migration contents into the SQL editor in filename order:

1. `migrations/202612030001_initial_schema.sql`
2. `migrations/202612030002_rls_policies.sql`
3. `migrations/20261207091319_storage_buckets.sql`
4. `migrations/20261207091716_storage_write_lockdown.sql`
5. `migrations/20261207092011_storage_write_policies.sql`
6. `migrations/20261207092114_move_staff_helpers_private.sql`

This creates `fest-public` (public images and PDFs, up to 10 MB) and `college-ids` (private images, up to 5 MB). Browser clients can read public assets but cannot upload, edit, or delete objects. Private identity files remain inaccessible until role-checked signed-URL Edge Functions are implemented.

## Edge Function secrets

Set the following with Supabase Function secrets; do not commit them:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `RESEND_API_KEY`
- `OTP_FROM_EMAIL`
- `APP_ORIGIN`

Deploy `send-email-otp`, `verify-email-otp`, and `create-registration` after applying migrations. Configure Supabase Auth email OTP for participant dashboard sign-in separately. Razorpay order/verification/webhook functions are not implemented yet.

## First staff account

Public sign-up is not part of the staff UI. Create the initial staff user in Supabase Dashboard → Authentication → Users, then run this once in the SQL Editor, replacing the name and email:

```sql
insert into public.profiles (id, full_name, email, role)
select id, 'Your Name', email, 'SUPER_ADMIN'::public.staff_role
from auth.users
where lower(email) = lower('you@example.com');
```

Only accounts with a matching `profiles` row can sign in to `/admin`. Until staff provisioning is implemented, the project owner must create each staff user and profile manually. Do not add public profile sign-up.

## Important current limitation

`create-registration` calls an atomic `create_pending_registration` Postgres RPC. That RPC is intentionally not included until organizers confirm duplicate-registration and pending-capacity reservation/expiry rules. The function will fail closed until the RPC is added. The OTP verification token is a short-lived bearer credential; keep it in memory during registration and do not store it in local storage. The current OTP sender/verification functions are scaffolding and need security review plus rate-limit hardening before public use.
