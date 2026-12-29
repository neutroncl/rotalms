'use client'

import { useMemo, useState } from 'react'
import {
  Download,
  Eye,
  ReceiptText,
  TrendingUp,
  Undo2,
  type LucideIcon,
} from 'lucide-react'

import { cn } from '@/lib/utils'

import AdminSidebar, {
  DEFAULT_ADMIN_NAV_ITEMS,
  type AdminNavItem,
} from '@/components/layout/admin-sidebar'
import WorkspaceHeader from '@/components/layout/workspace-header'

import StatusBadge, { STATUS_BADGES } from './status-badge'
import TableCard from './table-card'

export type PaymentModuleTab = 'payments' | 'refunds' | 'payout-requests'

export type PaymentTransactionStatus =
  | 'paid'
  | 'pending'
  | 'failed'
  | 'refunded'

export interface PaymentTransactionRow {
  id: string
  userName: string
  userEmail: string
  date: string
  time: string
  status: PaymentTransactionStatus
  course: string
  courseCode: string
  gateway: string
  method: string
  amount: string
  fee: string
}

export const DEFAULT_PAYMENT_TRANSACTIONS: PaymentTransactionRow[] =
  (
    [
      'paid',
      'pending',
      'failed',
      'refunded',
      'paid',
      'paid',
      'paid',
      'paid',
      'paid',
    ] as PaymentTransactionStatus[]
  ).map((status) => ({
    id: 'TRX-104928',
    userName: 'Hossein valizadeh',
    userEmail: 'm.hoseyn.gm@gmail.com',
    date: '2026-05-31',
    time: '14:22',
    status,
    course: 'UI/UX Product Design Pro',
    courseCode: 'COURSE-9A2D-6C7F',
    gateway: 'Card/Wallet',
    method: 'Visa **** 7624',
    amount: '$49.00',
    fee: '9% - $8',
  }))

const TABS: {
  id: PaymentModuleTab
  label: string
  icon: LucideIcon
  activeClass: string
}[] = [
  {
    id: 'payments',
    label: 'Payments',
    icon: ReceiptText,
    activeClass: 'bg-[#1F1F1F] px-8 text-white',
  },
  {
    id: 'refunds',
    label: 'Refunds',
    icon: Undo2,
    activeClass: 'bg-[#1F1F1F] px-6 text-white',
  },
  {
    id: 'payout-requests',
    label: 'Payout Requests',
    icon: TrendingUp,
    activeClass: 'bg-[#1F1F1F] px-6 text-white',
  },
]

const COLUMNS = [
  'User (Payer)',
  'Date & Time',
  'Transaction ID',
  'Course / Product',
  'Gateway / Method',
  'Amount - Fees',
  'Actions',
] as const

// Figma column widths: 270 / 178 / 161 / 270 / 177 / 124 / 92 (total 1273)
const PAYMENTS_GRID =
  'min-w-[1000px] grid-cols-[minmax(0,270fr)_minmax(0,178fr)_minmax(0,161fr)_minmax(0,270fr)_minmax(0,177fr)_minmax(0,124fr)_minmax(0,92fr)]'

export interface PaymentsModuleProps {
  firstName?: string
  userName?: string
  userEmail?: string
  avatarUrl?: string
  navItems?: AdminNavItem[]
  transactions?: PaymentTransactionRow[]
  defaultTab?: PaymentModuleTab
  onTabChange?: (tab: PaymentModuleTab) => void
  defaultSidebarOpen?: boolean
  onSidebarOpenChange?: (open: boolean) => void
  onSearchChange?: (value: string) => void
  onNotificationsClick?: () => void
  onSettingsClick?: () => void
  onFilterClick?: () => void
  onTransactionClick?: (transaction: PaymentTransactionRow) => void
  onDownloadClick?: (transaction: PaymentTransactionRow) => void
  onLogoutClick?: () => void
}

export default function PaymentsModule({
  firstName = 'Hossein',
  userName = 'Mohammad Hossein Valizadeh',
  userEmail = 'm.hoseyn.gm@gmail.com',
  avatarUrl = '/images/figma/user-avatar.jpg',
  navItems = DEFAULT_ADMIN_NAV_ITEMS,
  transactions = DEFAULT_PAYMENT_TRANSACTIONS,
  defaultTab = 'payments',
  onTabChange,
  defaultSidebarOpen = false,
  onSidebarOpenChange,
  onSearchChange,
  onNotificationsClick,
  onSettingsClick,
  onFilterClick,
  onTransactionClick,
  onDownloadClick,
  onLogoutClick,
}: PaymentsModuleProps) {
  const [sidebarOpen, setSidebarOpen] = useState(defaultSidebarOpen)
  const [activeTab, setActiveTab] = useState<PaymentModuleTab>(defaultTab)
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

  const handleTabChange = (tab: PaymentModuleTab) => {
    setActiveTab(tab)
    onTabChange?.(tab)
  }

  const normalizedQuery = tableSearch.trim().toLowerCase()

  const filteredTransactions = useMemo(() => {
    if (!normalizedQuery) return transactions
    return transactions.filter((transaction) =>
      [
        transaction.id,
        transaction.userName,
        transaction.userEmail,
        transaction.date,
        transaction.time,
        transaction.status,
        transaction.course,
        transaction.courseCode,
        transaction.gateway,
        transaction.method,
        transaction.amount,
        transaction.fee,
      ].some((field) => field.toLowerCase().includes(normalizedQuery))
    )
  }, [transactions, normalizedQuery])

  return (
    <main className='min-h-screen w-full bg-[#F5F5F5] p-4 sm:p-6 lg:p-14 dark:bg-[#141414]'>
      <div className='mx-auto flex w-full max-w-[1328px] flex-col gap-2'>
        <WorkspaceHeader
          firstName={firstName}
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          onMenuClick={() => setSidebar(true)}
          onNotificationsClick={onNotificationsClick}
          onSettingsClick={onSettingsClick}
        />

        {/* Title + Module Tabs */}
        <div className='flex min-h-[64px] flex-wrap items-center justify-between gap-4'>
          <h1 className='text-2xl leading-8 font-semibold text-black dark:text-white'>
            Payments Module
          </h1>

          <div
            role='tablist'
            aria-label='Payments module views'
            className='flex flex-wrap items-center rounded-full border border-[#EFEFEF] p-1 dark:border-white/[0.08]'
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type='button'
                  role='tab'
                  aria-selected={isActive}
                  onClick={() => handleTabChange(tab.id)}
                  className={cn(
                    'flex h-10 cursor-pointer items-center justify-center gap-1 rounded-full text-xs leading-4 font-medium transition-colors',
                    isActive
                      ? tab.activeClass
                      : 'px-6 text-[#CACACA] hover:text-[#757575]'
                  )}
                >
                  <tab.icon className='size-3.5 shrink-0' strokeWidth={1.75} />
                  <span className='whitespace-nowrap'>{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <TableCard
          title='Payments / Transactions'
          searchQuery={tableSearch}
          onSearchChange={setTableSearch}
          onFilterClick={onFilterClick}
        >
          <div className='flex flex-1 flex-col px-6 pb-6'>
            <div className='overflow-x-auto rounded-[16px] border border-[#EFEFEF] dark:border-white/[0.06]'>
              <div
                className={cn(
                  'grid h-10 items-center bg-[#F5F5F5] text-xs leading-4 text-[#8E8E8E] dark:bg-[#141414]',
                  PAYMENTS_GRID
                )}
              >
                {COLUMNS.map((column) => (
                  <span
                    key={column}
                    className='truncate px-4 whitespace-nowrap'
                  >
                    {column}
                  </span>
                ))}
              </div>

              {filteredTransactions.map((transaction, index) => (
                <div
                  key={`${transaction.id}-${index}`}
                  className={cn(
                    'grid h-[72px] items-center border-b border-[#EFEFEF] text-[#1F1F1F] last:border-b-0 dark:border-white/[0.06] dark:text-white',
                    index % 2 === 1
                      ? 'bg-[#FAFAFA] dark:bg-[#101010]'
                      : 'bg-white dark:bg-[#0A0A0A]',
                    PAYMENTS_GRID
                  )}
                >
                  <button
                    type='button'
                    onClick={() => onTransactionClick?.(transaction)}
                    className='flex h-full min-w-0 cursor-pointer flex-col justify-center px-6 text-left'
                  >
                    <span className='truncate text-sm leading-5'>
                      {transaction.userName}
                    </span>
                    <span className='truncate text-xs leading-4 text-[#8E8E8E]'>
                      {transaction.userEmail}
                    </span>
                  </button>

                  <div className='flex min-w-0 flex-col px-4'>
                    <span className='truncate text-sm leading-5'>
                      {transaction.date}
                    </span>
                    <span className='truncate text-xs leading-4 text-[#8E8E8E]'>
                      {transaction.time}
                    </span>
                  </div>

                  <div className='flex min-w-0 flex-col items-start px-4'>
                    <span className='truncate text-sm leading-5'>
                      {transaction.id}
                    </span>
                    <StatusBadge {...STATUS_BADGES[transaction.status]} />
                  </div>

                  <div className='flex min-w-0 flex-col px-4'>
                    <span className='truncate text-sm leading-5'>
                      {transaction.course}
                    </span>
                    <span className='truncate text-xs leading-4 text-[#8E8E8E]'>
                      {transaction.courseCode}
                    </span>
                  </div>

                  <div className='flex min-w-0 flex-col px-4'>
                    <span className='truncate text-sm leading-5'>
                      {transaction.gateway}
                    </span>
                    <span className='truncate text-xs leading-4 text-[#8E8E8E]'>
                      {transaction.method}
                    </span>
                  </div>

                  <div className='flex min-w-0 flex-col px-4'>
                    <span className='truncate text-sm leading-5'>
                      {transaction.amount}
                    </span>
                    <span className='truncate text-xs leading-4 text-[#8E8E8E]'>
                      {transaction.fee}
                    </span>
                  </div>

                  <div className='flex items-center justify-center px-4'>
                    <button
                      type='button'
                      aria-label='Download transaction receipt'
                      onClick={() => onDownloadClick?.(transaction)}
                      className='flex h-10 w-8 cursor-pointer items-center justify-center rounded-md text-[#606A80] transition-colors hover:bg-[#F0F0F0] dark:hover:bg-white/[0.06]'
                    >
                      <Download className='size-4' strokeWidth={1.2} />
                    </button>
                    <button
                      type='button'
                      aria-label='View transaction'
                      onClick={() => onTransactionClick?.(transaction)}
                      className='flex h-10 w-7 cursor-pointer items-center justify-center rounded-md text-[#606A80] transition-colors hover:bg-[#F0F0F0] dark:hover:bg-white/[0.06]'
                    >
                      <Eye className='size-5' strokeWidth={1.2} />
                    </button>
                  </div>
                </div>
              ))}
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
