'use client'

import {
  ChevronRight,
  CircleDollarSign,
  CreditCard,
  ListTree,
  ReceiptText,
  TextAlignStart,
  Ticket,
} from 'lucide-react'

import { cn } from '@/lib/utils'

import StatusBadge, {
  STATUS_BADGES,
  type StatusBadgeSpec,
} from './status-badge'
import TableCard from './table-card'

export type SupportPriority = 'high' | 'medium' | 'low'
export type SupportStatus = 'in_progress' | 'closed' | 'answered'

export interface SupportTicketRow {
  id: string
  date: string
  category: string
  priority: SupportPriority
  subject: string
  status: SupportStatus
}

export interface PaymentRow {
  id: string
  title: string
  method: string
  status: 'success'
  amount: string
  tax: string
}

export const DEFAULT_SUPPORT_TICKETS: SupportTicketRow[] = [
  {
    id: 'RTS5541',
    date: 'May 24, 2026',
    category: 'Technical Issue',
    priority: 'high',
    subject: 'Dashboard Loading Issue',
    status: 'in_progress',
  },
  {
    id: 'RTS5541',
    date: 'May 24, 2026',
    category: 'Technical Issue',
    priority: 'medium',
    subject: 'Dashboard Loading Issue',
    status: 'closed',
  },
  {
    id: 'RTS5541',
    date: 'May 24, 2026',
    category: 'Technical Issue',
    priority: 'low',
    subject: 'Dashboard Loading Issue',
    status: 'answered',
  },
  {
    id: 'RTS5541',
    date: 'May 24, 2026',
    category: 'Technical Issue',
    priority: 'medium',
    subject: 'Dashboard Loading Issue',
    status: 'answered',
  },
  {
    id: 'RTS5541',
    date: 'May 24, 2026',
    category: 'Technical Issue',
    priority: 'medium',
    subject: 'Dashboard Loading Issue',
    status: 'answered',
  },
]

export const DEFAULT_PAYMENTS: PaymentRow[] = Array.from({ length: 5 }).map(
  () => ({
    id: 'ROTA-8349217',
    title: 'UI/UX Product Design Pro',
    method: 'Visa Card **** 7624',
    status: 'success',
    amount: '$119.20',
    tax: '$51.31 Tax',
  })
)

// Column proportions from the Figma row layouts:
// Support Ticket: 144 / 144 / 268 / 16 chevron
// Payments History: 254 / 181 / 97 / 16 chevron
const SUPPORT_GRID =
  'min-w-[560px] grid-cols-[minmax(0,144fr)_minmax(0,144fr)_minmax(0,268fr)_16px]'
const PAYMENT_GRID =
  'min-w-[560px] grid-cols-[minmax(0,254fr)_minmax(0,181fr)_minmax(0,97fr)_16px]'

const PRIORITY_BADGES: Record<SupportPriority, StatusBadgeSpec> = {
  high: STATUS_BADGES.highPriority,
  medium: STATUS_BADGES.mediumPriority,
  low: STATUS_BADGES.lowPriority,
}

const TICKET_STATUS_BADGES: Record<SupportStatus, StatusBadgeSpec> = {
  in_progress: STATUS_BADGES.inProgress,
  closed: STATUS_BADGES.closed,
  answered: STATUS_BADGES.answered,
}

export interface SupportTicketsCardProps {
  tickets?: SupportTicketRow[]
  searchQuery?: string
  onSearchChange?: (value: string) => void
  onFilterClick?: () => void
  empty?: boolean
  onTicketClick?: (ticket: SupportTicketRow) => void
}

export function SupportTicketsCard({
  tickets = DEFAULT_SUPPORT_TICKETS,
  searchQuery = '',
  onSearchChange,
  onFilterClick,
  empty = false,
  onTicketClick,
}: SupportTicketsCardProps) {
  return (
    <TableCard
      title='Support Ticket'
      searchQuery={searchQuery}
      onSearchChange={onSearchChange}
      onFilterClick={onFilterClick}
    >
      {empty ? (
        <div className='flex min-h-[410px] flex-1 flex-col items-center justify-center gap-6 rounded-[28px] bg-[#FAFAFA] px-4 py-8 text-center dark:bg-[#101010]'>
          <img
            src='/icons/empty-support-tickets.svg'
            alt=''
            width={165}
            height={155}
          />
          <p className='max-w-[240px] text-base leading-6 text-[#1e1e1e] dark:text-white'>
            Support Ticket is not available for display
          </p>
        </div>
      ) : (
        <div className='flex flex-1 flex-col gap-2 overflow-x-auto rounded-[28px] bg-[#FAFAFA] px-7 pt-4 pb-6 dark:bg-[#101010]'>
          <div
            className={cn(
              'grid h-6 shrink-0 items-center pl-2 pr-4',
              SUPPORT_GRID
            )}
          >
            <span className='flex items-center gap-2 px-4 text-xs leading-4 font-medium text-[#8E8E8E]'>
              <Ticket className='size-3.5 shrink-0' strokeWidth={1.5} />
              Ticket ID
            </span>
            <span className='flex items-center gap-2 px-4 text-xs leading-4 font-medium text-[#8E8E8E]'>
              <ListTree className='size-3.5 shrink-0' strokeWidth={1.5} />
              Category
            </span>
            <span className='flex items-center gap-2 px-4 text-xs leading-4 font-medium text-[#8E8E8E]'>
              <TextAlignStart className='size-3.5 shrink-0' strokeWidth={1.5} />
              Subject
            </span>
            <span />
          </div>

          {tickets.map((ticket, index) => (
            <button
              key={`${ticket.id}-${index}`}
              type='button'
              onClick={() => onTicketClick?.(ticket)}
              className={cn(
                'grid h-[84px] shrink-0 cursor-pointer items-center rounded-[16px] bg-white pl-2 pr-4 text-left transition-colors hover:bg-[#FDFDFD] dark:bg-[#0A0A0A] dark:hover:bg-[#121212]',
                SUPPORT_GRID
              )}
            >
              <span className='flex h-full min-w-0 flex-col justify-center px-4'>
                <span className='truncate text-sm leading-5 text-[#1F1F1F] dark:text-white'>
                  {ticket.id}
                </span>
                <span className='truncate text-xs leading-4 text-[#767676]'>
                  {ticket.date}
                </span>
              </span>
              <span className='flex h-full min-w-0 flex-col items-start justify-center px-4'>
                <span className='truncate text-sm leading-5 text-[#1F1F1F] dark:text-white'>
                  {ticket.category}
                </span>
                <StatusBadge {...PRIORITY_BADGES[ticket.priority]} />
              </span>
              <span className='flex h-full min-w-0 flex-col items-start justify-center px-4'>
                <span className='truncate text-sm leading-5 text-[#1F1F1F] dark:text-white'>
                  {ticket.subject}
                </span>
                <StatusBadge {...TICKET_STATUS_BADGES[ticket.status]} />
              </span>
              <ChevronRight
                className='size-4 text-[#1F1F1F] dark:text-white'
                strokeWidth={1.5}
              />
            </button>
          ))}
        </div>
      )}
    </TableCard>
  )
}

export interface PaymentsHistoryCardProps {
  payments?: PaymentRow[]
  searchQuery?: string
  onSearchChange?: (value: string) => void
  onFilterClick?: () => void
  empty?: boolean
  onPaymentClick?: (payment: PaymentRow) => void
}

export function PaymentsHistoryCard({
  payments = DEFAULT_PAYMENTS,
  searchQuery = '',
  onSearchChange,
  onFilterClick,
  empty = false,
  onPaymentClick,
}: PaymentsHistoryCardProps) {
  return (
    <TableCard
      title='Payments History'
      searchQuery={searchQuery}
      onSearchChange={onSearchChange}
      onFilterClick={onFilterClick}
    >
      {empty ? (
        <div className='flex min-h-[410px] flex-1 flex-col items-center justify-center gap-6 rounded-[28px] bg-[#FAFAFA] px-4 py-8 text-center dark:bg-[#101010]'>
          <img
            src='/icons/empty-payments-history.svg'
            alt=''
            width={201}
            height={159}
          />
          <p className='max-w-[300px] text-base leading-6 text-[#1e1e1e] dark:text-white'>
            Payments History is not available for display.
          </p>
        </div>
      ) : (
        <div className='flex flex-1 flex-col gap-2 overflow-x-auto rounded-[28px] bg-[#FAFAFA] px-7 pt-4 pb-6 dark:bg-[#101010]'>
          <div
            className={cn(
              'grid h-6 shrink-0 items-center pl-2 pr-4',
              PAYMENT_GRID
            )}
          >
            <span className='flex items-center gap-2 px-4 text-xs leading-4 font-medium text-[#8E8E8E]'>
              <ReceiptText className='size-3.5 shrink-0' strokeWidth={1.5} />
              Payment
            </span>
            <span className='flex items-center gap-2 px-4 text-xs leading-4 font-medium text-[#8E8E8E]'>
              <CreditCard className='size-3.5 shrink-0' strokeWidth={1.5} />
              Payment Method
            </span>
            <span className='flex items-center gap-2 px-4 text-xs leading-4 font-medium text-[#8E8E8E]'>
              <CircleDollarSign
                className='size-3.5 shrink-0'
                strokeWidth={1.5}
              />
              Amount
            </span>
            <span />
          </div>

          {payments.map((payment, index) => (
            <button
              key={`${payment.id}-${index}`}
              type='button'
              onClick={() => onPaymentClick?.(payment)}
              className={cn(
                'grid h-[84px] shrink-0 cursor-pointer items-center rounded-[16px] bg-white pl-2 pr-4 text-left transition-colors hover:bg-[#FDFDFD] dark:bg-[#0A0A0A] dark:hover:bg-[#121212]',
                PAYMENT_GRID
              )}
            >
              <span className='flex h-full min-w-0 flex-col justify-center px-4'>
                <span className='truncate text-sm leading-5 text-[#1F1F1F] dark:text-white'>
                  {payment.title}
                </span>
                <span className='truncate text-xs leading-4 text-[#767676]'>
                  ID: #{payment.id}
                </span>
              </span>
              <span className='flex h-full min-w-0 flex-col items-start justify-center px-4'>
                <span className='truncate text-sm leading-5 text-[#1F1F1F] dark:text-white'>
                  {payment.method}
                </span>
                <StatusBadge {...STATUS_BADGES.success} />
              </span>
              <span className='flex h-full min-w-0 flex-col justify-center px-4'>
                <span className='truncate text-sm leading-5 text-[#1F1F1F] dark:text-white'>
                  {payment.amount}
                </span>
                <span className='truncate text-xs leading-4 text-[#767676]'>
                  {payment.tax}
                </span>
              </span>
              <ChevronRight
                className='size-4 text-[#1F1F1F] dark:text-white'
                strokeWidth={1.5}
              />
            </button>
          ))}
        </div>
      )}
    </TableCard>
  )
}
