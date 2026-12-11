import AuthGate from '@/components/auth/auth-gate'
import DashboardShell from '@/components/dashboard/dashboard-shell'

export default function HomePage() {
  return (
    <AuthGate>
      <DashboardShell />
    </AuthGate>
  )
}