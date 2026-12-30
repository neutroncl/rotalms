'use client'

import { useState } from 'react'

import WorkspaceSidebar from '@/components/dashboard/workspace-sidebar'
import TopBar from '@/components/shared/top-bar'
import { useCurrentUser } from '@/lib/auth/use-current-user'

import AdminSidebar from './admin-sidebar'

/**
 * Layout wrapper for the legacy (protected) routes (user support, admin
 * support tickets). Gives them the same working workspace drawer navigation
 * as the workspace pages, choosing the admin drawer only for admin accounts.
 */
export default function ProtectedShell({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { isAdmin } = useCurrentUser()

  return (
    <div className='min-h-screen h-full w-full p-8x bg-muted flex flex-col gap-4'>
      <TopBar onMenuClick={() => setSidebarOpen(true)} />
      <div className='bg-card rounded-4xl h-full w-full p-6'>{children}</div>

      {isAdmin ? (
        <AdminSidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
      ) : (
        <WorkspaceSidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
