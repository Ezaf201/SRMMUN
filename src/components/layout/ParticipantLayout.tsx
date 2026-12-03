import { Link, Outlet } from 'react-router-dom';
import { Navbar } from '@/components/common/Navbar';
import { Footer } from '@/components/common/Footer';

export function ParticipantLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <Navbar />
      <div className="border-b border-border bg-surface/50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 text-sm sm:px-6 lg:px-8">
          <span className="font-medium text-ink">Participant Portal</span>
          <div className="flex items-center gap-4 text-ink-muted">
            <Link to="/dashboard" className="hover:text-ink">
              Dashboard
            </Link>
            <Link to="/register" className="hover:text-ink">
              New Registration
            </Link>
          </div>
        </div>
      </div>
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
