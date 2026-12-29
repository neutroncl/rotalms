'use client'

import { useMemo, useState } from 'react'

import AdminSidebar, {
  DEFAULT_ADMIN_NAV_ITEMS,
  type AdminNavItem,
} from '@/components/layout/admin-sidebar'
import WorkspaceHeader from '@/components/layout/workspace-header'

import AdminKpiRow from './kpi-row'
import AdminRevenueAnalytics from './revenue-analytics'
import {
  DEFAULT_PAYMENTS,
  DEFAULT_SUPPORT_TICKETS,
  PaymentsHistoryCard,
  SupportTicketsCard,
  type PaymentRow,
  type SupportTicketRow,
} from './table-cards'

export type AdminDashboardState = 'data' | 'empty' | 'zero'

export interface AdminDashboardProps {
  /**
   * Which of the Figma dashboard variants to render:
   * - `data`  — 65:20872 (populated dashboard)
   * - `empty` — 65:21247 (empty Support Ticket / Payments History cards)
   * - `zero`  — 65:21353 (zero-value KPI + analytics)
   */
  state?: AdminDashboardState
  firstName?: string
  userName?: string
  userEmail?: string
  avatarUrl?: string
  navItems?: AdminNavItem[]
  supportTickets?: SupportTicketRow[]
  payments?: PaymentRow[]
  defaultSidebarOpen?: boolean
  onSidebarOpenChange?: (open: boolean) => void
  onSearchChange?: (value: string) => void
  onNotificationsClick?: () => void
  onSettingsClick?: () => void
  onManageCoursesClick?: () => void
  onViewAllTicketsClick?: () => void
  onInstructorsFilterClick?: () => void
  onCoursesFilterClick?: () => void
  onTicketFilterClick?: () => void
  onPaymentFilterClick?: () => void
  onSupportTicketClick?: (ticket: SupportTicketRow) => void
  onPaymentClick?: (payment: PaymentRow) => void
  onLogoutClick?: () => void
}

export default function AdminDashboard({
  state = 'data',
  firstName = 'Hossein',
  userName = 'Mohammad Hossein Valizadeh',
  userEmail = 'm.hoseyn.gm@gmail.com',
  avatarUrl = '/images/figma/user-avatar.jpg',
  navItems = DEFAULT_ADMIN_NAV_ITEMS,
  supportTickets = DEFAULT_SUPPORT_TICKETS,
  payments = DEFAULT_PAYMENTS,
  defaultSidebarOpen = false,
  onSidebarOpenChange,
  onSearchChange,
  onNotificationsClick,
  onSettingsClick,
  onManageCoursesClick,
  onViewAllTicketsClick,
  onInstructorsFilterClick,
  onCoursesFilterClick,
  onTicketFilterClick,
  onPaymentFilterClick,
  onSupportTicketClick,
  onPaymentClick,
  onLogoutClick,
}: AdminDashboardProps) {
  const [sidebarOpen, setSidebarOpen] = useState(defaultSidebarOpen)
  const [searchQuery, setSearchQuery] = useState('')
  const [ticketSearch, setTicketSearch] = useState('')
  const [paymentSearch, setPaymentSearch] = useState('')

  const setSidebar = (open: boolean) => {
    setSidebarOpen(open)
    onSidebarOpenChange?.(open)
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    onSearchChange?.(value)
  }

  const normalizedTicketQuery = ticketSearch.trim().toLowerCase()
  const normalizedPaymentQuery = paymentSearch.trim().toLowerCase()

  const filteredTickets = useMemo(() => {
    if (!normalizedTicketQuery) return supportTickets
    return supportTickets.filter((ticket) =>
      [
        ticket.id,
        ticket.date,
        ticket.category,
        ticket.subject,
        ticket.priority,
        ticket.status,
      ].some((field) => field.toLowerCase().includes(normalizedTicketQuery))
    )
  }, [supportTickets, normalizedTicketQuery])

  const filteredPayments = useMemo(() => {
    if (!normalizedPaymentQuery) return payments
    return payments.filter((payment) =>
      [payment.id, payment.title, payment.method, payment.amount, payment.tax].some(
        (field) => field.toLowerCase().includes(normalizedPaymentQuery)
      )
    )
  }, [payments, normalizedPaymentQuery])

  const isZero = state === 'zero'
  const showEmptyTickets =
    state === 'empty' ||
    (normalizedTicketQuery.length > 0 && filteredTickets.length === 0)
  const showEmptyPayments =
    state === 'empty' ||
    (normalizedPaymentQuery.length > 0 && filteredPayments.length === 0)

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

        <AdminKpiRow
          zero={isZero}
          onManageCoursesClick={onManageCoursesClick}
          onViewAllTicketsClick={onViewAllTicketsClick}
        />

        <AdminRevenueAnalytics
          zero={isZero}
          onInstructorsFilterClick={onInstructorsFilterClick}
          onCoursesFilterClick={onCoursesFilterClick}
        />

        <div className='grid grid-cols-1 gap-2 lg:grid-cols-2'>
          <SupportTicketsCard
            tickets={filteredTickets}
            searchQuery={ticketSearch}
            onSearchChange={setTicketSearch}
            onFilterClick={onTicketFilterClick}
            empty={showEmptyTickets}
            onTicketClick={onSupportTicketClick}
          />
          <PaymentsHistoryCard
            payments={filteredPayments}
            searchQuery={paymentSearch}
            onSearchChange={setPaymentSearch}
            onFilterClick={onPaymentFilterClick}
            empty={showEmptyPayments}
            onPaymentClick={onPaymentClick}
          />
        </div>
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
