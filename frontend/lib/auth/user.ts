/**
 * Shared current-user helpers. Used by both client components (via the
 * `/api/backend` proxy) and server code, so nothing here depends on browser
 * or Node APIs.
 *
 * The backend `GET /v1/auth/me/` response (and the OTP verify / profile update
 * responses) expose a single `is_admin` role flag. Responses may be enveloped
 * (`{ success, data: { ...user } }`) or plain, so extraction accepts both.
 */

export interface SessionUser {
  id?: string
  email?: string
  first_name?: string
  last_name?: string
  bio?: string
  avatar?: string
  is_admin?: boolean
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null
}

function asString(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim().length > 0
    ? value.trim()
    : undefined
}

function asBoolean(value: unknown): boolean | undefined {
  if (typeof value === 'boolean') return value
  if (value === 1 || value === '1' || value === 'true') return true
  if (value === 0 || value === '0' || value === 'false') return false
  return undefined
}

export function extractSessionUser(raw: unknown): SessionUser | null {
  const root = asRecord(raw)
  if (!root) return null

  const nestedUser = asRecord(root.user)
  const nestedData = asRecord(root.data)
  const nestedDataUser = asRecord(nestedData?.user)
  const candidate = nestedDataUser ?? nestedUser ?? nestedData ?? root

  const firstName =
    asString(candidate.first_name) ?? asString(candidate.firstName)
  const lastName = asString(candidate.last_name) ?? asString(candidate.lastName)
  const fullName =
    asString(candidate.full_name) ??
    asString(candidate.fullName) ??
    asString(candidate.name)

  let resolvedFirst = firstName
  let resolvedLast = lastName

  if (!resolvedFirst && fullName) {
    const parts = fullName.split(/\s+/).filter(Boolean)
    resolvedFirst = parts[0]
    if (!resolvedLast && parts.length > 1) {
      resolvedLast = parts.slice(1).join(' ')
    }
  }

  return {
    id: asString(candidate.id),
    first_name: resolvedFirst,
    last_name: resolvedLast,
    email: asString(candidate.email),
    bio: asString(candidate.bio),
    avatar:
      asString(candidate.avatar) ??
      asString(candidate.avatar_url) ??
      asString(candidate.profile_image),
    is_admin: asBoolean(candidate.is_admin ?? candidate.isAdmin),
  }
}

/** Only accounts flagged `is_admin` by the backend get the admin design. */
export function isAdminUser(user: SessionUser | null | undefined): boolean {
  return user?.is_admin === true
}

/**
 * Reads the `is_admin` claim from a JWT access token without verifying the
 * signature. Only used for routing (picking the admin vs student design);
 * the API proxy and backend remain the source of truth for authorization.
 */
export function readIsAdminFromToken(token: string | undefined): boolean {
  if (!token) return false
  const payloadSegment = token.split('.')[1]
  if (!payloadSegment) return false
  try {
    const base64 = payloadSegment.replace(/-/g, '+').replace(/_/g, '/')
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=')
    const payload: unknown = JSON.parse(atob(padded))
    const record = asRecord(payload)
    return asBoolean(record?.is_admin) === true
  } catch {
    return false
  }
}
