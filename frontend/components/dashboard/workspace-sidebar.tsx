'use client'

import { useEffect, useState, useSyncExternalStore, type CSSProperties } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  X,
  ArrowRight,
  ChevronRight,
  ReceiptText,
  Moon,
  LogOut,
} from 'lucide-react'

import { STUDENT_NAV_ITEMS } from '@/lib/navigation'

export interface WorkspaceNavItem {
  id: string
  label: string
  description?: string
  href?: string
  onClick?: () => void
}

export interface WorkspaceSidebarProps {
  open: boolean
  onClose: () => void
  brandName?: string
  logoUrl?: string
  subtitle?: string
  userName?: string
  userEmail?: string
  avatarUrl?: string
  navItems?: WorkspaceNavItem[]
  /** Admins also get a shortcut card to the admin panel. */
  isAdmin?: boolean
  darkMode?: boolean
  onToggleDarkMode?: (nextDark: boolean) => void
  onInvoicesClick?: () => void
  onLogoutClick?: () => void
}

const DEFAULT_LOGO_SRC = '/images/logo.svg'
const FALLBACK_LOGO_SRC = '/images/logo.svg'
const DEFAULT_AVATAR_SRC = '/images/figma/user-avatar.jpg'

// Invoices already has a dedicated row at the bottom of the drawer.
const DEFAULT_NAV_ITEMS: WorkspaceNavItem[] = STUDENT_NAV_ITEMS.filter(
  (item) => item.id !== 'invoices'
)

function subscribeHtmlDarkClass(callback: () => void) {
  if (typeof document === 'undefined') return () => {}
  const observer = new MutationObserver(callback)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  })
  return () => observer.disconnect()
}

function getHtmlDarkClassSnapshot(): boolean {
  if (typeof document === 'undefined') return false
  return document.documentElement.classList.contains('dark')
}

export default function WorkspaceSidebar({
  open,
  onClose,
  brandName = 'ROTA',
  logoUrl = DEFAULT_LOGO_SRC,
  subtitle = 'Your Workspace',
  userName = 'Mohammad Hossein Valizadeh',
  userEmail = 'm.hoseyn.gm@gmail.com',
  avatarUrl = DEFAULT_AVATAR_SRC,
  navItems = DEFAULT_NAV_ITEMS,
  isAdmin = false,
  darkMode,
  onToggleDarkMode,
  onInvoicesClick,
  onLogoutClick,
}: WorkspaceSidebarProps) {
  const router = useRouter()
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

  const domDark = useSyncExternalStore(
    subscribeHtmlDarkClass,
    getHtmlDarkClassSnapshot,
    () => false
  )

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

  const logoSrc =
    logoOverride?.base === resolvedLogoBase ? logoOverride.src : resolvedLogoBase
  const imgSrc =
    avatarOverride?.base === resolvedAvatarBase
      ? avatarOverride.src
      : resolvedAvatarBase
  const isDark = typeof darkMode === 'boolean' ? darkMode : domDark

  const lightLogoMaskStyle: CSSProperties = {
    backgroundColor: '#30401b',
    WebkitMaskImage: `url("${logoSrc}")`,
    maskImage: `url("${logoSrc}")`,
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
    WebkitMaskPosition: 'left center',
    maskPosition: 'left center',
    WebkitMaskSize: 'contain',
    maskSize: 'contain',
  }

  const handleDarkToggle = () => {
    const next = !isDark
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', next)
    }
    onToggleDarkMode?.(next)
  }

  const baseItems = navItems.length > 0 ? navItems : DEFAULT_NAV_ITEMS
  const items: WorkspaceNavItem[] = isAdmin
    ? [
        {
          id: 'admin-panel',
          label: 'Admin Panel',
          href: '/admin',
          description:
            'Manage platform users, payments, announcements and support.',
        },
        ...baseItems.filter((item) => item.id !== 'admin-panel'),
      ]
    : baseItems

  const handleInvoicesClick = () => {
    if (onInvoicesClick) {
      onInvoicesClick()
    } else {
      router.push('/payments/history')
    }
    onClose()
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
      className='fixed inset-0 z-50 flex justify-start bg-black/45 dark:bg-black/75 backdrop-blur-[2px] font-[family-name:var(--font-neue-machina)]'
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className='sidebar-scroll relative w-full max-w-[430px] h-full bg-white dark:bg-[#0A0A0A] text-[#1e1e1e] dark:text-[#E0E0E0] border-r border-[#EFEFEF] dark:border-white/[0.05] overflow-y-auto flex flex-col justify-between p-6 sm:p-7 shadow-2xl max-md:px-8 max-md:pt-10 max-md:pb-8 max-md:font-[family-name:var(--font-lato)]'
      >
        {/* Top-Left Ambient Lime/Olive Glow */}
        <div
          aria-hidden='true'
          className='pointer-events-none absolute -top-24 -left-24 w-80 h-64 rounded-full select-none max-md:-top-28 max-md:-left-28 max-md:h-[360px] max-md:w-[420px]'
        >
          <div
            className='w-full h-full dark:hidden'
            style={{
              background:
                'radial-gradient(circle, rgba(214, 247, 158, 0.58) 0%, rgba(235, 250, 214, 0.24) 48%, transparent 75%)',
            }}
          />
          <div
            className='hidden dark:block w-full h-full'
            style={{
              background:
                'radial-gradient(circle, rgba(78, 118, 26, 0.36) 0%, rgba(34, 52, 18, 0.14) 52%, transparent 75%)',
            }}
          />
        </div>

        {/* Top Section: Brand Logo + Workspace Header + 2-Col Grid */}
        <div className='relative z-10 flex flex-col gap-6'>
          {/* Brand Logo: #30401b in Light Mode, #E0E0E0 in Dark Mode */}
          <div className='relative inline-flex items-center h-7 sm:h-8 w-fit'>
            <img
              src={logoSrc}
              alt={`${brandName} logo`}
              onError={() => {
                if (logoSrc !== FALLBACK_LOGO_SRC) {
                  setLogoOverride({
                    base: resolvedLogoBase,
                    src: FALLBACK_LOGO_SRC,
                  })
                }
              }}
              className='h-full w-auto object-contain select-none transition duration-200 dark:grayscale dark:brightness-[0.88] dark:contrast-125 dark:opacity-100 opacity-0'
            />
            <span
              role='img'
              aria-label={`${brandName} logo`}
              style={lightLogoMaskStyle}
              className='absolute inset-0 w-full h-full select-none transition duration-200 dark:hidden pointer-events-none'
            />
          </div>

          {/* Subheader + Close Button */}
          <div className='flex items-center justify-between gap-3 pt-1'>
            <h2 className='text-lg sm:text-xl font-normal text-[#1e1e1e] dark:text-[#E0E0E0] tracking-[-0.01em]'>
              {subtitle}
            </h2>

            <button
              type='button'
              onClick={onClose}
              aria-label='Close workspace sidebar'
              className='size-8 rounded-full flex items-center justify-center text-[#1e1e1e] dark:text-[#E0E0E0] hover:bg-[#F3F3F5] dark:hover:bg-white/[0.06] transition cursor-pointer'
            >
              <X className='size-4 stroke-[1.75]' />
            </button>
          </div>

          {/* 2-Column Workspace Cards Grid */}
          <div className='grid grid-cols-2 gap-3.5 max-md:gap-2'>
            {items.map((item) => {
              const itemClassName =
                'text-left rounded-[22px] bg-[#FAFAFA] dark:bg-[#111111] hover:bg-[#F4F4F5] dark:hover:bg-[#161616] border border-[#F0F0F0] dark:border-white/[0.04] p-4 sm:p-5 min-h-[116px] flex flex-col justify-between gap-3 transition cursor-pointer group max-md:min-h-0 max-md:items-center max-md:rounded-[20px] max-md:gap-0 max-md:border-0 max-md:p-5'
              const content = (
                <>
                  <div className='flex items-center justify-between gap-2 w-full'>
                    <span className='text-sm sm:text-[15px] font-normal text-[#1e1e1e] dark:text-[#E0E0E0] leading-snug max-md:text-base max-md:leading-6'>
                      {item.label}
                    </span>
                    <ArrowRight className='size-4 stroke-[1.6] text-[#1e1e1e] dark:text-[#E0E0E0]/85 group-hover:translate-x-0.5 transition-transform shrink-0' />
                  </div>

                  {item.description ? (
                    <p className='text-[11px] font-light text-[#1e1e1e]/70 dark:text-[#E0E0E0]/65 leading-[1.45] line-clamp-2 max-md:hidden'>
                      {item.description}
                    </p>
                  ) : null}
                </>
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

        {/* Bottom Section: User Profile Card + Actions */}
        <div className='relative z-10 mt-8 pt-2 flex flex-col gap-2 max-md:mt-auto max-md:gap-0 max-md:overflow-hidden max-md:rounded-[28px] max-md:border max-md:border-[#EFEFEF] max-md:bg-white max-md:pt-0 dark:max-md:border-white/[0.06] dark:max-md:bg-[#0A0A0A]'>
          {/* User Profile Box */}
          <div className='rounded-[22px] bg-[#FAFAFA] dark:bg-[#111111] border border-[#F0F0F0] dark:border-white/[0.04] p-3.5 flex items-center gap-3.5 mb-2 max-md:mb-0 max-md:rounded-none max-md:border-x-0 max-md:border-t-0 max-md:border-b max-md:border-b-[#EFEFEF] max-md:bg-transparent max-md:p-5 max-md:pb-4 dark:max-md:border-b-white/[0.06]'>
            <div className='size-11 rounded-full overflow-hidden bg-[#1A1A1A] border border-[#E6E6E6] dark:border-white/[0.08] shrink-0'>
              <img
                src={imgSrc}
                alt={userName}
                onError={() =>
                  setAvatarOverride({
                    base: resolvedAvatarBase,
                    src: DEFAULT_AVATAR_SRC,
                  })
                }
                className='w-full h-full object-cover'
              />
            </div>

            <div className='min-w-0 flex flex-col'>
              <span className='text-sm font-normal text-[#1e1e1e] dark:text-[#E0E0E0] truncate max-md:text-base'>
                {userName}
              </span>
              <span className='text-xs font-light text-[#1e1e1e]/70 dark:text-[#E0E0E0]/65 truncate max-md:text-sm'>
                {userEmail}
              </span>
            </div>
          </div>

          {/* Invoices Row */}
          <button
            type='button'
            onClick={handleInvoicesClick}
            className='w-full h-12 px-3.5 rounded-2xl hover:bg-[#F7F7F7] dark:hover:bg-white/[0.04] flex items-center justify-between gap-3 text-left transition cursor-pointer max-md:rounded-none max-md:px-5 max-md:hover:bg-transparent dark:max-md:hover:bg-transparent'
          >
            <div className='flex items-center gap-3 min-w-0'>
              <ReceiptText className='size-4 stroke-[1.6] text-[#1e1e1e] dark:text-[#E0E0E0]/85 shrink-0 max-md:size-5' />
              <span className='text-sm font-normal text-[#1e1e1e] dark:text-[#E0E0E0] truncate max-md:text-base'>
                Invoices
              </span>
            </div>
            <ChevronRight className='size-4 stroke-[1.6] text-[#1e1e1e]/60 dark:text-[#E0E0E0]/60 shrink-0' />
          </button>

          {/* Dark Mode Row + Capsule Switch */}
          <div className='w-full h-12 px-3.5 rounded-2xl flex items-center justify-between gap-3 max-md:rounded-none max-md:px-5'>
            <div className='flex items-center gap-3 min-w-0'>
              <Moon className='size-4 stroke-[1.6] text-[#1e1e1e] dark:text-[#E0E0E0]/85 shrink-0 max-md:size-5' />
              <span className='text-sm font-normal text-[#1e1e1e] dark:text-[#E0E0E0] truncate max-md:text-base'>
                Dark mode
              </span>
            </div>

            <button
              type='button'
              role='switch'
              aria-checked={isDark}
              aria-label='Toggle dark mode'
              onClick={handleDarkToggle}
              className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer shrink-0 ${
                isDark
                  ? 'bg-[#95FF00]'
                  : 'bg-[#E5E5EA] dark:bg-white/[0.14]'
              }`}
            >
              <span
                className={`block size-5 rounded-full bg-white shadow-sm transition-transform ${
                  isDark ? 'translate-x-5.5 bg-[#0F1A00]' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>


          {/* Log Out Row */}
          <button
            type='button'
            onClick={() => void handleLogout()}
            className='w-full h-12 px-3.5 rounded-2xl hover:bg-[#F7F7F7] dark:hover:bg-white/[0.04] flex items-center justify-between gap-3 text-left transition cursor-pointer max-md:h-16 max-md:rounded-none max-md:border-t max-md:border-[#EFEFEF] max-md:px-5 max-md:hover:bg-transparent dark:max-md:border-t-white/[0.06] dark:max-md:hover:bg-transparent'
          >
            <div className='flex items-center gap-3 min-w-0'>
              <LogOut className='size-4 stroke-[1.6] text-[#1e1e1e] dark:text-[#E0E0E0]/85 shrink-0 max-md:size-5' />
              <span className='text-sm font-normal text-[#1e1e1e] dark:text-[#E0E0E0] truncate max-md:text-base'>
                Log out
              </span>
            </div>
            <ChevronRight className='size-4 stroke-[1.6] text-[#1e1e1e]/60 dark:text-[#E0E0E0]/60 shrink-0' />
          </button>
        </div>
      </aside>
    </div>
  )
}