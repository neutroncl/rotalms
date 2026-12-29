import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

import TopBar from "@/components/shared/top-bar"
import { SESSION_COOKIES } from '@/lib/server/backend'


const ProtectedLayout = async ({ children }: { children: React.ReactNode }) => {
  const cookieStore = await cookies()
  const hasSession = Boolean(
    cookieStore.get(SESSION_COOKIES.access)?.value ||
      cookieStore.get(SESSION_COOKIES.refresh)?.value
  )
  if (!hasSession) redirect('/login')

  return (
    <div className='min-h-screen h-full w-full p-8x bg-muted flex flex-col gap-4'>
      <TopBar />
      <div className='bg-card rounded-4xl h-full w-full p-6'>
        {children}
      </div>

    </div>
  )
}

export default ProtectedLayout
