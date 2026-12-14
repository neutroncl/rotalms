'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import {
  X,
  ArrowRight,
  ChevronRight,
  ReceiptText,
  Moon,
  LogOut,
} from 'lucide-react'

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
  darkMode?: boolean
  onToggleDarkMode?: (nextDark: boolean) => void
  onInvoicesClick?: () => void
  onLogoutClick?: () => void
}

const DEFAULT_LOGO_SRC = '/images/logo.svg'
const FALLBACK_LOGO_SRC = '/logo.svg'
const DEFAULT_AVATAR_SRC = '/avatar.jpg'

const DEFAULT_NAV_ITEMS: WorkspaceNavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    description: 'This section will not be displayed publicly on the profile.',
  },
  {
    id: 'my-courses',
    label: 'My Courses',
    description: 'This section will not be displayed publicly on the profile.',
  },
  {
    id: 'live-sessions',
    label: 'Live Sessions',
    description: 'This section will not be displayed publicly on the profile.',
  },
  {
    id: 'resume-learning',
    label: 'Resume Learning',
    description: 'This section will not be displayed publicly on the profile.',
  },
  {
    id: 'certificates',
    label: 'Certificates',
    description: 'This section will not be displayed publicly on the profile.',
  },
  {
    id: 'support',
    label: 'Support',
    description: 'This section will not be displayed publicly on the profile.',
  },
]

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
  darkMode,
  onToggleDarkMode,
  onInvoicesClick,
  onLogoutClick,
}: WorkspaceSidebarProps) {
  const [logoSrc, setLogoSrc] = useState(logoUrl || DEFAULT_LOGO_SRC)
  const [imgSrc, setImgSrc] = useState(avatarUrl || DEFAULT_AVATAR_SRC)
  const [internalDark, setInternalDark] = useState(false)

  useEffect(() => {
    setLogoSrc(logoUrl || DEFAULT_LOGO_SRC)
  }, [logoUrl])

  useEffect(() => {
    setImgSrc(avatarUrl || DEFAULT_AVATAR_SRC)
  }, [avatarUrl])

  useEffect(() => {
    if (typeof darkMode === 'boolean') {
      setInternalDark(darkMode)
      return
    }
    if (typeof document !== 'undefined') {
      setInternalDark(document.documentElement.classList.contains('dark'))
    }
  }, [darkMode, open])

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

  const isDark = typeof darkMode === 'boolean' ? darkMode : internalDark

  // Light mode uses #30401b (masked over logo shape so any SVG fill works cleanly);
  // Dark mode shifts the logo to #E0E0E0.
  const logoMaskStyle: CSSProperties = {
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
    setInternalDark(next)
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', next)
    }
    onToggleDarkMode?.(next)
  }

  const items = navItems.length > 0 ? navItems : DEFAULT_NAV_ITEMS

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-label={subtitle}
      onClick={onClose}
      className='fixed inset-0 z-50 flex justify-start bg-black/45 dark:bg-black/75 backdrop-blur-[2px]'
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className='relative w-full max-w-[430px] h-full bg-white dark:bg-[#0A0A0A] border-r border-[#EFEFEF] dark:border-white/[0.05] overflow-y-auto flex flex-col justify-between p-6 sm:p-7 shadow-2xl'
      >
        {/* Top-Left Ambient Lime/Olive Glow */}
        <div
          aria-hidden='true'
          className='pointer-events-none absolute -top-24 -left-24 w-80 h-64 rounded-full select-none'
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
          <div className='flex items-center'>
            {/* Hidden img keeps fallback & aspect measurement intact */}
            <img
              src={logoSrc}
              alt={`${brandName} logo`}
              onError={() => {
                if (logoSrc !== FALLBACK_LOGO_SRC) {
                  setLogoSrc(FALLBACK_LOGO_SRC)
                }
              }}
              className='h-7 sm:h-8 w-auto object-contain select-none dark:grayscale dark:brightness-[0.88] dark:contrast-125 dark:opacity-100 opacity-0 pointer-events-none'
            />
            <span
              role='img'
              aria-label={`${brandName} logo`}
              style={logoMaskStyle}
              className='h-7 sm:h-8 w-36 -ml-28 sm:-ml-32 select-none transition duration-200 dark:hidden shrink-0'
            />
          </div>

          {/* Subheader + Close Button */}
          <div className='flex items-center justify-between gap-3 pt-1'>
            <h2 className='text-lg sm:text-xl font-normal text-[#1A1A1A] dark:text-[#E0E0E0] tracking-[-0.01em]'>
              {subtitle}
            </h2>

            <button
              type='button'
              onClick={onClose}
              aria-label='Close workspace sidebar'
              className='size-8 rounded-full flex items-center justify-center text-[#262626] dark:text-[#E0E0E0] hover:bg-[#F3F3F5] dark:hover:bg-white/[0.06] transition cursor-pointer'
            >
              <X className='size-4 stroke-[1.75]' />
            </button>
          </div>

          {/* 2-Column Workspace Cards Grid */}
          <div className='grid grid-cols-2 gap-3.5'>
            {items.map((item) => (
              <button
                key={item.id}
                type='button'
                onClick={() => {
                  item.onClick?.()
                  onClose()
                }}
                className='text-left rounded-[22px] bg-[#FAFAFA] dark:bg-[#111111] hover:bg-[#F4F4F5] dark:hover:bg-[#161616] border border-[#F0F0F0] dark:border-white/[0.04] p-4 sm:p-5 min-h-[116px] flex flex-col justify-between gap-3 transition cursor-pointer group'
              >
                <div className='flex items-center justify-between gap-2 w-full'>
                  <span className='text-sm sm:text-[15px] font-normal text-[#1A1A1A] dark:text-[#E0E0E0] leading-snug'>
                    {item.label}
                  </span>
                  <ArrowRight className='size-4 stroke-[1.6] text-[#262626] dark:text-[#E0E0E0]/85 group-hover:translate-x-0.5 transition-transform shrink-0' />
                </div>

                {item.description ? (
                  <p className='text-[11px] font-light text-[#8E8E93] dark:text-[#7A7A80] leading-[1.45] line-clamp-2'>
                    {item.description}
                  </p>
                ) : null}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Section: User Profile Card + Actions */}
        <div className='relative z-10 mt-8 pt-2 flex flex-col gap-2'>
          {/* User Profile Box */}
          <div className='rounded-[22px] bg-[#FAFAFA] dark:bg-[#111111] border border-[#F0F0F0] dark:border-white/[0.04] p-3.5 flex items-center gap-3.5 mb-2'>
            <div className='size-11 rounded-full overflow-hidden bg-[#1A1A1A] border border-[#E6E6E6] dark:border-white/[0.08] shrink-0'>
              <img
                src={imgSrc}
                alt={userName}
                onError={() => setImgSrc(DEFAULT_AVATAR_SRC)}
                className='w-full h-full object-cover'
              />
            </div>

            <div className='min-w-0 flex flex-col'>
              <span className='text-sm font-normal text-[#1A1A1A] dark:text-[#E0E0E0] truncate'>
                {userName}
              </span>
              <span className='text-xs font-light text-[#8E8E93] dark:text-[#7A7A80] truncate'>
                {userEmail}
              </span>
            </div>
          </div>

          {/* Invoices Row */}
          <button
            type='button'
            onClick={() => {
              onInvoicesClick?.()
              onClose()
            }}
            className='w-full h-12 px-3.5 rounded-2xl hover:bg-[#F7F7F7] dark:hover:bg-white/[0.04] flex items-center justify-between gap-3 text-left transition cursor-pointer'
          >
            <div className='flex items-center gap-3 min-w-0'>
              <ReceiptText className='size-4 stroke-[1.6] text-[#262626] dark:text-[#E0E0E0]/85 shrink-0' />
              <span className='text-sm font-normal text-[#262626] dark:text-[#E0E0E0] truncate'>
                Invoices
              </span>
            </div>
            <ChevronRight className='size-4 stroke-[1.6] text-[#8E8E93] dark:text-[#7A7A80] shrink-0' />
          </button>

          {/* Dark Mode Row + Capsule Switch */}
          <div className='w-full h-12 px-3.5 rounded-2xl flex items-center justify-between gap-3'>
            <div className='flex items-center gap-3 min-w-0'>
              <Moon className='size-4 stroke-[1.6] text-[#262626] dark:text-[#E0E0E0]/85 shrink-0' />
              <span className='text-sm font-normal text-[#262626] dark:text-[#E0E0E0] truncate'>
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
            onClick={() => {
              onLogoutClick?.()
              onClose()
            }}
            className='w-full h-12 px-3.5 rounded-2xl hover:bg-[#F7F7F7] dark:hover:bg-white/[0.04] flex items-center justify-between gap-3 text-left transition cursor-pointer'
          >
            <div className='flex items-center gap-3 min-w-0'>
              <LogOut className='size-4 stroke-[1.6] text-[#262626] dark:text-[#E0E0E0]/85 shrink-0' />
              <span className='text-sm font-normal text-[#262626] dark:text-[#E0E0E0] truncate'>
                Log out
              </span>
            </div>
            <ChevronRight className='size-4 stroke-[1.6] text-[#8E8E93] dark:text-[#7A7A80] shrink-0' />
          </button>
        </div>
      </aside>
    </div>
  )
}