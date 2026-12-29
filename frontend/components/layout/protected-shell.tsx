'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'

import WorkspaceSidebar from '@/components/dashboard/workspace-sidebar'
import TopBar from '@/components/shared/top-bar'

import AdminSidebar from './admin-sidebar'

/**
 * Layout wrapper for the legacy (protected) routes (user support, admin
 * support tickets). Gives them the same working workspace drawer navigation
 * as the workspace pages: admin drawer under /admin, student drawer elsewhere.
 */
export default function ProtectedShell({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const isAdmin = pathname?.startsWith('/admin') ?? false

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
