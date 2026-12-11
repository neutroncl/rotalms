'use client'

import { Button } from '../ui/button'
import { Bell, Settings, TextAlignStart } from 'lucide-react'
import SearchInput from './search-input'

interface TopBarProps {
  firstName?: string
  searchQuery?: string
  onSearchChange?: (value: string) => void
  onMenuClick?: () => void
  onNotificationsClick?: () => void
  onSettingsClick?: () => void
}

const TopBar = ({
  firstName = 'there',
  searchQuery,
  onSearchChange,
  onMenuClick,
  onNotificationsClick,
  onSettingsClick,
}: TopBarProps) => {
  return (
    <div className='w-full flex flex-wrap items-center justify-between gap-4'>
      <div className='flex items-center gap-4'>
        <Button
          className='rounded-full shrink-0 bg-card'
          size='icon-xl'
          variant='outline'
          onClick={onMenuClick}
        >
          <TextAlignStart />
        </Button>
        <div className='flex flex-col gap-1'>
          <span className='text-2xl font-medium leading-none'>
            Hello {firstName} 👋
          </span>
          <span className='text-xs text-muted-foreground'>
            Let&apos;s learn something new today!
          </span>
        </div>
      </div>

      <div className='flex items-center gap-2'>
        <SearchInput
          placeholderText='Search from courses...'
          value={searchQuery}
          onChange={onSearchChange}
          className='rounded-full'
        />
        <Button
          className='relative rounded-full shrink-0 bg-card'
          size='icon-xl'
          variant='outline'
          onClick={onNotificationsClick}
        >
          <Bell />
          <span className='absolute top-3 right-3 size-1.5 rounded-full bg-rose-500' />
        </Button>
        <Button
          className='relative rounded-full shrink-0 bg-card'
          size='icon-xl'
          variant='outline'
          onClick={onSettingsClick}
        >
          <Settings />
          <span className='absolute top-3 right-3 size-1.5 rounded-full bg-rose-500' />
        </Button>
      </div>
    </div>
  )
}

export default TopBar