import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

import ProtectedShell from '@/components/layout/protected-shell'
import { SESSION_COOKIES } from '@/lib/server/backend'


const ProtectedLayout = async ({ children }: { children: React.ReactNode }) => {
  const cookieStore = await cookies()
  const hasSession = Boolean(
    cookieStore.get(SESSION_COOKIES.access)?.value ||
      cookieStore.get(SESSION_COOKIES.refresh)?.value
  )
  if (!hasSession) redirect('/login')

  return <ProtectedShell>{children}</ProtectedShell>
}

export default ProtectedLayout
