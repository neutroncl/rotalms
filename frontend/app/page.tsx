import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

import DashboardShell from '@/components/dashboard/dashboard-shell'
import { SESSION_COOKIES } from '@/lib/server/backend'

export default async function HomePage() {
  const cookieStore = await cookies()
  const hasSession = Boolean(
    cookieStore.get(SESSION_COOKIES.access)?.value ||
      cookieStore.get(SESSION_COOKIES.refresh)?.value
  )
  if (!hasSession) redirect('/login')

  return <DashboardShell />
}
