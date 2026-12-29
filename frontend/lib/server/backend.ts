export const SESSION_COOKIES = {
  access: 'access_token',
  refresh: 'refresh_token',
} as const

export interface BackendTokens {
  access?: string
  refresh?: string
}

type JsonRecord = Record<string, unknown>

const SENSITIVE_KEYS = [
  'access',
  'refresh',
  'access_token',
  'refresh_token',
  '_debug_otp',
] as const

function asRecord(value: unknown): JsonRecord | null {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as JsonRecord)
    : null
}

function asNonEmptyString(value: unknown): string | undefined {
  return typeof value === 'string' && value.length > 0 ? value : undefined
}

export function getBackendBaseUrl(): string {
  const raw = (
    process.env.API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    ''
  ).trim()
  if (!raw) {
    throw new Error('API_BASE_URL or NEXT_PUBLIC_API_BASE_URL must be defined')
  }
  const normalized = raw.replace(/\/+$/, '')
  return normalized.endsWith('/api') ? normalized : `${normalized}/api`
}

export function backendUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return `${getBackendBaseUrl()}${normalizedPath}`
}

/**
 * Pulls a JWT pair out of either a plain DRF response or the enveloped
 * `{ success, data }` format used when USE_API_ENVELOPE is enabled.
 */
export function extractTokens(payload: unknown): BackendTokens {
  const root = asRecord(payload)
  const data = asRecord(root?.data)
  const tokens = asRecord(root?.tokens) ?? asRecord(data?.tokens)

  const access =
    asNonEmptyString(root?.access) ??
    asNonEmptyString(root?.access_token) ??
    asNonEmptyString(data?.access) ??
    asNonEmptyString(data?.access_token) ??
    asNonEmptyString(tokens?.access) ??
    asNonEmptyString(tokens?.access_token)

  const refresh =
    asNonEmptyString(root?.refresh) ??
    asNonEmptyString(root?.refresh_token) ??
    asNonEmptyString(data?.refresh) ??
    asNonEmptyString(data?.refresh_token) ??
    asNonEmptyString(tokens?.refresh) ??
    asNonEmptyString(tokens?.refresh_token)

  return { access, refresh }
}

/**
 * Removes credentials and debug-only fields from a backend payload before it
 * is sent to the browser.
 */
export function sanitizeResponsePayload(payload: unknown): unknown {
  if (Array.isArray(payload)) {
    return payload.map(sanitizeResponsePayload)
  }
  const record = asRecord(payload)
  if (!record) return payload

  const clone: JsonRecord = { ...record }
  for (const key of SENSITIVE_KEYS) {
    delete clone[key]
  }
  if (clone.data) {
    clone.data = sanitizeResponsePayload(clone.data)
  }
  if (clone.tokens) {
    clone.tokens = sanitizeResponsePayload(clone.tokens)
  }
  return clone
}
