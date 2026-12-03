import { RouteStubPage } from '@/components/common/RouteStubPage';

export function HomePage() {
  return (
    <RouteStubPage
      title="College Cultural Fest"
      routePath="/"
      milestone="Milestone 1 Shell — Full UI in Milestone 2"
      description="Public homepage shell: hero section, live countdown, featured events, sponsors, promotional media, and announcements."
      nextLinks={[
        { label: 'Explore Events', to: '/events' },
        { label: 'Register Now', to: '/register' },
        { label: 'Participant Dashboard', to: '/dashboard' },
      ]}
    />
  );
}
