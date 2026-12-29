import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

import LoginForm from '@/components/login/login-form'
import { SESSION_COOKIES } from '@/lib/server/backend'

export default async function LoginPage() {
  const cookieStore = await cookies()
  const hasSession = Boolean(
    cookieStore.get(SESSION_COOKIES.access)?.value ||
      cookieStore.get(SESSION_COOKIES.refresh)?.value
  )
  if (hasSession) redirect('/')

  return <LoginForm />
}
