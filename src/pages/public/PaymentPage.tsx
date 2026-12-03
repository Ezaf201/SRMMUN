import { RouteStubPage } from '@/components/common/RouteStubPage';

export function PaymentPage() {
  return (
    <RouteStubPage
      title="Payment Checkout"
      routePath="/payment"
      milestone="Milestone 1 Shell — Full Flow in Milestone 5"
      description="Razorpay Checkout handoff gated on verified email and server-authoritative order creation."
      nextLinks={[{ label: 'Confirmation Preview', to: '/confirmation' }]}
    />
  );
}
