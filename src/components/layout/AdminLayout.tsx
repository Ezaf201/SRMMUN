import { Link, Outlet } from 'react-router-dom';
import { publicEnv } from '@/services/env';

const adminNavItems = [
  { label: 'Overview', path: '/admin' },
  { label: 'Registrations', path: '/admin/registrations' },
  { label: 'Payments', path: '/admin/payments' },
  { label: 'Events', path: '/admin/events' },
  { label: 'Sponsors & Ads', path: '/admin/sponsors' },
  { label: 'Announcements', path: '/admin/announcements' },
  { label: 'Enquiries', path: '/admin/enquiries' },
  { label: 'QR Check-in', path: '/admin/check-in' },
  { label: 'Team Access', path: '/admin/team' },
  { label: 'Site Settings', path: '/admin/settings' },
  { label: 'Audit Logs', path: '/admin/audit-logs' },
];

export function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-canvas text-ink">
      <aside className="hidden w-64 shrink-0 border-r border-border bg-surface p-5 lg:block">
        <div className="mb-6">
          <Link to="/" className="font-display text-base font-bold text-ink">
            {publicEnv.appName}
          </Link>
          <p className="mt-1 text-xs text-ink-muted">Staff Admin Console</p>
        </div>
        <nav aria-label="Admin navigation" className="space-y-1">
          {adminNavItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="block rounded-lg px-3 py-2 text-sm text-ink-muted transition-colors hover:bg-surface-elevated hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-border bg-surface/50 px-4 sm:px-6">
          <span className="font-display text-sm font-semibold text-ink">
            Admin Workspace (RBAC enforced in Milestone 3 & 6)
          </span>
          <Link
            to="/admin/login"
            className="text-xs font-medium text-ink-muted hover:text-ink"
          >
            Staff Sign-in
          </Link>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
