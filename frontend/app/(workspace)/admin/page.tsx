import AdminDashboard, {
  type AdminDashboardState,
} from '@/components/admin/admin-dashboard'

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ state?: string }>
}) {
  const { state } = await searchParams
  const dashboardState: AdminDashboardState =
    state === 'empty' || state === 'zero' ? state : 'data'

  return <AdminDashboard state={dashboardState} />
}
