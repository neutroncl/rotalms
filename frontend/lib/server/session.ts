import type { NextResponse } from 'next/server'
import { SESSION_COOKIES, type BackendTokens } from './backend'

const ACCESS_MAX_AGE = 60 * 60 * 24
const REFRESH_MAX_AGE = 60 * 60 * 24 * 365

function cookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge,
  }
}

export function applySessionCookies(
  response: NextResponse,
  tokens: BackendTokens
): NextResponse {
  if (tokens.access) {
    response.cookies.set(
      SESSION_COOKIES.access,
      tokens.access,
      cookieOptions(ACCESS_MAX_AGE)
    )
  }
  if (tokens.refresh) {
    response.cookies.set(
      SESSION_COOKIES.refresh,
      tokens.refresh,
      cookieOptions(REFRESH_MAX_AGE)
    )
  }
  return response
}

export function clearSessionCookies(response: NextResponse): NextResponse {
  for (const name of Object.values(SESSION_COOKIES)) {
    response.cookies.set(name, '', cookieOptions(0))
  }
  return response
}
