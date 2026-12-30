import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

import LoginForm from '@/components/login/login-form'
import { readIsAdminFromToken } from '@/lib/auth/user'
import { SESSION_COOKIES } from '@/lib/server/backend'

export default async function LoginPage() {
  const cookieStore = await cookies()
  const accessToken = cookieStore.get(SESSION_COOKIES.access)?.value
  const hasSession = Boolean(
    accessToken || cookieStore.get(SESSION_COOKIES.refresh)?.value
  )
  if (hasSession) redirect(readIsAdminFromToken(accessToken) ? '/admin' : '/')

  return <LoginForm />
}
