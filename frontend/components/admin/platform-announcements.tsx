'use client'

import { useMemo, useState } from 'react'
import { Eye, SquarePen } from 'lucide-react'

import { cn } from '@/lib/utils'

import AdminSidebar, {
  DEFAULT_ADMIN_NAV_ITEMS,
  type AdminNavItem,
} from '@/components/layout/admin-sidebar'
import WorkspaceHeader from '@/components/layout/workspace-header'

import StatusBadge, { STATUS_BADGES } from './status-badge'
import TableCard from './table-card'

export type AnnouncementStatus = 'scheduled' | 'published'

export interface AnnouncementRow {
  id: string
  author: string
  title: string
  category: string
  audience: string
  audienceType: string
  publishAt: string
  status: AnnouncementStatus
  expiryDate: string
  expiryTime: string
}

export const DEFAULT_ANNOUNCEMENTS: AnnouncementRow[] = Array.from({
  length: 8,
}).map((_, index) => ({
  id: 'ANN-00091',
  author: 'Created by Daniel Foster',
  title: 'Scheduled Maintenance — Payments may be delayed',
  category: 'Payments',
  audience: 'All Users',
  audienceType: 'Scheduled',
  publishAt: 'Jun 5, 02:00 UTC',
  status: index === 1 ? 'published' : 'scheduled',
  expiryDate: 'Jun 5, 2026',
  expiryTime: '06:00 UTC',
}))

const COLUMNS = [
  'Announcement ID',
  'Title',
  'Audience',
  'Publish Date',
  'Expiry Date',
  'Actions',
] as const

// Figma column widths: 195 / 400 / 196 / 195 / 195 / 92
const ANNOUNCEMENTS_GRID =
  'min-w-[1000px] grid-cols-[minmax(0,195fr)_minmax(0,400fr)_minmax(0,196fr)_minmax(0,195fr)_minmax(0,195fr)_minmax(0,92fr)]'

export interface PlatformAnnouncementsProps {
  firstName?: string
  userName?: string
  userEmail?: string
  avatarUrl?: string
  navItems?: AdminNavItem[]
  announcements?: AnnouncementRow[]
  defaultSidebarOpen?: boolean
  onSidebarOpenChange?: (open: boolean) => void
  onSearchChange?: (value: string) => void
  onNotificationsClick?: () => void
  onSettingsClick?: () => void
  onFilterClick?: () => void
  onEditClick?: (announcement: AnnouncementRow) => void
  onViewClick?: (announcement: AnnouncementRow) => void
  onLogoutClick?: () => void
}

/**
 * Admin "Platform Announcements" page from Figma frame 4:66632.
 */
export default function PlatformAnnouncements({
  firstName = 'Hossein',
  userName = 'Mohammad Hossein Valizadeh',
  userEmail = 'm.hoseyn.gm@gmail.com',
  avatarUrl = '/images/figma/user-avatar.jpg',
  navItems = DEFAULT_ADMIN_NAV_ITEMS,
  announcements = DEFAULT_ANNOUNCEMENTS,
  defaultSidebarOpen = false,
  onSidebarOpenChange,
  onSearchChange,
  onNotificationsClick,
  onSettingsClick,
  onFilterClick,
  onEditClick,
  onViewClick,
  onLogoutClick,
}: PlatformAnnouncementsProps) {
  const [sidebarOpen, setSidebarOpen] = useState(defaultSidebarOpen)
  const [searchQuery, setSearchQuery] = useState('')
  const [tableSearch, setTableSearch] = useState('')

  const setSidebar = (open: boolean) => {
    setSidebarOpen(open)
    onSidebarOpenChange?.(open)
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    onSearchChange?.(value)
  }

  const normalizedQuery = tableSearch.trim().toLowerCase()

  const filteredAnnouncements = useMemo(() => {
    if (!normalizedQuery) return announcements
    return announcements.filter((announcement) =>
      [
        announcement.id,
        announcement.author,
        announcement.title,
        announcement.category,
        announcement.audience,
        announcement.audienceType,
        announcement.publishAt,
        announcement.status,
        announcement.expiryDate,
        announcement.expiryTime,
      ].some((field) => field.toLowerCase().includes(normalizedQuery))
    )
  }, [announcements, normalizedQuery])

  return (
    <main className='min-h-screen w-full bg-[#F5F5F5] p-4 sm:p-6 lg:p-14 dark:bg-[#141414]'>
      <div className='mx-auto flex w-full max-w-[1329px] flex-col gap-2'>
        <WorkspaceHeader
          firstName={firstName}
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          onMenuClick={() => setSidebar(true)}
          onNotificationsClick={onNotificationsClick}
          onSettingsClick={onSettingsClick}
        />

        <TableCard
          title='Platform Announcements'
          searchQuery={tableSearch}
          onSearchChange={setTableSearch}
          onFilterClick={onFilterClick}
        >
          <div className='flex min-h-[763px] flex-1 flex-col rounded-[24px] px-6 pb-6'>
            <div className='overflow-x-auto rounded-[16px] border border-[#EFEFEF] dark:border-white/[0.06]'>
              <div className='min-w-[1000px]'>
                <div
                  className={cn(
                    'grid h-10 items-center bg-[#F5F5F5] dark:bg-[#141414]',
                    ANNOUNCEMENTS_GRID
                  )}
                >
                  {COLUMNS.map((column) => (
                    <span
                      key={column}
                      className='truncate px-4 text-xs leading-4 text-[#8E8E8E]'
                    >
                      {column}
                    </span>
                  ))}
                </div>

                {filteredAnnouncements.map((announcement, index) => (
                  <div
                    key={`${announcement.id}-${index}`}
                    className={cn(
                      'grid h-[76px] items-center border-b border-[#EFEFEF] last:border-b-0 dark:border-white/[0.06]',
                      ANNOUNCEMENTS_GRID
                    )}
                  >
                    <div className='flex min-w-0 flex-col gap-1 px-6 py-4'>
                      <span className='truncate text-sm leading-5 text-[#1F1F1F] dark:text-white'>
                        {announcement.id}
                      </span>
                      <span className='truncate text-xs leading-4 text-[#8E8E8E]'>
                        {announcement.author}
                      </span>
                    </div>

                    <div className='flex min-w-0 flex-col gap-1 px-4 py-4'>
                      <span className='truncate text-sm leading-5 text-[#1F1F1F] dark:text-white'>
                        {announcement.title}
                      </span>
                      <span className='truncate text-xs leading-4 text-[#8E8E8E]'>
                        {announcement.category}
                      </span>
                    </div>

                    <div className='flex min-w-0 flex-col gap-1 px-4 py-4'>
                      <span className='truncate text-sm leading-5 text-[#1F1F1F] dark:text-white'>
                        {announcement.audience}
                      </span>
                      <span className='truncate text-xs leading-4 text-[#8E8E8E]'>
                        {announcement.audienceType}
                      </span>
                    </div>

                    <div className='flex min-w-0 flex-col items-start gap-1 px-4 py-4'>
                      <span className='truncate text-sm leading-5 text-[#1F1F1F] dark:text-white'>
                        {announcement.publishAt}
                      </span>
                      <StatusBadge
                        size='md'
                        {...STATUS_BADGES[announcement.status]}
                      />
                    </div>

                    <div className='flex min-w-0 flex-col gap-1 px-4 py-4'>
                      <span className='truncate text-sm leading-5 text-[#1F1F1F] dark:text-white'>
                        {announcement.expiryDate}
                      </span>
                      <span className='truncate text-xs leading-4 text-[#8E8E8E]'>
                        {announcement.expiryTime}
                      </span>
                    </div>

                    <div className='flex items-center px-4'>
                      <button
                        type='button'
                        aria-label={`Edit announcement ${announcement.id}`}
                        onClick={() => onEditClick?.(announcement)}
                        className='flex h-10 w-8 cursor-pointer items-center justify-center rounded-md text-[#606A80] transition-colors hover:bg-[#F0F0F0] dark:hover:bg-white/[0.06]'
                      >
                        <SquarePen className='size-4' strokeWidth={1.2} />
                      </button>
                      <button
                        type='button'
                        aria-label={`View announcement ${announcement.id}`}
                        onClick={() => onViewClick?.(announcement)}
                        className='flex h-10 w-8 cursor-pointer items-center justify-center rounded-md text-[#606A80] transition-colors hover:bg-[#F0F0F0] dark:hover:bg-white/[0.06]'
                      >
                        <Eye className='size-4' strokeWidth={1.2} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TableCard>
      </div>

      <AdminSidebar
        open={sidebarOpen}
        onClose={() => setSidebar(false)}
        userName={userName}
        userEmail={userEmail}
        avatarUrl={avatarUrl}
        navItems={navItems}
        onLogoutClick={onLogoutClick}
      />
    </main>
  )
}
