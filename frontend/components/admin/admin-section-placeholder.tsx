'use client'

import { useState } from 'react'

import AdminSidebar from '@/components/layout/admin-sidebar'
import WorkspaceHeader from '@/components/layout/workspace-header'

export interface AdminSectionPlaceholderProps {
  title: string
  description: string
}

/**
 * Minimal page for admin sidebar entries whose full screens are not built
 * yet. Keeps navigation working instead of dead sidebar buttons.
 */
export default function AdminSectionPlaceholder({
  title,
  description,
}: AdminSectionPlaceholderProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <main className='min-h-screen w-full bg-[#F5F5F5] p-4 sm:p-6 lg:p-14 dark:bg-[#141414]'>
      <div className='mx-auto flex w-full max-w-[1328px] flex-col gap-6'>
        <WorkspaceHeader onMenuClick={() => setSidebarOpen(true)} />

        <section className='rounded-[28px] border border-[#EFEFEF] bg-white p-6 sm:p-8 dark:border-white/[0.04] dark:bg-[#0A0A0A]'>
          <h1 className='text-xl font-normal text-[#1e1e1e] sm:text-2xl dark:text-white'>
            {title}
          </h1>
          <p className='mt-2 max-w-xl text-sm text-[#767676] dark:text-[#E0E0E0]/65'>
            {description}
          </p>
        </section>
      </div>

      <AdminSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
    </main>
  )
}
