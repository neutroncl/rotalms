import { NextResponse, type NextRequest } from 'next/server'
import { SESSION_COOKIES, backendUrl } from '@/lib/server/backend'
import { clearSessionCookies } from '@/lib/server/session'

export async function POST(request: NextRequest) {
  const refreshToken = request.cookies.get(SESSION_COOKIES.refresh)?.value

  // Best effort: revoke the refresh token server-side so a leaked copy is
  // useless after logout. Even if this fails, always clear the cookies.
  if (refreshToken) {
    try {
      await fetch(backendUrl('/v1/auth/logout/'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh: refreshToken }),
        cache: 'no-store',
      })
    } catch {
      // Ignore network errors during logout
    }
  }

  const response = new NextResponse(null, { status: 204 })
  return clearSessionCookies(response)
}
