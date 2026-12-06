import { Link, Outlet } from 'react-router-dom';
import { Navbar } from '@/components/common/Navbar';
import { Footer } from '@/components/common/Footer';

export function ParticipantLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-light-surface text-light-on-surface">
      <Navbar />
      <div className="border-b border-border-hairline bg-pure-white">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-2 px-gutter-md py-3 font-label text-label-md uppercase lg:px-gutter-lg">
          <span className="text-midnight-navy">Delegate Portal</span>
          <div className="flex items-center gap-gutter-lg text-navy-70">
            <Link to="/dashboard" className="hover:text-midnight-navy">
              Dashboard
            </Link>
            <Link to="/login" className="hover:text-midnight-navy">
              /login OTP
            </Link>
            <Link to="/register" className="hover:text-midnight-navy">
              New Registration
            </Link>
          </div>
        </div>
      </div>
      <main className="mx-auto w-full max-w-[1360px] flex-1 px-gutter-md py-gutter-xl lg:px-gutter-lg">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
