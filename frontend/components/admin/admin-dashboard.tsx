'use client'

import { useEffect, useMemo, useState } from 'react'

import AdminSidebar, {
  DEFAULT_ADMIN_NAV_ITEMS,
  type AdminNavItem,
} from '@/components/layout/admin-sidebar'
import WorkspaceHeader from '@/components/layout/workspace-header'
import { listCourses } from '@/lib/api/courses'
import { listTickets } from '@/lib/api/tickets'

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

function formatTicketDate(value: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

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
  const [liveTickets, setLiveTickets] = useState<SupportTicketRow[] | null>(
    null
  )
  const [liveCoursesCount, setLiveCoursesCount] = useState<number | null>(null)

  useEffect(() => {
    let cancelled = false

    // Superusers receive every ticket from `GET /v1/ticket/`.
    listTickets()
      .then((rows) => {
        if (cancelled || rows.length === 0) return
        setLiveTickets(
          rows.map((row) => ({
            id: row.id,
            date: formatTicketDate(row.last_comment_date ?? row.updated_at),
            category: row.category,
            priority: row.priority ?? 'medium',
            subject: row.subject,
            status: row.status ?? 'in_progress',
          }))
        )
      })
      .catch(() => {
        // Keep the Figma demo rows when the API is unavailable.
      })

    // Public course catalogue backs the "Active courses" KPI.
    listCourses({ pageSize: 1 })
      .then((page) => {
        if (!cancelled && page.count > 0) setLiveCoursesCount(page.count)
      })
      .catch(() => {
        // Keep the Figma demo value when the catalogue is unavailable.
      })

    return () => {
      cancelled = true
    }
  }, [])

  const resolvedTickets = liveTickets ?? supportTickets
  const openTicketsCount = liveTickets
    ? liveTickets.filter((ticket) => ticket.status !== 'closed').length
    : undefined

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
    if (!normalizedTicketQuery) return resolvedTickets
    return resolvedTickets.filter((ticket) =>
      [
        ticket.id,
        ticket.date,
        ticket.category,
        ticket.subject,
        ticket.priority,
        ticket.status,
      ].some((field) => field.toLowerCase().includes(normalizedTicketQuery))
    )
  }, [resolvedTickets, normalizedTicketQuery])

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
          activeCoursesCount={liveCoursesCount ?? undefined}
          openTicketsCount={openTicketsCount}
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
