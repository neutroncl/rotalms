import { apiFetch, apiFetchAllPages } from './browser'
import { ENDPOINTS } from './endpoints'
import type {
  SUPPORT_TICKET_PRIORITY,
  SUPPORT_TICKET_STATUS,
  SupportTicket,
  SupportTicketComment,
} from '@/types/support-ticket'
import type { User, USER_ROLE } from '@/types/user'

export interface ApiTicketListRow {
  id: string
  category: string
  subject: string
  status?: SUPPORT_TICKET_STATUS
  priority?: SUPPORT_TICKET_PRIORITY
  last_comment_date: string | null
  updated_at: string
}

export interface ApiTicketComment {
  id: number
  created_by: string
  text: string
  created_at: string | null
  attachment?: string | null
}

export interface ApiTicketDetail {
  id: string
  created_by: string
  category: string
  subject: string
  issue_description: string
  priority?: SUPPORT_TICKET_PRIORITY
  status?: SUPPORT_TICKET_STATUS
  assignee?: string | null
  created_at: string
  updated_at: string
  comments: ApiTicketComment[]
}

export interface CreateTicketInput {
  category: string
  subject: string
  issue_description: string
  priority: SUPPORT_TICKET_PRIORITY
}

export type UpdateTicketInput = Partial<{
  category: string
  subject: string
  issue_description: string
  priority: SUPPORT_TICKET_PRIORITY
  status: SUPPORT_TICKET_STATUS
}>

function parseDate(value?: string | null): Date {
  if (!value) return new Date(0)
  const parsed = new Date(value)
  return Number.isNaN(parsed.getTime()) ? new Date(0) : parsed
}

/**
 * The API serialises users with DRF's `StringRelatedField` (e.g. the user's
 * full name or email). The UI expects `User` objects, so split the display
 * name into first / last name.
 */
function userFromString(
  value: string | null | undefined,
  role: USER_ROLE = 'user',
  idPrefix = 'api-user'
): User {
  const raw = (value ?? '').trim()
  // DRF's StringRelatedField serialises the User model's `__str__`, which is
  // the account email. Turn it into a readable display name.
  const display = raw.includes('@')
    ? raw.split('@')[0].replace(/[._-]+/g, ' ')
    : raw
  const parts = display.split(/\s+/).filter(Boolean)
  const first = parts[0] ?? ''
  const last = parts.slice(1).join(' ')
  const now = new Date(0)
  return {
    id: `${idPrefix}:${raw || 'unknown'}`,
    first_name: first || raw || 'Unknown',
    last_name: last,
    role,
    status: 'offline',
    created_at: now,
    updated_at: now,
  }
}

function mapComment(comment: ApiTicketComment): SupportTicketComment {
  return {
    id: String(comment.id),
    author: userFromString(comment.created_by, 'user', 'comment-author'),
    message: comment.text,
    created_at: parseDate(comment.created_at),
  }
}

export function mapTicketDetail(ticket: ApiTicketDetail): SupportTicket {
  return {
    id: ticket.id,
    created_by: userFromString(ticket.created_by, 'user', 'ticket-author'),
    category: ticket.category,
    subject: ticket.subject,
    priority: ticket.priority,
    status: ticket.status,
    assignee: ticket.assignee
      ? userFromString(ticket.assignee, 'superuser', 'ticket-assignee')
      : undefined,
    comments: (ticket.comments ?? []).map(mapComment),
    created_at: parseDate(ticket.created_at),
    updated_at: parseDate(ticket.updated_at),
  }
}

export function mapTicketListRow(row: ApiTicketListRow): SupportTicket {
  return {
    id: row.id,
    created_by: userFromString('', 'user', 'ticket-author'),
    category: row.category,
    subject: row.subject,
    priority: row.priority,
    status: row.status,
    comments: [],
    created_at: parseDate(row.last_comment_date ?? row.updated_at),
    updated_at: parseDate(row.updated_at),
  }
}

export async function listTickets(signal?: AbortSignal): Promise<ApiTicketListRow[]> {
  const page = await apiFetchAllPages<ApiTicketListRow>(
    ENDPOINTS.TICKET.GET_ALL_TICKETS.path,
    { signal }
  )
  return page.results
}

export async function listDetailedTickets(
  signal?: AbortSignal
): Promise<SupportTicket[]> {
  const rows = await listTickets(signal)
  if (rows.length === 0) return []

  const details = await Promise.all(
    rows.map(async (row) => {
      try {
        const detail = await getTicket(row.id, signal)
        return mapTicketDetail(detail)
      } catch {
        return mapTicketListRow(row)
      }
    })
  )
  return details
}

export function getTicket(ticketId: string, signal?: AbortSignal): Promise<ApiTicketDetail> {
  return apiFetch<ApiTicketDetail>(
    ENDPOINTS.TICKET.GET_TICKET_BY_ID.path({ ticket_id: ticketId }),
    { signal }
  )
}

export function createTicket(input: CreateTicketInput): Promise<ApiTicketDetail> {
  return apiFetch<ApiTicketDetail>(ENDPOINTS.TICKET.CREATE_TICKET.path, {
    method: ENDPOINTS.TICKET.CREATE_TICKET.method,
    body: input,
  })
}

export function addTicketComment(
  ticketId: string,
  text: string
): Promise<ApiTicketComment> {
  return apiFetch<ApiTicketComment>(
    ENDPOINTS.TICKET.ADD_COMMENT_TO_TICKET.path({ ticket_id: ticketId }),
    {
      method: ENDPOINTS.TICKET.ADD_COMMENT_TO_TICKET.method,
      body: { text },
    }
  )
}

export function updateTicket(
  ticketId: string,
  patch: UpdateTicketInput
): Promise<ApiTicketDetail> {
  const endpoint = ENDPOINTS.TICKET.UPDATE_TICKET_PARTIAL
  return apiFetch<ApiTicketDetail>(
    endpoint.path({ ticket_id: ticketId }),
    { method: endpoint.method, body: patch }
  )
}
