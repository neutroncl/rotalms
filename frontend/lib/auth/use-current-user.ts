'use client'

import { useSyncExternalStore } from 'react'

import { extractSessionUser, isAdminUser, type SessionUser } from './user'

/**
 * Shared client-side `/v1/auth/me/` store. Every component that needs the
 * current user's role reads from the same request instead of refetching per
 * sidebar. `undefined` means the request is still in flight; `null` means it
 * failed or the session is not authenticated.
 */
type UserSnapshot = SessionUser | null | undefined

const ME_ENDPOINT = '/api/backend/v1/auth/me/'

let snapshot: UserSnapshot = undefined
let inflight: Promise<void> | null = null
const listeners = new Set<() => void>()

function emit() {
  for (const listener of listeners) listener()
}

function loadCurrentUser() {
  if (snapshot !== undefined || inflight || typeof window === 'undefined') {
    return
  }

  inflight = fetch(ME_ENDPOINT, {
    method: 'GET',
    credentials: 'same-origin',
    cache: 'no-store',
  })
    .then(async (res) => {
      if (!res.ok) return null
      const payload: unknown = await res.json().catch(() => null)
      return extractSessionUser(payload)
    })
    .catch(() => null)
    .then((user) => {
      snapshot = user
      inflight = null
      emit()
    })
}

function subscribe(callback: () => void) {
  listeners.add(callback)
  loadCurrentUser()
  return () => {
    listeners.delete(callback)
  }
}

function getSnapshot(): UserSnapshot {
  return snapshot
}

function getServerSnapshot(): UserSnapshot {
  return undefined
}

export function useCurrentUser() {
  const user = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const resolved = user ?? null

  return {
    user: resolved,
    loading: user === undefined,
    isAdmin: isAdminUser(resolved),
  }
}

/** Clears the cached profile (e.g. after logout or a profile update). */
export function resetCurrentUserCache() {
  snapshot = undefined
  inflight = null
  emit()
}
