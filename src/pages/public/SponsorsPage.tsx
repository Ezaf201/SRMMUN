import { RouteStubPage } from '@/components/common/RouteStubPage';

export function SponsorsPage() {
  return (
    <RouteStubPage
      title="Sponsors & Partners"
      routePath="/sponsors"
      milestone="Milestone 1 Shell — Full UI in Milestone 2"
      description="Sponsor tiers, partner profiles, promotional placements, and sponsorship enquiry CTA."
      nextLinks={[{ label: 'Sponsorship Enquiry', to: '/contact' }]}
    />
  );
}
