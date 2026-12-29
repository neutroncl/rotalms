import type { ComponentType } from 'react'
import { Check, CircleAlert, Info } from 'lucide-react'

import { cn } from '@/lib/utils'

export type BadgeIcon = ComponentType<{
  className?: string
  strokeWidth?: number
}>

export interface StatusBadgeSpec {
  label: string
  icon: BadgeIcon
  className: string
}

export interface StatusBadgeProps
  extends Omit<StatusBadgeSpec, 'className'> {
  /** `sm` = 16px tall with 10px text (tables), `md` = 20px tall with 12px text (announcements). */
  size?: 'sm' | 'md'
  className?: string
}

export function InfoSquareIcon({
  className,
  strokeWidth = 1.5,
}: {
  className?: string
  strokeWidth?: number
}) {
  return (
    <svg
      viewBox='0 0 10 10'
      fill='none'
      aria-hidden='true'
      className={className}
      strokeWidth={strokeWidth}
    >
      <rect
        x='0.75'
        y='0.75'
        width='8.5'
        height='8.5'
        rx='2'
        stroke='currentColor'
      />
      <path d='M5 4.5v2.5' stroke='currentColor' strokeLinecap='round' />
      <circle cx='5' cy='3' r='0.5' fill='currentColor' />
    </svg>
  )
}

const TONE_CLASS = {
  success: 'bg-[#E5F5EC] text-[#0C9D61]',
  warning: 'bg-[#FFF7E1] text-[#FF6A00]',
  danger: 'bg-[#FFEBEE] text-[#EC2D30]',
  info: 'bg-[#0075FF]/10 text-[#0075FF]',
} as const

/** Figma status "Tags" swatches, shared by the admin tables and cards. */
export const STATUS_BADGES = {
  paid: { label: 'Paid', icon: Check, className: TONE_CLASS.success },
  pending: { label: 'Pending', icon: Info, className: TONE_CLASS.warning },
  failed: { label: 'Failed', icon: CircleAlert, className: TONE_CLASS.danger },
  refunded: {
    label: 'Refunded',
    icon: InfoSquareIcon,
    className: TONE_CLASS.info,
  },
  success: { label: 'Success', icon: Check, className: TONE_CLASS.success },
  scheduled: {
    label: 'Schedule',
    icon: Info,
    className: TONE_CLASS.warning,
  },
  published: { label: 'Published', icon: Check, className: TONE_CLASS.success },
  highPriority: {
    label: 'High Priority',
    icon: CircleAlert,
    className: TONE_CLASS.danger,
  },
  mediumPriority: {
    label: 'Medium Priority',
    icon: Info,
    className: TONE_CLASS.warning,
  },
  lowPriority: {
    label: 'Low Priority',
    icon: Check,
    className: TONE_CLASS.success,
  },
  inProgress: {
    label: 'In Progress',
    icon: Info,
    className: TONE_CLASS.warning,
  },
  closed: { label: 'Closed', icon: CircleAlert, className: TONE_CLASS.danger },
  answered: { label: 'Answered', icon: Check, className: TONE_CLASS.success },
} satisfies Record<string, StatusBadgeSpec>

export default function StatusBadge({
  label,
  icon: Icon,
  className,
  size = 'sm',
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex w-fit items-center gap-0.5 rounded-full pr-1.5 pl-1 leading-3 font-normal whitespace-nowrap',
        size === 'md' ? 'h-5 py-1 text-xs' : 'h-4 py-0.5 text-[10px]',
        className
      )}
    >
      <Icon className='size-2.5 shrink-0' strokeWidth={2} />
      {label}
    </span>
  )
}
