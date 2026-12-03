import { RouteStubPage } from '@/components/common/RouteStubPage';

export function ConfirmationPage() {
  return (
    <RouteStubPage
      title="Registration Confirmed"
      routePath="/confirmation"
      milestone="Milestone 1 Shell — Full Flow in Milestone 5"
      description="Displays unique registration code, verified payment status, opaque QR entry pass, and link to Participant Dashboard."
      nextLinks={[{ label: 'Open Participant Dashboard', to: '/dashboard' }]}
    />
  );
}
