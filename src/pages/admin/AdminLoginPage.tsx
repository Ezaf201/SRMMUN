import { RouteStubPage } from '@/components/common/RouteStubPage';

export function AdminLoginPage() {
  return (
    <RouteStubPage
      title="Staff Admin Login"
      routePath="/admin/login"
      milestone="Milestone 1 Shell — Auth & RBAC in Milestone 3 & 6"
      description="Restricted sign-in for authorized organizing staff. Public admin sign-up is disabled."
      nextLinks={[{ label: 'Admin Console Shell', to: '/admin' }]}
    />
  );
}
