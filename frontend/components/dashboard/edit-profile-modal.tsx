'use client'

import { useEffect, useState, type FormEvent } from 'react'
import {
  User,
  AtSign,
  ChevronDown,
  Info,
  ArrowRight,
  X,
} from 'lucide-react'

export interface EditProfileValues {
  firstName: string
  lastName: string
  email: string
  countryCode: string
  phone: string
  bio: string
}

export interface EditProfileModalProps {
  open: boolean
  initialValues?: Partial<EditProfileValues>
  onClose: () => void
  onSave?: (values: EditProfileValues) => Promise<void> | void
}

const DEFAULT_VALUES: EditProfileValues = {
  firstName: '',
  lastName: '',
  email: '',
  countryCode: '+49',
  phone: '',
  bio: '',
}

const COUNTRY_CODES = ['+49', '+98', '+1', '+44', '+94', '+33']

export default function EditProfileModal({
  open,
  initialValues,
  onClose,
  onSave,
}: EditProfileModalProps) {
  const [form, setForm] = useState<EditProfileValues>({
    ...DEFAULT_VALUES,
    ...initialValues,
  })
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  useEffect(() => {
    if (open) {
      setForm({
        ...DEFAULT_VALUES,
        ...initialValues,
      })
      setErrorMsg(null)
    }
  }, [open, initialValues])

  useEffect(() => {
    if (!open) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setErrorMsg(null)
    setSubmitting(true)
    try {
      await onSave?.(form)
      onClose()
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Failed to save profile changes.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-labelledby='edit-profile-modal-title'
      onClick={onClose}
      className='fixed inset-0 z-50 flex items-center justify-center bg-black/55 dark:bg-black/75 backdrop-blur-[2px] p-4 overflow-y-auto'
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className='w-full max-w-[540px] rounded-[32px] bg-white dark:bg-[#0A0A0A] border border-[#EFEFEF] dark:border-white/[0.05] overflow-hidden shadow-2xl my-auto'
      >
        {/* Top Modal Header */}
        <div className='flex items-center justify-between gap-4 px-6 sm:px-8 pt-6 pb-5 border-b border-[#F2F2F2] dark:border-white/[0.05]'>
          <h2
            id='edit-profile-modal-title'
            className='text-xl sm:text-[22px] font-normal text-[#111111] dark:text-white tracking-[-0.01em]'
          >
            Edit Profile
          </h2>

          <button
            type='button'
            onClick={onClose}
            aria-label='Close edit profile modal'
            className='size-9 rounded-full flex items-center justify-center text-[#7A7A7E] dark:text-[#8E8E93] hover:bg-[#F5F5F5] dark:hover:bg-white/[0.05] hover:text-[#111111] dark:hover:text-white transition cursor-pointer'
          >
            <X className='size-4 stroke-[1.75]' />
          </button>
        </div>

        {/* Form Body */}
        <form
          onSubmit={handleSubmit}
          className='px-6 sm:px-8 py-6 flex flex-col gap-5'
        >
          {/* First Name & Last Name */}
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
            <div className='flex flex-col gap-2'>
              <label
                htmlFor='edit-first-name'
                className='text-xs sm:text-[13px] font-normal text-[#1F3A52] dark:text-[#E4E4E7]'
              >
                First Name
              </label>

              <div className='h-12 px-4 rounded-2xl bg-white dark:bg-[#0E0E0E] border border-[#EAEAEA] dark:border-white/[0.06] focus-within:border-[#B8B8C2] dark:focus-within:border-white/20 flex items-center gap-3 transition'>
                <User className='size-4 stroke-[1.5] text-[#2B3A4A] dark:text-[#9CA3AF] shrink-0' />
                <span className='h-5 w-px bg-[#EAEAEA] dark:bg-white/[0.08] shrink-0' />
                <input
                  id='edit-first-name'
                  type='text'
                  value={form.firstName}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, firstName: e.target.value }))
                  }
                  placeholder='Empty Text'
                  className='w-full bg-transparent text-xs sm:text-sm font-light text-[#111111] dark:text-white placeholder:text-[#B8B8BE] dark:placeholder:text-[#52525B] focus:outline-none'
                />
              </div>
            </div>

            <div className='flex flex-col gap-2'>
              <label
                htmlFor='edit-last-name'
                className='text-xs sm:text-[13px] font-normal text-[#1F3A52] dark:text-[#E4E4E7]'
              >
                Last name
              </label>

              <div className='h-12 px-4 rounded-2xl bg-white dark:bg-[#0E0E0E] border border-[#EAEAEA] dark:border-white/[0.06] focus-within:border-[#B8B8C2] dark:focus-within:border-white/20 flex items-center gap-3 transition'>
                <User className='size-4 stroke-[1.5] text-[#2B3A4A] dark:text-[#9CA3AF] shrink-0' />
                <span className='h-5 w-px bg-[#EAEAEA] dark:bg-white/[0.08] shrink-0' />
                <input
                  id='edit-last-name'
                  type='text'
                  value={form.lastName}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, lastName: e.target.value }))
                  }
                  placeholder='Empty Text'
                  className='w-full bg-transparent text-xs sm:text-sm font-light text-[#111111] dark:text-white placeholder:text-[#B8B8BE] dark:placeholder:text-[#52525B] focus:outline-none'
                />
              </div>
            </div>
          </div>

          {/* Email Address */}
          <div className='flex flex-col gap-2'>
            <div className='flex items-center justify-between gap-2'>
              <label
                htmlFor='edit-email'
                className='text-xs sm:text-[13px] font-normal text-[#1F3A52] dark:text-[#E4E4E7]'
              >
                Email Address
              </label>
              <span className='text-[11px] font-light text-[#A1A1AA] dark:text-[#6B7280]'>
                simple Text
              </span>
            </div>

            <div className='h-12 px-4 rounded-2xl bg-white dark:bg-[#0E0E0E] border border-[#EAEAEA] dark:border-white/[0.06] focus-within:border-[#B8B8C2] dark:focus-within:border-white/20 flex items-center gap-3 transition'>
              <AtSign className='size-4 stroke-[1.5] text-[#2B3A4A] dark:text-[#9CA3AF] shrink-0' />
              <span className='h-5 w-px bg-[#EAEAEA] dark:bg-white/[0.08] shrink-0' />
              <input
                id='edit-email'
                type='email'
                value={form.email}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, email: e.target.value }))
                }
                placeholder='Empty Text'
                className='w-full bg-transparent text-xs sm:text-sm font-light text-[#111111] dark:text-white placeholder:text-[#B8B8BE] dark:placeholder:text-[#52525B] focus:outline-none'
              />
              <ChevronDown className='size-4 stroke-[1.5] text-[#7A7A7E] dark:text-[#71717A] shrink-0 pointer-events-none' />
            </div>
          </div>

          {/* Phone Number */}
          <div className='flex flex-col gap-2'>
            <label
              htmlFor='edit-phone'
              className='text-xs sm:text-[13px] font-normal text-[#1F3A52] dark:text-[#E4E4E7]'
            >
              Phone number
            </label>

            <div className='h-12 px-4 rounded-2xl bg-white dark:bg-[#0E0E0E] border border-[#EAEAEA] dark:border-white/[0.06] focus-within:border-[#B8B8C2] dark:focus-within:border-white/20 flex items-center gap-3 transition'>
              <div className='relative flex items-center shrink-0'>
                <select
                  aria-label='Country calling code'
                  value={form.countryCode}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      countryCode: e.target.value,
                    }))
                  }
                  className='font-numeric appearance-none bg-transparent pr-5 text-xs sm:text-sm font-normal text-[#111111] dark:text-white focus:outline-none cursor-pointer'
                >
                  {COUNTRY_CODES.map((code) => (
                    <option
                      key={code}
                      value={code}
                      className='bg-white dark:bg-[#141414] text-[#111111] dark:text-white'
                    >
                      {code}
                    </option>
                  ))}
                </select>
                <ChevronDown className='size-3.5 stroke-[1.6] text-[#2B3A4A] dark:text-[#9CA3AF] pointer-events-none absolute right-0 top-1/2 -translate-y-1/2' />
              </div>

              <span className='h-5 w-px bg-[#EAEAEA] dark:bg-white/[0.08] shrink-0' />

              <input
                id='edit-phone'
                type='tel'
                value={form.phone}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, phone: e.target.value }))
                }
                placeholder='Empty Text'
                className='font-numeric w-full bg-transparent text-xs sm:text-sm font-light text-[#111111] dark:text-white placeholder:text-[#B8B8BE] dark:placeholder:text-[#52525B] focus:outline-none'
              />
            </div>

            <div className='flex items-center justify-between gap-2 pt-0.5'>
              <span className='text-[11px] sm:text-xs font-light text-[#52525B] dark:text-[#6B7280]'>
                This section will not be displayed publicly on the profile.
              </span>
              <Info className='size-3.5 stroke-[1.5] text-[#52525B] dark:text-[#6B7280] shrink-0' />
            </div>
          </div>

          {/* Bio */}
          <div className='flex flex-col gap-2'>
            <label
              htmlFor='edit-bio'
              className='text-xs sm:text-[13px] font-normal text-[#1F3A52] dark:text-[#E4E4E7]'
            >
              Bio
            </label>

            <div className='min-h-[132px] p-4 rounded-2xl bg-white dark:bg-[#0E0E0E] border border-[#EAEAEA] dark:border-white/[0.06] focus-within:border-[#B8B8C2] dark:focus-within:border-white/20 flex items-start gap-3 transition'>
              <Info className='size-4 stroke-[1.5] text-[#2B3A4A] dark:text-[#9CA3AF] shrink-0 mt-0.5' />
              <span className='h-5 w-px bg-[#EAEAEA] dark:bg-white/[0.08] shrink-0 mt-0.5' />
              <textarea
                id='edit-bio'
                rows={4}
                value={form.bio}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, bio: e.target.value }))
                }
                placeholder='Write a bio about yourself'
                className='w-full bg-transparent text-xs sm:text-sm font-light text-[#111111] dark:text-white placeholder:text-[#B8B8BE] dark:placeholder:text-[#52525B] resize-none focus:outline-none'
              />
            </div>
          </div>

          {errorMsg ? (
            <p className='text-xs text-[#FF453A] font-normal'>{errorMsg}</p>
          ) : null}

          {/* Save Changes Pill CTA */}
          <button
            type='submit'
            disabled={submitting}
            className='mt-1 w-full h-12 rounded-full bg-[#95FF00] hover:bg-[#88EB00] disabled:opacity-60 active:scale-[0.995] text-[#0F1A00] text-sm sm:text-[15px] font-normal inline-flex items-center justify-center gap-2 transition cursor-pointer'
          >
            <span>{submitting ? 'Saving...' : 'Save changes'}</span>
            <ArrowRight className='size-4 stroke-[2]' />
          </button>
        </form>
      </div>
    </div>
  )
}