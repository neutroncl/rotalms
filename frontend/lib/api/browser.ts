/**
 * Browser-side API helper.
 *
 * Every request goes through the same-origin `/api/backend` proxy which
 * attaches the httpOnly JWTs, refreshes expired access tokens and strips
 * credentials from responses. The Django API wraps payloads in an envelope:
 * `{ success, data, client_msg, dev_msg }` — `apiFetch` unwraps `data` and
 * turns unsuccessful responses into `ApiError`s.
 */

const PROXY_PREFIX = '/api/backend'

export interface ApiEnvelope<T> {
  success: boolean
  data: T
  client_msg?: string
  dev_msg?: string
}

export interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export class ApiError extends Error {
  status: number

  constructor(message: string, status = 0) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null
}

function firstString(value: unknown): string | undefined {
  if (typeof value === 'string' && value.trim().length > 0) return value.trim()
  if (Array.isArray(value)) {
    for (const item of value) {
      const found = firstString(item)
      if (found) return found
    }
  }
  return undefined
}

function extractErrorMessage(payload: unknown, fallback: string): string {
  const envelope = asRecord(payload)
  if (!envelope) return firstString(payload) ?? fallback

  const inner = asRecord(envelope.data)
  const candidates: unknown[] = [
    inner?.detail,
    inner?.message,
    envelope.detail,
    envelope.message,
  ]
  for (const key of ['non_field_errors', 'email', 'code', 'text', 'subject']) {
    if (inner && key in inner) candidates.push(inner[key])
  }
  // DRF validation errors: `{ field: ["message"] }`
  if (inner) {
    for (const value of Object.values(inner)) {
      candidates.push(value)
    }
  }
  for (const candidate of candidates) {
    const found = firstString(candidate)
    if (found) return found
  }
  return firstString(envelope.client_msg) ?? fallback
}

export interface ApiFetchOptions extends Omit<RequestInit, 'body'> {
  body?: BodyInit | object | null
}

export async function apiFetch<T>(
  path: string,
  options: ApiFetchOptions = {}
): Promise<T> {
  const { body, headers: rawHeaders, ...rest } = options
  const headers = new Headers(rawHeaders)
  headers.set('Accept', 'application/json')

  let requestBody: BodyInit | undefined
  if (body !== undefined && body !== null) {
    if (
      typeof body === 'string' ||
      body instanceof FormData ||
      body instanceof Blob ||
      body instanceof URLSearchParams ||
      body instanceof ArrayBuffer
    ) {
      requestBody = body
    } else {
      requestBody = JSON.stringify(body)
      if (!headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json')
      }
    }
  }

  let res: Response
  try {
    res = await fetch(`${PROXY_PREFIX}${path}`, {
      credentials: 'same-origin',
      cache: 'no-store',
      ...rest,
      headers,
      body: requestBody,
    })
  } catch {
    throw new ApiError(
      'Unable to reach the server. Please check your connection and try again.'
    )
  }

  const text = await res.text()
  let payload: unknown = null
  if (text) {
    try {
      payload = JSON.parse(text)
    } catch {
      payload = null
    }
  }

  const record = asRecord(payload)
  const envelopeFailed = record?.success === false

  if (!res.ok || envelopeFailed) {
    throw new ApiError(
      extractErrorMessage(payload, `Request failed (${res.status})`),
      res.status
    )
  }

  if (record && 'success' in record && 'data' in record) {
    return record.data as T
  }
  return payload as T
}

/**
 * Turns a DRF pagination `next` URL (absolute, pointing at the API host)
 * into a proxy-relative path.
 */
function toProxyPath(nextUrl: string): string | null {
  try {
    const url = new URL(nextUrl, 'http://localhost')
    const match = url.pathname.match(/\/api(\/v1\/.*)$/)
    if (!match) return null
    return `${match[1]}${url.search}`
  } catch {
    return null
  }
}

/** Fetches every page of a paginated endpoint and returns the flat results. */
export async function apiFetchAllPages<T>(
  path: string,
  options: Pick<ApiFetchOptions, 'headers' | 'signal'> = {},
  maxPages = 20
): Promise<PaginatedResponse<T>> {
  const first = await apiFetch<PaginatedResponse<T>>(path, options)
  const results: T[] = [...(first.results ?? [])]
  let next = first.next
  let pages = 1

  while (next && pages < maxPages) {
    const nextPath = toProxyPath(next)
    if (!nextPath) break
    const page = await apiFetch<PaginatedResponse<T>>(nextPath, options)
    results.push(...(page.results ?? []))
    next = page.next
    pages += 1
  }

  return { ...first, results, next: null }
}
