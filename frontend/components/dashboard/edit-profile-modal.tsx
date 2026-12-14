'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { X } from 'lucide-react'
import type { CurrentUser } from './dashboard-shell'

export interface EditProfileModalProps {
  open: boolean
  profile: CurrentUser | null
  apiBaseUrl?: string
  onClose: () => void
  onSaved: (updated: CurrentUser) => void
}

interface EditProfileFormValues {
  first_name: string
  last_name: string
  email: string
  bio: string
}

interface EditProfileFormProps {
  initialValues: EditProfileFormValues
  apiBaseUrl?: string
  onClose: () => void
  onSaved: (updated: CurrentUser) => void
}

function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null
  return (
    localStorage.getItem('access_token') ||
    localStorage.getItem('access') ||
    localStorage.getItem('token')
  )
}

function EditProfileForm({
  initialValues,
  apiBaseUrl = '',
  onClose,
  onSaved,
}: EditProfileFormProps) {
  const [form, setForm] = useState<EditProfileFormValues>(initialValues)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsSaving(true)

    try {
      const token = getAuthToken()
      const endpoint = `${apiBaseUrl}/api/v1/auth/me/`

      const res = await fetch(endpoint, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          first_name: form.first_name.trim(),
          last_name: form.last_name.trim(),
          email: form.email.trim(),
          bio: form.bio.trim(),
        }),
      })

      if (!res.ok) {
        throw new Error('Failed to save profile changes.')
      }

      let data: unknown = null
      try {
        data = await res.json()
      } catch {
        data = null
      }

      const payload =
        data && typeof data === 'object'
          ? ((data as { user?: CurrentUser; data?: CurrentUser }).user ??
            (data as { data?: CurrentUser }).data ??
            (data as CurrentUser))
          : null

      onSaved({
        first_name: payload?.first_name ?? form.first_name.trim(),
        last_name: payload?.last_name ?? form.last_name.trim(),
        email: payload?.email ?? form.email.trim(),
        bio: payload?.bio ?? form.bio.trim(),
        avatar: payload?.avatar,
      })
      onClose()
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to update profile right now.'
      )
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-label='Edit profile'
      onClick={onClose}
      className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 dark:bg-black/75 backdrop-blur-[2px] p-4 font-[family-name:var(--font-neue-machina)]'
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className='w-full max-w-lg rounded-[28px] bg-white dark:bg-[#0A0A0A] text-[#1e1e1e] dark:text-[#E0E0E0] border border-[#EFEFEF] dark:border-white/[0.06] p-6 shadow-2xl'
      >
        <div className='flex items-center justify-between gap-3 mb-5'>
          <h2 className='text-lg sm:text-xl font-normal'>Edit Profile</h2>
          <button
            type='button'
            onClick={onClose}
            aria-label='Close edit profile modal'
            className='size-8 rounded-full flex items-center justify-center hover:bg-[#F3F3F5] dark:hover:bg-white/[0.06] transition cursor-pointer'
          >
            <X className='size-4 stroke-[1.75]' />
          </button>
        </div>

        <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
            <label className='flex flex-col gap-1.5 text-xs'>
              <span>First Name</span>
              <input
                type='text'
                value={form.first_name}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, first_name: e.target.value }))
                }
                className='h-11 px-3.5 rounded-2xl bg-[#FAFAFA] dark:bg-[#111111] border border-[#EAEAEA] dark:border-white/[0.08] text-sm focus:outline-none focus:ring-2 focus:ring-[#95FF00]/40'
              />
            </label>

            <label className='flex flex-col gap-1.5 text-xs'>
              <span>Last Name</span>
              <input
                type='text'
                value={form.last_name}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, last_name: e.target.value }))
                }
                className='h-11 px-3.5 rounded-2xl bg-[#FAFAFA] dark:bg-[#111111] border border-[#EAEAEA] dark:border-white/[0.08] text-sm focus:outline-none focus:ring-2 focus:ring-[#95FF00]/40'
              />
            </label>
          </div>

          <label className='flex flex-col gap-1.5 text-xs'>
            <span>Email</span>
            <input
              type='email'
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, email: e.target.value }))
              }
              className='h-11 px-3.5 rounded-2xl bg-[#FAFAFA] dark:bg-[#111111] border border-[#EAEAEA] dark:border-white/[0.08] text-sm focus:outline-none focus:ring-2 focus:ring-[#95FF00]/40'
            />
          </label>

          <label className='flex flex-col gap-1.5 text-xs'>
            <span>Bio</span>
            <textarea
              rows={4}
              value={form.bio}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, bio: e.target.value }))
              }
              className='p-3.5 rounded-2xl bg-[#FAFAFA] dark:bg-[#111111] border border-[#EAEAEA] dark:border-white/[0.08] text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#95FF00]/40'
            />
          </label>

          {error ? (
            <p className='text-xs text-[#FF453A]'>{error}</p>
          ) : null}

          <div className='flex items-center justify-end gap-2.5 pt-2'>
            <button
              type='button'
              onClick={onClose}
              className='h-10 px-4 rounded-full border border-[#EAEAEA] dark:border-white/[0.1] text-xs sm:text-sm hover:bg-[#F5F5F5] dark:hover:bg-white/[0.05] transition cursor-pointer'
            >
              Cancel
            </button>
            <button
              type='submit'
              disabled={isSaving}
              className='h-10 px-5 rounded-full bg-[#1e1e1e] dark:bg-[#E0E0E0] text-white dark:text-[#0A0A0A] text-xs sm:text-sm font-medium disabled:opacity-60 transition cursor-pointer'
            >
              {isSaving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function EditProfileModal({
  open,
  profile,
  apiBaseUrl,
  onClose,
  onSaved,
}: EditProfileModalProps) {
  if (!open) return null

  const initialValues: EditProfileFormValues = {
    first_name: profile?.first_name ?? '',
    last_name: profile?.last_name ?? '',
    email: profile?.email ?? '',
    bio: profile?.bio ?? '',
  }

  const formKey = `${initialValues.first_name}|${initialValues.last_name}|${initialValues.email}|${initialValues.bio}`

  return (
    <EditProfileForm
      key={formKey}
      initialValues={initialValues}
      apiBaseUrl={apiBaseUrl}
      onClose={onClose}
      onSaved={onSaved}
    />
  )
}