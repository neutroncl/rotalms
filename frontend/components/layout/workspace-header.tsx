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
 * Shared page header from the Figma "Header" component:
 * - desktop (1328x69): 64px menu pill, greeting, 315px search pill,
 *   notifications and settings buttons in a single row;
 * - mobile (358x108, Figma mobile frames 100:22657 / 97:22423): two rows —
 *   menu pill + greeting + profile buttons, then a full-width search pill.
 */
export default function WorkspaceHeader({
  firstName = 'Hossein',
  searchQuery = '',
  onSearchChange,
  onMenuClick,
  onNotificationsClick,
  onSettingsClick,
}: WorkspaceHeaderProps) {
  const searchField = (
    <label className='flex h-12 min-w-0 flex-1 items-center gap-2 rounded-full bg-white px-4 dark:bg-[#0d0d0d]'>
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
  )

  const notificationsButton = (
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
        className='dark:hidden'
      />
      <img
        src='/icons/notifications-icon-dark.svg'
        alt=''
        width={48}
        height={48}
        className='hidden dark:block'
      />
    </Button>
  )

  const settingsButton = (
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
        className='dark:hidden'
      />
      <img
        src='/icons/settings-icon-dark.svg'
        alt=''
        width={48}
        height={48}
        className='hidden dark:block'
      />
    </Button>
  )

  return (
    <header className='flex w-full flex-col gap-2 md:min-h-[69px] md:flex-row md:items-center md:justify-between md:gap-4'>
      {/* Row 1 (mobile) / left group (desktop) */}
      <div className='flex w-full items-center gap-2 md:w-auto md:gap-6'>
        <Button
          type='button'
          variant='ghost'
          aria-label='Open workspace menu'
          onClick={onMenuClick}
          className='size-[52px] shrink-0 rounded-full bg-white p-4 hover:bg-[#F5F5F5] md:size-16 dark:bg-[#0d0d0d] dark:hover:bg-[#171717]'
        >
          <img
            src='/icons/admin-menu-icon.svg'
            alt=''
            width={32}
            height={32}
            className='size-5 md:size-8 dark:brightness-0 dark:invert'
          />
        </Button>

        <div className='flex min-w-0 flex-1 flex-col md:flex-none'>
          <p className='text-xl leading-7 font-semibold text-black md:text-2xl md:leading-8 dark:text-white'>
            Hello {firstName}{' '}
            <span aria-hidden='true'>👋</span>
          </p>
          <p className='text-xs leading-4 text-[#767676]'>
            Let&apos;s learn something new today!
          </p>
        </div>

        {/* Mobile profile buttons: settings then notifications (Figma mobile Header) */}
        <div className='flex shrink-0 items-center gap-2 md:hidden'>
          {settingsButton}
          {notificationsButton}
        </div>
      </div>

      {/* Desktop right group */}
      <div className='hidden w-full max-w-[427px] items-center justify-end gap-2 md:flex'>
        {searchField}
        {notificationsButton}
        {settingsButton}
      </div>

      {/* Mobile search row */}
      <div className='flex w-full items-center md:hidden'>{searchField}</div>
    </header>
  )
}
