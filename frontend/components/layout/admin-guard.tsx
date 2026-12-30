'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2 } from 'lucide-react'

import { useCurrentUser } from '@/lib/auth/use-current-user'

/**
 * Blocks admin routes for signed-in users without admin role. The backend
 * still enforces permissions on every admin API call; this only prevents the
 * admin UI from rendering for regular users.
 */
export default function AdminGuard({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const { isAdmin, loading } = useCurrentUser()

  useEffect(() => {
    if (!loading && !isAdmin) {
      router.replace('/')
    }
  }, [loading, isAdmin, router])

  if (loading) {
    return (
      <div className='flex min-h-screen w-full items-center justify-center bg-[#F5F5F5] dark:bg-[#141414]'>
        <Loader2 className='size-5 animate-spin text-[#767676]' />
      </div>
    )
  }

  if (!isAdmin) return null

  return <>{children}</>
}
