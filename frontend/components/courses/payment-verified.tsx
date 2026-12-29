'use client'

import { useState, type ReactNode } from 'react'
import { ArrowRight, Download } from 'lucide-react'

import { cn } from '@/lib/utils'

import AdminSidebar, {
  DEFAULT_ADMIN_NAV_ITEMS,
  type AdminNavItem,
} from '@/components/layout/admin-sidebar'
import WorkspaceHeader from '@/components/layout/workspace-header'

export type PaymentVerifiedMethod = 'card' | 'crypto'

export interface PaymentVerifiedProps {
  method?: PaymentVerifiedMethod
  firstName?: string
  userName?: string
  userEmail?: string
  avatarUrl?: string
  navItems?: AdminNavItem[]
  orderNumber?: string
  accessLevel?: string
  dateTime?: string
  cardLast4?: string
  tax?: string
  cardTotal?: string
  cryptoTotal?: string
  transactionId?: string
  defaultSidebarOpen?: boolean
  onSidebarOpenChange?: (open: boolean) => void
  onSearchChange?: (value: string) => void
  onNotificationsClick?: () => void
  onSettingsClick?: () => void
  onDownloadInvoiceClick?: () => void
  onStartLearningClick?: () => void
  onViewExplorerClick?: () => void
  onLogoutClick?: () => void
}

interface DetailRow {
  label: string
  value: ReactNode
  valueClassName?: string
}

/**
 * Payment confirmation page from Figma frames 6:76465 (card) and 6:76632 (crypto).
 */
export default function PaymentVerified({
  method = 'card',
  firstName = 'Hossein',
  userName = 'Mohammad Hossein Valizadeh',
  userEmail = 'm.hoseyn.gm@gmail.com',
  avatarUrl = '/images/figma/user-avatar.jpg',
  navItems = DEFAULT_ADMIN_NAV_ITEMS,
  orderNumber = '#ROTA-992834',
  accessLevel = 'Lifetime Access',
  dateTime = '18 May 2026, 14:42 GST',
  cardLast4 = '7624',
  tax = '$65.00',
  cardTotal = '$345.00',
  cryptoTotal = '345.00 USDT',
  transactionId = '0x7121...d081b4',
  defaultSidebarOpen = false,
  onSidebarOpenChange,
  onSearchChange,
  onNotificationsClick,
  onSettingsClick,
  onDownloadInvoiceClick,
  onStartLearningClick,
  onViewExplorerClick,
  onLogoutClick,
}: PaymentVerifiedProps) {
  const [sidebarOpen, setSidebarOpen] = useState(defaultSidebarOpen)
  const [searchQuery, setSearchQuery] = useState('')

  const setSidebar = (open: boolean) => {
    setSidebarOpen(open)
    onSidebarOpenChange?.(open)
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    onSearchChange?.(value)
  }

  const isCrypto = method === 'crypto'

  const baseRows: DetailRow[] = [
    { label: 'Order Number', value: orderNumber },
    { label: 'Access Level', value: accessLevel },
    {
      label: 'Payment Status',
      value: isCrypto ? 'Confirmed' : 'successful',
      valueClassName: 'text-[#0C9D61]',
    },
    { label: 'Date & Time', value: dateTime },
  ]

  const paymentRows: DetailRow[] = isCrypto
    ? [
        {
          label: 'Payment Method',
          value: (
            <span className='inline-flex items-center gap-1'>
              <img
                src='/icons/crypto-tether.svg'
                alt=''
                width={24}
                height={24}
                className='size-6 shrink-0'
              />
              USDT (BSC Network)
            </span>
          ),
        },
        {
          label: 'Transaction ID',
          value: transactionId,
          valueClassName: 'text-[#007AFF]',
        },
        { label: 'Total amount', value: cryptoTotal },
      ]
    : [
        { label: 'Payment Method', value: `Visa **** ${cardLast4}` },
        { label: 'Tax (9% VAT)', value: tax },
        { label: 'Total amount', value: cardTotal },
      ]

  const rows = [...baseRows, ...paymentRows]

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

        <section className='flex min-h-[835px] w-full items-center justify-center rounded-[32px] bg-white px-4 py-10 sm:px-8 lg:px-16 dark:bg-[#0A0A0A]'>
          <div className='flex w-full max-w-[1201px] flex-col items-center gap-8 rounded-[16px] p-4 sm:p-8 xl:flex-row xl:gap-16'>
            <img
              src='/icons/payment-verified-illustration.svg'
              alt=''
              width={597}
              height={492}
              className='h-auto w-full max-w-[597px] shrink-0'
            />

            <div className='flex w-full max-w-[476px] flex-col gap-8'>
              <div className='flex flex-col gap-2 text-center'>
                <h1 className='text-2xl leading-8 font-normal text-black dark:text-white'>
                  Welcome to the Course
                </h1>
                <p className='text-xs leading-4 font-medium text-[#757575]'>
                  Your payment was successful. We&apos;ve sent the receipt to
                  your email
                </p>
              </div>

              <div className='flex flex-col gap-3'>
                {rows.map((row, index) => (
                  <DetailLine key={row.label} row={row} showDivider={index < rows.length - 1} />
                ))}
              </div>

              {isCrypto ? (
                <div className='flex flex-col gap-4'>
                  <div className='flex items-center justify-center gap-2'>
                    <button
                      type='button'
                      onClick={onViewExplorerClick}
                      className='flex h-11 w-[146px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#EFEFEF] px-5 py-3 text-sm leading-5 font-medium whitespace-nowrap text-[#4B4B4B] transition-colors hover:bg-[#FAFAFA] dark:border-white/[0.08] dark:text-white dark:hover:bg-white/[0.04]'
                    >
                      View on Explorer
                    </button>
                    <button
                      type='button'
                      onClick={onStartLearningClick}
                      className='flex h-11 min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#95FF00] px-3 py-2 text-sm leading-5 font-medium text-[#1F1F1F] transition-opacity hover:opacity-90'
                    >
                      Start Learning
                      <ArrowRight className='size-4 shrink-0' strokeWidth={1.5} />
                    </button>
                  </div>
                  <p className='text-xs leading-4 font-medium text-[#757575]'>
                    Transaction confirmed on-chain. Your access is now
                    permanent.
                  </p>
                </div>
              ) : (
                <div className='flex items-center justify-center gap-2'>
                  <button
                    type='button'
                    onClick={onDownloadInvoiceClick}
                    className='flex h-11 w-[175px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#EFEFEF] px-5 py-3 text-sm leading-5 font-medium whitespace-nowrap text-[#4B4B4B] transition-colors hover:bg-[#FAFAFA] dark:border-white/[0.08] dark:text-white dark:hover:bg-white/[0.04]'
                  >
                    Download Invoice
                    <Download className='size-4 shrink-0' strokeWidth={1.2} />
                  </button>
                  <button
                    type='button'
                    onClick={onStartLearningClick}
                    className='flex h-11 min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#95FF00] px-3 py-2 text-sm leading-5 font-medium text-[#1F1F1F] transition-opacity hover:opacity-90'
                  >
                    Start Learning
                    <ArrowRight className='size-4 shrink-0' strokeWidth={1.5} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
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

function DetailLine({
  row,
  showDivider,
}: {
  row: DetailRow
  showDivider: boolean
}) {
  return (
    <>
      <div className='flex items-center justify-between gap-1'>
        <span className='text-xs leading-5 font-medium text-[#4B4B4B]'>
          {row.label}
        </span>
        <span
          className={cn(
            'text-right text-base leading-6 font-normal text-[#1E1E1E] dark:text-white',
            row.valueClassName
          )}
        >
          {row.value}
        </span>
      </div>
      {showDivider && <div className='h-px w-full bg-[#EFEFEF] dark:bg-white/[0.06]' />}
    </>
  )
}
