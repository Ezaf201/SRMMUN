import { useParams } from 'react-router-dom';
import { RouteStubPage } from '@/components/common/RouteStubPage';

export function EventDetailsPage() {
  const { slug } = useParams<{ slug: string }>();

  return (
    <RouteStubPage
      title={`Event: ${slug ?? 'Details'}`}
      routePath={`/events/${slug ?? ':slug'}`}
      milestone="Milestone 1 Shell — Full UI in Milestone 2"
      description="Individual event page showing rules, eligibility, venue, schedule, fee, capacity, and Register CTA."
      nextLinks={[{ label: 'Proceed to Register', to: '/register' }]}
    />
  );
}
