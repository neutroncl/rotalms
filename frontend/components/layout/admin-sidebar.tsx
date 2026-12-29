'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useTheme } from 'next-themes'
import { ArrowRight, ChevronRight, LogIn, Moon, X } from 'lucide-react'

import { cn } from '@/lib/utils'

export interface AdminNavItem {
  id: string
  label: string
  href?: string
  onClick?: () => void
}

export const DEFAULT_ADMIN_NAV_ITEMS: AdminNavItem[] = [
  { id: 'dashboard', label: 'Dashboard', href: '/admin' },
  { id: 'user-management', label: 'User Management' },
  { id: 'activity-tracker', label: 'Activity Tracker' },
  { id: 'payments', label: 'Payments', href: '/admin/payments' },
  { id: 'support', label: 'Support', href: '/admin/support' },
  { id: 'transactions', label: 'Transactions', href: '/payments/history' },
  { id: 'asset-library', label: 'Asset Library' },
  { id: 'live-stream', label: 'Live stream' },
  { id: 'announcement', label: 'Announcement', href: '/admin/announcements' },
  { id: 'cart', label: 'Cart', href: '/cart' },
  {
    id: 'course',
    label: 'Course',
    href: '/courses/uiux-product-design',
  },
  { id: 'checkout', label: 'Checkout', href: '/checkout/verified' },
  { id: 'quiz', label: 'Quiz', href: '/quiz' },
  { id: 'quiz-review', label: 'Quiz Review', href: '/quiz/review' },
]

export interface AdminSidebarProps {
  open: boolean
  onClose: () => void
  brandName?: string
  logoUrl?: string
  subtitle?: string
  userName?: string
  userEmail?: string
  avatarUrl?: string
  navItems?: AdminNavItem[]
  darkMode?: boolean
  onToggleDarkMode?: (nextDark: boolean) => void
  onLogoutClick?: () => void
}

const DEFAULT_LOGO_SRC = '/icons/rota-logo.svg'
const FALLBACK_LOGO_SRC = '/images/logo.svg'
const DEFAULT_AVATAR_SRC = '/images/figma/user-avatar.jpg'

/**
 * Workspace drawer from Figma frame 65:21650 (549x1024, overlay #000/25).
 */
export default function AdminSidebar({
  open,
  onClose,
  brandName = 'ROTA',
  logoUrl = DEFAULT_LOGO_SRC,
  subtitle = 'Your Workspace',
  userName = 'Mohammad Hossein Valizadeh',
  userEmail = 'm.hoseyn.gm@gmail.com',
  avatarUrl = DEFAULT_AVATAR_SRC,
  navItems = DEFAULT_ADMIN_NAV_ITEMS,
  darkMode,
  onToggleDarkMode,
  onLogoutClick,
}: AdminSidebarProps) {
  const resolvedLogoBase = logoUrl || DEFAULT_LOGO_SRC
  const resolvedAvatarBase = avatarUrl || DEFAULT_AVATAR_SRC

  const [logoOverride, setLogoOverride] = useState<{
    base: string
    src: string
  } | null>(null)
  const [avatarOverride, setAvatarOverride] = useState<{
    base: string
    src: string
  } | null>(null)

  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  const logoSrc =
    logoOverride?.base === resolvedLogoBase ? logoOverride.src : resolvedLogoBase
  const imgSrc =
    avatarOverride?.base === resolvedAvatarBase
      ? avatarOverride.src
      : resolvedAvatarBase
  const isDark =
    typeof darkMode === 'boolean' ? darkMode : resolvedTheme === 'dark'

  const handleDarkToggle = () => {
    const next = !isDark
    setTheme(next ? 'dark' : 'light')
    onToggleDarkMode?.(next)
  }

  const handleLogout = async () => {
    if (onLogoutClick) {
      onLogoutClick()
      onClose()
      return
    }
    try {
      await fetch('/api/auth/logout/', {
        method: 'POST',
        credentials: 'same-origin',
      })
    } finally {
      window.location.replace('/login')
    }
  }

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-label={subtitle}
      onClick={onClose}
      className='fixed inset-0 z-50 flex justify-start bg-black/25 font-[family-name:var(--font-neue-machina)] dark:bg-black/60'
    >
      <aside
        onClick={(event) => event.stopPropagation()}
        className='relative flex h-full w-full max-w-[549px] flex-col gap-6 overflow-y-auto bg-white px-8 pt-16 pb-16 text-[#1e1e1e] shadow-2xl dark:bg-[#0A0A0A] dark:text-[#E0E0E0]'
      >
        {/* Top-left lime glow: 230px circle #95FF00 blurred */}
        <div
          aria-hidden='true'
          className='pointer-events-none absolute top-[-171px] left-[-130px] size-[230px] rounded-full bg-[#95FF00] blur-[150px] select-none'
        />

        {/* Brand Logo */}
        <div className='relative z-10 h-[49px] w-[125px] shrink-0'>
          <img
            src={logoSrc}
            alt={`${brandName} logo`}
            width={125}
            height={49}
            onError={() => {
              if (logoSrc !== FALLBACK_LOGO_SRC) {
                setLogoOverride({ base: resolvedLogoBase, src: FALLBACK_LOGO_SRC })
              }
            }}
            className='h-[49px] w-[125px] object-contain select-none dark:brightness-0 dark:invert'
          />
        </div>

        {/* Subheader + 2-column nav grid */}
        <div className='relative z-10 flex flex-col gap-2'>
          <div className='flex h-6 items-center justify-between gap-6'>
            <h2 className='text-base leading-[15.4px] font-normal'>
              {subtitle}
            </h2>

            <button
              type='button'
              onClick={onClose}
              aria-label='Close workspace sidebar'
              className='flex size-6 cursor-pointer items-center justify-center rounded-full transition hover:bg-[#F3F3F5] dark:hover:bg-white/[0.06]'
            >
              <X className='size-3.5 stroke-2' />
            </button>
          </div>

          <div className='grid grid-cols-2 gap-2'>
            {navItems.map((item) => {
              const itemClassName =
                'group flex h-[81px] cursor-pointer items-center rounded-[16px] bg-[#FAFAFA] px-6 py-8 text-left text-[#1e1e1e] transition hover:bg-[#F4F4F5] dark:bg-[#111111] dark:text-[#E0E0E0] dark:hover:bg-[#161616]'

              const content = (
                <span className='flex w-full items-center justify-between gap-1'>
                  <span className='min-w-0 truncate text-[18px] leading-[17.4px] font-normal'>
                    {item.label}
                  </span>
                  <ArrowRight className='size-3 shrink-0 stroke-2 transition-transform group-hover:translate-x-0.5' />
                </span>
              )

              const handleClick = () => {
                item.onClick?.()
                onClose()
              }

              return item.href ? (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={handleClick}
                  className={itemClassName}
                >
                  {content}
                </Link>
              ) : (
                <button
                  key={item.id}
                  type='button'
                  onClick={handleClick}
                  className={itemClassName}
                >
                  {content}
                </button>
              )
            })}
          </div>
        </div>

        {/* User card */}
        <div className='relative z-10 mt-auto flex flex-col gap-4 rounded-[24px] border border-[#EFEFEF] p-6 dark:border-white/[0.06]'>
          <div className='flex items-center gap-2'>
            <div className='size-12 shrink-0 overflow-hidden rounded-full bg-[#1A1A1A]'>
              <img
                src={imgSrc}
                alt={userName}
                onError={() =>
                  setAvatarOverride({
                    base: resolvedAvatarBase,
                    src: DEFAULT_AVATAR_SRC,
                  })
                }
                className='h-full w-full object-cover'
              />
            </div>

            <div className='flex min-w-0 flex-1 flex-col gap-1'>
              <span className='truncate text-base leading-6 font-medium text-black dark:text-white'>
                {userName}
              </span>
              <span className='truncate text-sm leading-5 text-[#767676]'>
                {userEmail}
              </span>
            </div>
          </div>

          <div className='h-px bg-[#EFEFEF] dark:bg-white/[0.06]' />

          <div className='flex h-6 items-center gap-2'>
            <Moon className='size-5 shrink-0 stroke-[1.2]' />
            <span className='flex-1 truncate text-base leading-6 font-medium'>
              Dark mode
            </span>

            <button
              type='button'
              role='switch'
              aria-checked={isDark}
              aria-label='Toggle dark mode'
              onClick={handleDarkToggle}
              className={cn(
                'relative h-[23px] w-[46px] shrink-0 cursor-pointer rounded-full transition-colors',
                isDark ? 'bg-[#95FF00]' : 'bg-[#EEEEEE] dark:bg-white/[0.14]'
              )}
            >
              <span
                className={cn(
                  'absolute top-[2px] block size-[19px] rounded-full bg-white shadow-sm transition-all',
                  isDark ? 'left-[25px] bg-[#0F1A00]' : 'left-[2px]'
                )}
              />
            </button>
          </div>

          <div className='h-px bg-[#EFEFEF] dark:bg-white/[0.06]' />

          <button
            type='button'
            onClick={() => void handleLogout()}
            className='flex h-6 w-full cursor-pointer items-center gap-2 text-left'
          >
            <LogIn className='size-5 shrink-0 stroke-[1.2]' />
            <span className='flex-1 truncate text-base leading-6 font-medium'>
              Log out
            </span>
            <ChevronRight className='size-4 shrink-0 stroke-[1.2]' />
          </button>
        </div>
      </aside>
    </div>
  )
}
