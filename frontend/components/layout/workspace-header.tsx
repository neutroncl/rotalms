'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export interface WorkspaceHeaderProps {
  firstName?: string
  searchQuery?: string
  onSearchChange?: (value: string) => void
  onMenuClick?: () => void
  onNotificationsClick?: () => void
  onSettingsClick?: () => void
}

/**
 * Shared page header from the Figma "Header" component (1328x69):
 * 64px menu pill, greeting, 315px search pill, notifications and settings.
 */
export default function WorkspaceHeader({
  firstName = 'Hossein',
  searchQuery = '',
  onSearchChange,
  onMenuClick,
  onNotificationsClick,
  onSettingsClick,
}: WorkspaceHeaderProps) {
  return (
    <header className='flex min-h-[69px] w-full flex-wrap items-center justify-between gap-4'>
      <div className='flex items-center gap-6'>
        <Button
          type='button'
          variant='ghost'
          aria-label='Open workspace menu'
          onClick={onMenuClick}
          className='size-16 shrink-0 rounded-full bg-white p-4 hover:bg-[#F5F5F5] dark:hover:bg-[#F5F5F5]/90'
        >
          <img
            src='/icons/admin-menu-icon.svg'
            alt=''
            width={32}
            height={32}
          />
        </Button>

        <div className='flex flex-col'>
          <p className='text-2xl leading-8 font-semibold text-black dark:text-white'>
            Hello {firstName}{' '}
            <span aria-hidden='true'>👋</span>
          </p>
          <p className='text-xs leading-4 text-[#767676]'>
            Let&apos;s learn something new today!
          </p>
        </div>
      </div>

      <div className='flex w-full max-w-[427px] items-center justify-end gap-2'>
        <label className='flex h-12 min-w-0 flex-1 items-center gap-2 rounded-full bg-white px-4 dark:bg-[#0A0A0A]'>
          <Input
            value={searchQuery}
            onChange={(event) => onSearchChange?.(event.target.value)}
            placeholder='Search from courses...'
            aria-label='Search from courses'
            className='h-auto flex-1 border-0 bg-transparent p-0 text-xs leading-4 text-[#1e1e1e] placeholder:text-[#757575] focus-visible:ring-0 dark:bg-transparent dark:text-white'
          />
          <img
            src='/icons/search-icon.svg'
            alt=''
            width={16}
            height={16}
            className='dark:brightness-0 dark:invert'
          />
        </label>

        <Button
          type='button'
          variant='ghost'
          aria-label='Notifications'
          onClick={onNotificationsClick}
          className='size-12 shrink-0 rounded-full p-0 transition-opacity hover:bg-transparent hover:opacity-90 dark:hover:bg-transparent'
        >
          <img
            src='/icons/notifications-icon.svg'
            alt=''
            width={48}
            height={48}
          />
        </Button>

        <Button
          type='button'
          variant='ghost'
          aria-label='Settings'
          onClick={onSettingsClick}
          className='size-12 shrink-0 rounded-full p-0 transition-opacity hover:bg-transparent hover:opacity-90 dark:hover:bg-transparent'
        >
          <img
            src='/icons/settings-icon.svg'
            alt=''
            width={48}
            height={48}
          />
        </Button>
      </div>
    </header>
  )
}
