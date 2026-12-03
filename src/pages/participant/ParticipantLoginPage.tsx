import { RouteStubPage } from '@/components/common/RouteStubPage';

export function ParticipantLoginPage() {
  return (
    <RouteStubPage
      title="Participant Login"
      routePath="/login"
      milestone="Milestone 1 Shell — UI in Milestone 2 & OTP Auth in Milestone 4"
      description="Passwordless Email OTP sign-in for returning participants to access their registration details and QR entry pass."
      nextLinks={[{ label: 'Go to Dashboard', to: '/dashboard' }]}
    />
  );
}
