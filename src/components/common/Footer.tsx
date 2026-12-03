import { Link } from 'react-router-dom';
import { publicEnv } from '@/services/env';

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <p className="font-display text-lg font-bold text-ink">
            {publicEnv.appName}
          </p>
          <p className="mt-2 max-w-md text-sm text-ink-muted">
            Official festival portal for events, schedules, registrations, and
            participant entry passes. Fest branding, dates, and official contacts
            are configured by the organizing team.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
            Explore
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-ink-muted">
            <li>
              <Link to="/events" className="hover:text-ink">
                Events
              </Link>
            </li>
            <li>
              <Link to="/schedule" className="hover:text-ink">
                Schedule
              </Link>
            </li>
            <li>
              <Link to="/sponsors" className="hover:text-ink">
                Sponsors
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-ink">
                FAQ & Policies
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
            Participants & Staff
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-ink-muted">
            <li>
              <Link to="/register" className="hover:text-ink">
                Register Now
              </Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-ink">
                Participant Login
              </Link>
            </li>
            <li>
              <Link to="/dashboard" className="hover:text-ink">
                Participant Dashboard
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-ink">
                Contact Organizers
              </Link>
            </li>
            <li>
              <Link to="/admin/login" className="hover:text-ink">
                Staff Portal
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/70 px-4 py-4 text-center text-xs text-ink-muted">
        {publicEnv.appName} • Built for Milestone 1 Foundation
      </div>
    </footer>
  );
}
