import { RouteStubPage } from '@/components/common/RouteStubPage';

export function RegisterPage() {
  return (
    <RouteStubPage
      title="Event Registration"
      routePath="/register"
      milestone="Milestone 1 Shell — Full Flow in Milestone 4"
      description="Dynamic SRM / Non-SRM registration form with private college ID upload (non-SRM) and mandatory Email OTP verification."
      nextLinks={[{ label: 'Payment Step', to: '/payment' }]}
    />
  );
}
