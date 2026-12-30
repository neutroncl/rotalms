import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

import DashboardShell from '@/components/dashboard/dashboard-shell'
import { readIsAdminFromToken } from '@/lib/auth/user'
import { SESSION_COOKIES } from '@/lib/server/backend'

export default async function HomePage() {
  const cookieStore = await cookies()
  const accessToken = cookieStore.get(SESSION_COOKIES.access)?.value
  const hasSession = Boolean(
    accessToken || cookieStore.get(SESSION_COOKIES.refresh)?.value
  )
  if (!hasSession) redirect('/login')
  if (readIsAdminFromToken(accessToken)) redirect('/admin')

  return <DashboardShell />
}
