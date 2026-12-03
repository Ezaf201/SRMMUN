import { RouteStubPage } from '@/components/common/RouteStubPage';

export function ParticipantDashboardPage() {
  return (
    <RouteStubPage
      title="Participant Dashboard"
      routePath="/dashboard"
      milestone="Milestone 1 Shell — Display Format & UI in Milestone 2"
      description="Authenticated participant view displaying registered event details, institution verification status, payment status, and QR entry pass. Visual layout and formatting will be finalized in Milestone 2."
      nextLinks={[
        { label: 'Register for an Event', to: '/register' },
        { label: 'Participant Login', to: '/login' },
      ]}
    />
  );
}
