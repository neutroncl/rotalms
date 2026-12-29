'use client'

import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'

export interface TableCardHeaderProps {
  title: string
  searchQuery?: string
  onSearchChange?: (value: string) => void
  onFilterClick?: () => void
}

/**
 * Card header from Figma: 18px Medium title, 242x32 search pill
 * (stroke #efefef), 32x32 filter button (stroke #efefef).
 */
export function TableCardHeader({
  title,
  searchQuery = '',
  onSearchChange,
  onFilterClick,
}: TableCardHeaderProps) {
  return (
    <div className='flex min-h-16 shrink-0 flex-wrap items-center gap-1 px-6 py-2'>
      <h2 className='min-w-[120px] flex-1 text-[18px] leading-7 font-medium text-black dark:text-white'>
        {title}
      </h2>

      <label className='flex h-8 w-[242px] max-w-full items-center gap-1 rounded-full border border-[#EFEFEF] px-4 dark:border-white/[0.08]'>
        <Input
          value={searchQuery}
          onChange={(event) => onSearchChange?.(event.target.value)}
          placeholder='Ticket Search'
          aria-label={`Search ${title}`}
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

      <button
        type='button'
        aria-label={`Filter ${title}`}
        onClick={onFilterClick}
        className='flex size-8 shrink-0 items-center justify-center rounded-full border border-[#EFEFEF] text-[#1f1f1f] transition-colors hover:bg-[#FAFAFA] dark:border-white/[0.08] dark:text-white dark:hover:bg-white/[0.04]'
      >
        <svg
          viewBox='0 0 16 16'
          fill='none'
          stroke='currentColor'
          strokeWidth={1.4}
          strokeLinecap='round'
          aria-hidden='true'
          className='size-4'
        >
          <path d='M2 4h12M4.5 8h7M6.5 12h3' />
        </svg>
      </button>
    </div>
  )
}

export interface TableCardProps extends TableCardHeaderProps {
  children: ReactNode
  className?: string
}

export default function TableCard({
  children,
  className,
  ...headerProps
}: TableCardProps) {
  return (
    <article
      className={cn(
        'flex h-full flex-col rounded-[32px] bg-white p-1 dark:bg-[#0A0A0A]',
        className
      )}
    >
      <div className='flex flex-1 flex-col'>
        <TableCardHeader {...headerProps} />
        {children}
      </div>
    </article>
  )
}
