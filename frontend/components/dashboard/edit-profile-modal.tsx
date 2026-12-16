'use client'

import { useEffect, useState, type FormEvent } from 'react'
import {
  ArrowRight,
  ChevronDown,
  CircleDollarSign,
  Info,
  User,
} from 'lucide-react'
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
  country_code: string
  phone: string
  bio: string
}

interface EditProfileFormProps {
  initialValues: EditProfileFormValues
  apiBaseUrl?: string
  onClose: () => void
  onSaved: (updated: CurrentUser) => void
}

const COUNTRY_CODES = ['+49', '+98', '+1', '+44', '+971']
const AUTH_STORAGE_EVENT = 'rota-auth-storage'

function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null
  return (
    localStorage.getItem('access_token') ||
    localStorage.getItem('access') ||
    localStorage.getItem('token')
  )
}

function syncJwtTokensIfPresent(raw: unknown) {
  if (typeof window === 'undefined' || !raw || typeof raw !== 'object') return
  const obj = raw as Record<string, unknown>
  const container =
    obj.data && typeof obj.data === 'object'
      ? (obj.data as Record<string, unknown>)
      : obj

  const access =
    typeof container.access === 'string'
      ? container.access
      : typeof container.access_token === 'string'
        ? container.access_token
        : null
  const refresh =
    typeof container.refresh === 'string'
      ? container.refresh
      : typeof container.refresh_token === 'string'
        ? container.refresh_token
        : null

  let updated = false
  if (access) {
    localStorage.setItem('access_token', access)
    localStorage.setItem('access', access)
    updated = true
  }
  if (refresh) {
    localStorage.setItem('refresh_token', refresh)
    localStorage.setItem('refresh', refresh)
    updated = true
  }
  if (updated) {
    window.dispatchEvent(new Event(AUTH_STORAGE_EVENT))
  }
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

      syncJwtTokensIfPresent(data)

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
      aria-label='Edit Profile'
      onClick={onClose}
      style={{ fontFamily: "var(--font-lato), 'Lato', sans-serif" }}
      className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 dark:bg-black/75 backdrop-blur-[2px] p-4 overflow-y-auto font-[family-name:var(--font-lato)]'
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className='w-full max-w-[540px] rounded-[30px] bg-white dark:bg-[#0A0A0A] text-[#1e1e1e] dark:text-[#E0E0E0] border border-[#EFEFEF] dark:border-white/[0.06] shadow-2xl overflow-hidden my-auto'
      >
        {/* Header */}
        <div className='px-6 sm:px-8 pt-6 pb-5 border-b border-[#F2F2F2] dark:border-white/[0.06]'>
          <h2 className='text-2xl sm:text-[26px] font-normal tracking-[-0.02em] text-[#1e1e1e] dark:text-[#E0E0E0]'>
            Edit Profile
          </h2>
        </div>

        {/* Form Body */}
        <form
          onSubmit={handleSubmit}
          className='px-6 sm:px-8 py-6 flex flex-col gap-5'
        >
          {/* Row 1: First Name + Last name */}
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
            <div className='flex flex-col gap-2'>
              <label
                htmlFor='edit-profile-first-name'
                className='text-[13px] font-normal text-[#1e1e1e] dark:text-[#E0E0E0]'
              >
                First Name
              </label>
              <div className='h-[52px] rounded-[16px] bg-white dark:bg-[#0E0E0E] border border-[#ECECEC] dark:border-white/[0.08] px-4 flex items-center gap-3 focus-within:border-[#B8C4A8] dark:focus-within:border-white/[0.2] transition'>
                <User className='size-4 stroke-[1.6] text-[#1e1e1e] dark:text-[#E0E0E0] shrink-0' />
                <span
                  aria-hidden='true'
                  className='h-5 w-px bg-[#E5E5E5] dark:bg-white/[0.08] shrink-0'
                />
                <input
                  id='edit-profile-first-name'
                  type='text'
                  value={form.first_name}
                  placeholder='Empty Text'
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, first_name: e.target.value }))
                  }
                  className='w-full bg-transparent text-sm text-[#1e1e1e] dark:text-[#E0E0E0] placeholder:text-[#B5B5B5] dark:placeholder:text-[#8E8E93] focus:outline-none'
                />
              </div>
            </div>

            <div className='flex flex-col gap-2'>
              <label
                htmlFor='edit-profile-last-name'
                className='text-[13px] font-normal text-[#1e1e1e] dark:text-[#E0E0E0]'
              >
                Last name
              </label>
              <div className='h-[52px] rounded-[16px] bg-white dark:bg-[#0E0E0E] border border-[#ECECEC] dark:border-white/[0.08] px-4 flex items-center gap-3 focus-within:border-[#B8C4A8] dark:focus-within:border-white/[0.2] transition'>
                <User className='size-4 stroke-[1.6] text-[#1e1e1e] dark:text-[#E0E0E0] shrink-0' />
                <span
                  aria-hidden='true'
                  className='h-5 w-px bg-[#E5E5E5] dark:bg-white/[0.08] shrink-0'
                />
                <input
                  id='edit-profile-last-name'
                  type='text'
                  value={form.last_name}
                  placeholder='Empty Text'
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, last_name: e.target.value }))
                  }
                  className='w-full bg-transparent text-sm text-[#1e1e1e] dark:text-[#E0E0E0] placeholder:text-[#B5B5B5] dark:placeholder:text-[#8E8E93] focus:outline-none'
                />
              </div>
            </div>
          </div>

          {/* Email Address */}
          <div className='flex flex-col gap-2'>
            <div className='flex items-center justify-between gap-2'>
              <label
                htmlFor='edit-profile-email'
                className='text-[13px] font-normal text-[#1e1e1e] dark:text-[#E0E0E0]'
              >
                Email Address
              </label>
              <span className='text-xs font-light text-[#A3A3A3] dark:text-[#7A7A80]'>
                simple Text
              </span>
            </div>

            <div className='relative h-[52px] rounded-[16px] bg-white dark:bg-[#0E0E0E] border border-[#ECECEC] dark:border-white/[0.08] px-4 flex items-center gap-3 focus-within:border-[#B8C4A8] dark:focus-within:border-white/[0.2] transition'>
              <CircleDollarSign className='size-4 stroke-[1.6] text-[#1e1e1e] dark:text-[#E0E0E0] shrink-0' />
              <span
                aria-hidden='true'
                className='h-5 w-px bg-[#E5E5E5] dark:bg-white/[0.08] shrink-0'
              />
              <input
                id='edit-profile-email'
                type='email'
                value={form.email}
                placeholder='Empty Text'
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, email: e.target.value }))
                }
                className='w-full bg-transparent pr-6 text-sm text-[#1e1e1e] dark:text-[#E0E0E0] placeholder:text-[#B5B5B5] dark:placeholder:text-[#8E8E93] focus:outline-none'
              />
              <ChevronDown className='size-4 stroke-[1.6] text-[#1e1e1e] dark:text-[#E0E0E0] pointer-events-none shrink-0' />
            </div>
          </div>

          {/* Phone number + privacy note (kept in UI) */}
          <div className='flex flex-col gap-2'>
            <label
              htmlFor='edit-profile-phone'
              className='text-[13px] font-normal text-[#1e1e1e] dark:text-[#E0E0E0]'
            >
              Phone number
            </label>

            <div className='h-[52px] rounded-[16px] bg-white dark:bg-[#0E0E0E] border border-[#ECECEC] dark:border-white/[0.08] px-4 flex items-center gap-3 focus-within:border-[#B8C4A8] dark:focus-within:border-white/[0.2] transition'>
              <div className='relative flex items-center gap-1.5 shrink-0'>
                <select
                  aria-label='Country code'
                  value={form.country_code}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      country_code: e.target.value,
                    }))
                  }
                  style={{
                    fontFamily:
                      "var(--font-neue-machina), var(--font-lato), sans-serif",
                  }}
                  className='font-[family-name:var(--font-neue-machina)] appearance-none bg-transparent pr-5 text-sm font-normal text-[#1e1e1e] dark:text-[#E0E0E0] tabular-nums focus:outline-none cursor-pointer'
                >
                  {COUNTRY_CODES.map((code) => (
                    <option
                      key={code}
                      value={code}
                      className='bg-white dark:bg-[#0E0E0E] text-[#1e1e1e] dark:text-[#E0E0E0]'
                    >
                      {code}
                    </option>
                  ))}
                </select>
                <ChevronDown className='size-3.5 stroke-[1.7] text-[#1e1e1e] dark:text-[#E0E0E0] pointer-events-none' />
              </div>

              <span
                aria-hidden='true'
                className='h-5 w-px bg-[#E5E5E5] dark:bg-white/[0.08] shrink-0'
              />

              <input
                id='edit-profile-phone'
                type='tel'
                value={form.phone}
                placeholder='Empty Text'
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, phone: e.target.value }))
                }
                style={{
                  fontFamily:
                    "var(--font-neue-machina), var(--font-lato), sans-serif",
                }}
                className='font-[family-name:var(--font-neue-machina)] w-full bg-transparent text-sm text-[#1e1e1e] dark:text-[#E0E0E0] placeholder:font-[family-name:var(--font-lato)] placeholder:text-[#B5B5B5] dark:placeholder:text-[#8E8E93] tabular-nums focus:outline-none'
              />
            </div>

            <div className='flex items-center justify-between gap-2 pt-0.5'>
              <p className='text-xs font-normal text-[#525252] dark:text-[#5A5A5E]'>
                This section will not be displayed publicly on the profile.
              </p>
              <Info className='size-4 stroke-[1.5] text-[#525252] dark:text-[#5A5A5E] shrink-0' />
            </div>
          </div>

          {/* Bio */}
          <div className='flex flex-col gap-2'>
            <label
              htmlFor='edit-profile-bio'
              className='text-[13px] font-normal text-[#1e1e1e] dark:text-[#E0E0E0]'
            >
              Bio
            </label>

            <div className='min-h-[146px] rounded-[20px] bg-white dark:bg-[#0E0E0E] border border-[#ECECEC] dark:border-white/[0.08] p-4 flex items-start gap-3 focus-within:border-[#B8C4A8] dark:focus-within:border-white/[0.2] transition'>
              <Info className='size-4 stroke-[1.6] text-[#1e1e1e] dark:text-[#E0E0E0] mt-0.5 shrink-0' />
              <span
                aria-hidden='true'
                className='h-5 w-px bg-[#E5E5E5] dark:bg-white/[0.08] mt-0.5 shrink-0'
              />
              <textarea
                id='edit-profile-bio'
                rows={4}
                value={form.bio}
                placeholder='Write a bio about yourself'
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, bio: e.target.value }))
                }
                className='w-full h-full min-h-[112px] bg-transparent text-sm text-[#1e1e1e] dark:text-[#E0E0E0] placeholder:text-[#B5B5B5] dark:placeholder:text-[#8E8E93] resize-none focus:outline-none'
              />
            </div>
          </div>

          {error ? <p className='text-xs text-[#FF453A]'>{error}</p> : null}

          {/* Primary Lime Pill CTA */}
          <div className='pt-1'>
            <button
              type='submit'
              disabled={isSaving}
              className='w-full h-[52px] rounded-full bg-[#8CF000] hover:bg-[#82E000] active:scale-[0.995] disabled:opacity-60 text-[#1e1e1e] text-sm sm:text-[15px] font-normal flex items-center justify-center gap-2 transition cursor-pointer'
            >
              <span>{isSaving ? 'Saving changes...' : 'Save changes'}</span>
              <ArrowRight className='size-4 stroke-[1.8]' />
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
    country_code: '+49',
    phone: '',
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