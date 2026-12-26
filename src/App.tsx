import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { ParticipantLayout } from '@/components/layout/ParticipantLayout';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { AdminGuard } from '@/components/auth/AdminGuard';
import { Loader } from '@/components/common/Loader';

// Keep route pages in separate chunks so visitors download only the page they open.
const HomePage = lazy(() => import('@/pages/public/HomePage').then((m) => ({ default: m.HomePage })));
const AboutPage = lazy(() => import('@/pages/public/AboutPage').then((m) => ({ default: m.AboutPage })));
const EventsPage = lazy(() => import('@/pages/public/EventsPage').then((m) => ({ default: m.EventsPage })));
const EventDetailsPage = lazy(() => import('@/pages/public/EventDetailsPage').then((m) => ({ default: m.EventDetailsPage })));
const SchedulePage = lazy(() => import('@/pages/public/SchedulePage').then((m) => ({ default: m.SchedulePage })));
const SponsorsPage = lazy(() => import('@/pages/public/SponsorsPage').then((m) => ({ default: m.SponsorsPage })));
const RegisterPage = lazy(() => import('@/pages/public/RegisterPage').then((m) => ({ default: m.RegisterPage })));
const PaymentPage = lazy(() => import('@/pages/public/PaymentPage').then((m) => ({ default: m.PaymentPage })));
const ConfirmationPage = lazy(() => import('@/pages/public/ConfirmationPage').then((m) => ({ default: m.ConfirmationPage })));
const ContactPage = lazy(() => import('@/pages/public/ContactPage').then((m) => ({ default: m.ContactPage })));
const FaqPage = lazy(() => import('@/pages/public/FaqPage').then((m) => ({ default: m.FaqPage })));
const NotFoundPage = lazy(() => import('@/pages/public/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));
const ParticipantLoginPage = lazy(() => import('@/pages/participant/ParticipantLoginPage').then((m) => ({ default: m.ParticipantLoginPage })));
const ParticipantDashboardPage = lazy(() => import('@/pages/participant/ParticipantDashboardPage').then((m) => ({ default: m.ParticipantDashboardPage })));
const AdminLoginPage = lazy(() => import('@/pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage })));
const AdminOverviewPage = lazy(() => import('@/pages/admin/AdminOverviewPage').then((m) => ({ default: m.AdminOverviewPage })));
const AdminCheckInPage = lazy(() => import('@/pages/admin/AdminCheckInPage').then((m) => ({ default: m.AdminCheckInPage })));
const AdminRegistrationsPage = lazy(() => import('@/pages/admin/AdminRegistrationsPage').then((m) => ({ default: m.AdminRegistrationsPage })));
const AdminPaymentsPage = lazy(() => import('@/pages/admin/AdminPaymentsPage').then((m) => ({ default: m.AdminPaymentsPage })));
const AdminEventsPage = lazy(() => import('@/pages/admin/AdminEventsPage').then((m) => ({ default: m.AdminEventsPage })));
const AdminSponsorsPage = lazy(() => import('@/pages/admin/AdminSponsorsPage').then((m) => ({ default: m.AdminSponsorsPage })));
const AdminAnnouncementsPage = lazy(() => import('@/pages/admin/AdminAnnouncementsPage').then((m) => ({ default: m.AdminAnnouncementsPage })));
const AdminEnquiriesPage = lazy(() => import('@/pages/admin/AdminEnquiriesPage').then((m) => ({ default: m.AdminEnquiriesPage })));
const AdminTeamPage = lazy(() => import('@/pages/admin/AdminTeamPage').then((m) => ({ default: m.AdminTeamPage })));
const AdminSettingsPage = lazy(() => import('@/pages/admin/AdminSettingsPage').then((m) => ({ default: m.AdminSettingsPage })));
const AdminAuditLogsPage = lazy(() => import('@/pages/admin/AdminAuditLogsPage').then((m) => ({ default: m.AdminAuditLogsPage })));

// This file maps URLs to pages and wraps related pages in their shared layouts.
export function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loader fullScreen label="Loading page..." />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:slug" element={<EventDetailsPage />} />
          <Route path="/schedule" element={<SchedulePage />} />
          <Route path="/sponsors" element={<SponsorsPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/confirmation" element={<ConfirmationPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/login" element={<ParticipantLoginPage />} />
        </Route>

        <Route element={<ParticipantLayout />}>
          <Route path="/dashboard" element={<ParticipantDashboardPage />} />
        </Route>

        <Route path="/admin/login" element={<AdminLoginPage />} />

        {/* Every staff page sits behind a session + staff-profile check. */}
        <Route element={<AdminGuard />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminOverviewPage />} />
            <Route path="registrations" element={<AdminRegistrationsPage />} />
            <Route path="payments" element={<AdminPaymentsPage />} />
            <Route path="events" element={<AdminEventsPage />} />
            <Route path="sponsors" element={<AdminSponsorsPage />} />
            <Route path="announcements" element={<AdminAnnouncementsPage />} />
            <Route path="enquiries" element={<AdminEnquiriesPage />} />
            <Route path="check-in" element={<AdminCheckInPage />} />
            <Route path="team" element={<AdminTeamPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
            <Route path="audit-logs" element={<AdminAuditLogsPage />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Route>
        </Route>

        <Route element={<MainLayout />}>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
