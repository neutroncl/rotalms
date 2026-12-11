'use client'

import React, { useSyncExternalStore } from 'react'
import Login from '@/app/login/page'

interface AuthGateProps {
  children: React.ReactNode
}

const AUTH_STORAGE_EVENT = 'rota-auth-storage'

function readAccessTokenSnapshot(): boolean {
  if (typeof window === 'undefined') return false
  return Boolean(
    localStorage.getItem('access_token') ||
      localStorage.getItem('access') ||
      localStorage.getItem('token')
  )
}

function getServerSnapshot(): boolean {
  return false
}

function subscribeToAuth(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {}

  const handleStorage = (event: StorageEvent) => {
    if (
      event.key === null ||
      event.key === 'access_token' ||
      event.key === 'access' ||
      event.key === 'token'
    ) {
      callback()
    }
  }

  const handleCustomAuthEvent = () => {
    callback()
  }

  window.addEventListener('storage', handleStorage)
  window.addEventListener(AUTH_STORAGE_EVENT, handleCustomAuthEvent)

  return () => {
    window.removeEventListener('storage', handleStorage)
    window.removeEventListener(AUTH_STORAGE_EVENT, handleCustomAuthEvent)
  }
}

export default function AuthGate({ children }: AuthGateProps): React.ReactNode {
  const authenticated = useSyncExternalStore(
    subscribeToAuth,
    readAccessTokenSnapshot,
    getServerSnapshot
  )

  if (!authenticated) {
    return <Login />
  }

  return <>{children}</>
}