'use client'

import { useMemo, useState } from 'react'
import { Download, MessageSquare } from 'lucide-react'

import { cn } from '@/lib/utils'

import AdminSidebar, {
  DEFAULT_ADMIN_NAV_ITEMS,
  type AdminNavItem,
} from '@/components/layout/admin-sidebar'
import WorkspaceHeader from '@/components/layout/workspace-header'

import StatusBadge, { STATUS_BADGES } from './status-badge'
import TableCard from './table-card'

export interface PaymentHistoryRow {
  id: string
  title: string
  date: string
  time: string
  method: string
  amount: string
  tax: string
}

export const DEFAULT_PAYMENT_HISTORY: PaymentHistoryRow[] = Array.from({
  length: 3,
}).map(() => ({
  id: 'ROTA-8349217',
  title: 'UI/UX Product Design Pro',
  date: 'Apr 18, 2025',
  time: '15:35 Am',
  method: 'Visa Card **** 7624',
  amount: '$119.20',
  tax: '$51.31 Tax',
}))

const COLUMNS = [
  'Course',
  'Date',
  'Payment Method',
  'Amount',
  'Transaction ID',
] as const

// Figma column widths: 365 / 232 / 232 / 144 / 267 (total 1240)
const HISTORY_GRID =
  'min-w-[1000px] grid-cols-[minmax(0,365fr)_minmax(0,232fr)_minmax(0,232fr)_minmax(0,144fr)_minmax(0,267fr)]'

export interface PaymentsHistoryProps {
  firstName?: string
  userName?: string
  userEmail?: string
  avatarUrl?: string
  navItems?: AdminNavItem[]
  payments?: PaymentHistoryRow[]
  defaultSidebarOpen?: boolean
  onSidebarOpenChange?: (open: boolean) => void
  onSearchChange?: (value: string) => void
  onNotificationsClick?: () => void
  onSettingsClick?: () => void
  onFilterClick?: () => void
  onContactSupportClick?: (payment: PaymentHistoryRow) => void
  onReceiptClick?: (payment: PaymentHistoryRow) => void
  onLogoutClick?: () => void
}

/**
 * Student "Payments History" page from Figma frame 6:76405.
 */
export default function PaymentsHistory({
  firstName = 'Hossein',
  userName = 'Mohammad Hossein Valizadeh',
  userEmail = 'm.hoseyn.gm@gmail.com',
  avatarUrl = '/images/figma/user-avatar.jpg',
  navItems = DEFAULT_ADMIN_NAV_ITEMS,
  payments = DEFAULT_PAYMENT_HISTORY,
  defaultSidebarOpen = false,
  onSidebarOpenChange,
  onSearchChange,
  onNotificationsClick,
  onSettingsClick,
  onFilterClick,
  onContactSupportClick,
  onReceiptClick,
  onLogoutClick,
}: PaymentsHistoryProps) {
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

  const filteredPayments = useMemo(() => {
    if (!normalizedQuery) return payments
    return payments.filter((payment) =>
      [
        payment.id,
        payment.title,
        payment.date,
        payment.time,
        payment.method,
        payment.amount,
        payment.tax,
      ].some((field) => field.toLowerCase().includes(normalizedQuery))
    )
  }, [payments, normalizedQuery])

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
          title='Payments History'
          searchQuery={tableSearch}
          onSearchChange={setTableSearch}
          onFilterClick={onFilterClick}
          className='border border-[#EFEFEF] dark:border-white/[0.08]'
        >
          <div className='flex min-h-[763px] flex-1 flex-col rounded-[28px] px-7 pt-4 pb-6'>
            <div className='overflow-x-auto rounded-[16px] border border-[#EFEFEF] dark:border-white/[0.06]'>
              <div className='min-w-[1000px]'>
                <div
                  className={cn(
                    'grid h-12 items-center bg-[#F5F5F5] px-3 dark:bg-[#141414]',
                    HISTORY_GRID
                  )}
                >
                  {COLUMNS.map((column) => (
                    <span
                      key={column}
                      className='truncate px-4 text-xs leading-4 font-medium text-[#8E8E8E]'
                    >
                      {column}
                    </span>
                  ))}
                </div>

                {filteredPayments.map((payment, index) => (
                  <div
                    key={`${payment.id}-${index}`}
                    className={cn(
                      'grid h-[84px] items-center border-b border-[#F4F7FE] px-3 last:border-b-0 dark:border-white/[0.05]',
                      HISTORY_GRID
                    )}
                  >
                    <div className='flex min-w-0 flex-col justify-center px-4 py-6'>
                      <span className='truncate text-sm leading-5 text-[#1F1F1F] dark:text-white'>
                        {payment.title}
                      </span>
                      <span className='truncate text-xs leading-4 text-[#767676]'>
                        ID: #{payment.id}
                      </span>
                    </div>

                    <div className='flex min-w-0 flex-col justify-center px-4 py-6'>
                      <span className='truncate text-sm leading-5 text-[#1F1F1F] dark:text-white'>
                        {payment.date}
                      </span>
                      <span className='truncate text-xs leading-4 text-[#767676]'>
                        {payment.time}
                      </span>
                    </div>

                    <div className='flex min-w-0 flex-col items-start justify-center px-4 py-6'>
                      <span className='truncate text-sm leading-5 text-[#1F1F1F] dark:text-white'>
                        {payment.method}
                      </span>
                      <StatusBadge {...STATUS_BADGES.success} />
                    </div>

                    <div className='flex min-w-0 flex-col justify-center px-4 py-6'>
                      <span className='truncate text-sm leading-5 text-[#1F1F1F] dark:text-white'>
                        {payment.amount}
                      </span>
                      <span className='truncate text-xs leading-4 text-[#767676]'>
                        {payment.tax}
                      </span>
                    </div>

                    <div className='flex items-center gap-2 px-4 py-6'>
                      <button
                        type='button'
                        onClick={() => onContactSupportClick?.(payment)}
                        className='flex h-8 cursor-pointer items-center gap-1 rounded-full border border-[#EFEFEF] px-4 py-2 text-xs leading-4 font-medium whitespace-nowrap text-[#1E1E1E] transition-colors hover:bg-[#FAFAFA] dark:border-white/[0.08] dark:text-white dark:hover:bg-white/[0.04]'
                      >
                        <MessageSquare
                          className='size-3.5 shrink-0'
                          strokeWidth={1.5}
                        />
                        Contact Support
                      </button>
                      <button
                        type='button'
                        onClick={() => onReceiptClick?.(payment)}
                        className='flex h-8 cursor-pointer items-center gap-1 rounded-full border border-[#EFEFEF] px-4 py-2 text-xs leading-4 font-medium whitespace-nowrap text-[#1E1E1E] transition-colors hover:bg-[#FAFAFA] dark:border-white/[0.08] dark:text-white dark:hover:bg-white/[0.04]'
                      >
                        Receipt
                        <Download
                          className='size-3.5 shrink-0'
                          strokeWidth={1.5}
                        />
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
