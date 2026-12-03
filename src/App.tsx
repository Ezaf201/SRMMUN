import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { ParticipantLayout } from '@/components/layout/ParticipantLayout';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { HomePage } from '@/pages/public/HomePage';
import { AboutPage } from '@/pages/public/AboutPage';
import { EventsPage } from '@/pages/public/EventsPage';
import { EventDetailsPage } from '@/pages/public/EventDetailsPage';
import { SchedulePage } from '@/pages/public/SchedulePage';
import { SponsorsPage } from '@/pages/public/SponsorsPage';
import { RegisterPage } from '@/pages/public/RegisterPage';
import { PaymentPage } from '@/pages/public/PaymentPage';
import { ConfirmationPage } from '@/pages/public/ConfirmationPage';
import { ContactPage } from '@/pages/public/ContactPage';
import { FaqPage } from '@/pages/public/FaqPage';
import { NotFoundPage } from '@/pages/public/NotFoundPage';
import { ParticipantLoginPage } from '@/pages/participant/ParticipantLoginPage';
import { ParticipantDashboardPage } from '@/pages/participant/ParticipantDashboardPage';
import { AdminLoginPage } from '@/pages/admin/AdminLoginPage';
import { AdminModuleStub } from '@/pages/admin/AdminModuleStub';

export function App() {
  return (
    <BrowserRouter>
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

        <Route path="/admin" element={<AdminLayout />}>
          <Route
            index
            element={
              <AdminModuleStub
                title="Admin Overview"
                routePath="/admin"
                description="Registration counts, revenue totals, event-wise stats, and recent activity."
              />
            }
          />
          <Route
            path="registrations"
            element={
              <AdminModuleStub
                title="Registrations & ID Review"
                routePath="/admin/registrations"
                description="Search, SRM/Non-SRM filters, email verification filters, signed private college ID preview, and CSV export."
              />
            }
          />
          <Route
            path="payments"
            element={
              <AdminModuleStub
                title="Payments & Reconciliation"
                routePath="/admin/payments"
                description="Razorpay order/payment reconciliation and Finance/Super Admin refund workflows."
              />
            }
          />
          <Route
            path="events"
            element={
              <AdminModuleStub
                title="Events Management"
                routePath="/admin/events"
                description="Create, edit, archive events, fees, capacities, rules, and featured ordering."
              />
            }
          />
          <Route
            path="sponsors"
            element={
              <AdminModuleStub
                title="Sponsors & Advertisements"
                routePath="/admin/sponsors"
                description="Manage sponsor tiers, logos, links, placements, and scheduled campaign banners."
              />
            }
          />
          <Route
            path="announcements"
            element={
              <AdminModuleStub
                title="Announcements"
                routePath="/admin/announcements"
                description="Draft, publish, edit, and unpublish public notices."
              />
            }
          />
          <Route
            path="enquiries"
            element={
              <AdminModuleStub
                title="Contact Enquiries"
                routePath="/admin/enquiries"
                description="View, filter, assign, and update general and sponsorship enquiries."
              />
            }
          />
          <Route
            path="check-in"
            element={
              <AdminModuleStub
                title="QR Check-in Scanner"
                routePath="/admin/check-in"
                description="Staff QR scanner and manual lookup fallback for atomic single-use event check-in."
              />
            }
          />
          <Route
            path="team"
            element={
              <AdminModuleStub
                title="Team Access & Roles"
                routePath="/admin/team"
                description="Super Admin staff provisioning and RBAC role assignment."
              />
            }
          />
          <Route
            path="settings"
            element={
              <AdminModuleStub
                title="Site Settings"
                routePath="/admin/settings"
                description="Fest title, tagline, date, venue, contacts, social links, and registration switch."
              />
            }
          />
          <Route
            path="audit-logs"
            element={
              <AdminModuleStub
                title="Audit Logs"
                routePath="/admin/audit-logs"
                description="Immutable log of sensitive administrative, refund, ID-review, and check-in actions."
              />
            }
          />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>

        <Route element={<MainLayout />}>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
