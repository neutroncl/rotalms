import AdminGuard from '@/components/layout/admin-guard'

export default function WorkspaceAdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <AdminGuard>{children}</AdminGuard>
}
