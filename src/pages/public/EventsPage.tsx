import { RouteStubPage } from '@/components/common/RouteStubPage';

export function EventsPage() {
  return (
    <RouteStubPage
      title="Events"
      routePath="/events"
      milestone="Milestone 1 Shell — Full UI in Milestone 2"
      description="Browse fest events by category, fee, registration status, and capacity availability."
      nextLinks={[{ label: 'Preview Sample Event', to: '/events/sample-event' }]}
    />
  );
}
