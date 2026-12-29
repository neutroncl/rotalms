import { NextResponse, type NextRequest } from 'next/server'
import {
  SESSION_COOKIES,
  backendUrl,
  extractTokens,
  sanitizeResponsePayload,
  type BackendTokens,
} from './backend'
import { applySessionCookies, clearSessionCookies } from './session'

const PROXY_PREFIX = '/api/backend'

async function requestNewSession(
  refreshToken: string
): Promise<BackendTokens | null> {
  try {
    const res = await fetch(backendUrl('/v1/auth/token/refresh/'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh: refreshToken }),
      cache: 'no-store',
    })
    if (!res.ok) return null
    const payload: unknown = await res.json().catch(() => null)
    const tokens = extractTokens(payload)
    return tokens.access ? tokens : null
  } catch {
    return null
  }
}

async function callBackend(
  request: NextRequest,
  pathWithQuery: string,
  body: ArrayBuffer | undefined,
  accessToken?: string
): Promise<Response> {
  const headers = new Headers()
  const contentType = request.headers.get('content-type')
  if (contentType) headers.set('content-type', contentType)
  const accept = request.headers.get('accept')
  if (accept) headers.set('accept', accept)
  if (accessToken) headers.set('authorization', `Bearer ${accessToken}`)

  return fetch(backendUrl(pathWithQuery), {
    method: request.method,
    headers,
    body: body && body.byteLength > 0 ? body : undefined,
    cache: 'no-store',
  })
}

/**
 * Same-origin proxy between the browser and the Django API.
 *
 * - Injects the access token from an httpOnly cookie.
 * - Transparently refreshes expired access tokens (and rotates refresh cookies).
 * - Captures any tokens returned by login/refresh/profile updates into httpOnly
 *   cookies so they never reach client-side JS.
 */
export async function proxyBackendRequest(
  request: NextRequest
): Promise<NextResponse> {
  const pathOnly = request.nextUrl.pathname.slice(PROXY_PREFIX.length)
  if (
    !pathOnly.startsWith('/v1/') ||
    pathOnly.includes('..') ||
    pathOnly.includes('//')
  ) {
    return NextResponse.json({ detail: 'Not found.' }, { status: 404 })
  }
  // Next strips the trailing slash from route params, but Django requires it
  // (APPEND_SLASH raises on POST/PUT/PATCH bodies without the slash).
  const normalizedPath = pathOnly.endsWith('/') ? pathOnly : `${pathOnly}/`
  const pathWithQuery = `${normalizedPath}${request.nextUrl.search}`

  const hasBody = !['GET', 'HEAD'].includes(request.method)
  const body = hasBody ? await request.arrayBuffer() : undefined

  let accessToken = request.cookies.get(SESSION_COOKIES.access)?.value
  const refreshToken = request.cookies.get(SESSION_COOKIES.refresh)?.value
  const session: BackendTokens = {}
  let refreshed = false

  if (!accessToken && refreshToken) {
    const renewed = await requestNewSession(refreshToken)
    refreshed = true
    if (renewed?.access) {
      accessToken = renewed.access
      Object.assign(session, renewed)
    }
  }

  let upstream = await callBackend(request, pathWithQuery, body, accessToken)

  if (upstream.status === 401 && !refreshed && refreshToken) {
    const renewed = await requestNewSession(refreshToken)
    refreshed = true
    if (renewed?.access) {
      accessToken = renewed.access
      Object.assign(session, renewed)
      upstream = await callBackend(request, pathWithQuery, body, accessToken)
    }
  }

  const contentType = upstream.headers.get('content-type') ?? ''
  const responseTokens: BackendTokens = {}
  let response: NextResponse

  if (contentType.includes('application/json')) {
    const rawText = await upstream.text()
    let payload: unknown = null
    try {
      payload = rawText ? JSON.parse(rawText) : null
    } catch {
      payload = null
    }

    if (payload !== null) {
      const tokens = extractTokens(payload)
      if (tokens.access) Object.assign(responseTokens, tokens)
      response = NextResponse.json(sanitizeResponsePayload(payload), {
        status: upstream.status,
      })
    } else {
      response = new NextResponse(rawText, {
        status: upstream.status,
        headers: { 'content-type': contentType || 'application/json' },
      })
    }
  } else {
    const buffer = await upstream.arrayBuffer()
    response = new NextResponse(buffer, {
      status: upstream.status,
      headers: { 'content-type': contentType },
    })
  }

  response.headers.set('cache-control', 'no-store')

  const merged: BackendTokens = { ...session, ...responseTokens }
  if (merged.access || merged.refresh) {
    applySessionCookies(response, merged)
  }

  // Auth is definitively gone: clear cookies so the app drops back to /login.
  const hasSessionCookies =
    request.cookies.has(SESSION_COOKIES.access) ||
    request.cookies.has(SESSION_COOKIES.refresh)
  if (upstream.status === 401 && !responseTokens.access && hasSessionCookies) {
    clearSessionCookies(response)
  }

  return response
}
