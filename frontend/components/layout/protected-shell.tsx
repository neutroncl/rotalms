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
  const { user, isAdmin } = useCurrentUser()

  return (
    <>
      <main className='min-h-screen w-full bg-[#F5F5F5] p-4 sm:p-6 lg:p-8 dark:bg-[#141414]'>
        <div className='mx-auto flex w-full max-w-[90rem] flex-col gap-5'>
          <TopBar
            firstName={user?.first_name?.trim() || 'there'}
            onMenuClick={() => setSidebarOpen(true)}
          />
          {children}
        </div>
      </main>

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
    </>
  )
}
