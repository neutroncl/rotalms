'use client'

import { useState } from 'react'
import {
  ArrowUpRight,
  BadgeCheck,
  Check,
  Medal,
  Sparkles,
  SquarePen,
} from 'lucide-react'

export interface StudentProfileCardProps {
  roleLabel?: string
  fullName?: string
  bio?: string
  avatarUrl?: string
  progressPercent?: number
  enrolledCount?: number
  completedCount?: number
  certificatesCount?: number
  isEditing?: boolean
  onEditClick?: () => void
  onEditRoleClick?: () => void
}

const CONFETTI_PIECES = [
  // Top-left cluster
  { x: 18, y: 12, w: 7, h: 11, rot: -22, color: '#34C759' },
  { x: 11, y: 24, w: 6, h: 9, rot: 18, color: '#FF4F8B' },
  { x: 8, y: 36, w: 8, h: 6, rot: -35, color: '#34C759' },
  { x: 22, y: 39, w: 7, h: 8, rot: 28, color: '#FFCC00' },
  { x: 15, y: 53, w: 6, h: 9, rot: -14, color: '#FF4F8B' },
  { x: 28, y: 60, w: 7, h: 10, rot: 15, color: '#0A84FF' },
  { x: 22, y: 74, w: 9, h: 7, rot: -26, color: '#FF4F8B' },
  { x: 27, y: 78, w: 8, h: 9, rot: 22, color: '#0A84FF' },
  // Top-center cluster
  { x: 43, y: 10, w: 7, h: 11, rot: -16, color: '#0A84FF' },
  { x: 48, y: 12, w: 8, h: 8, rot: 32, color: '#FF4F8B' },
  { x: 57, y: 9, w: 8, h: 9, rot: -24, color: '#AF52DE' },
  { x: 59, y: 14, w: 6, h: 9, rot: 12, color: '#0A84FF' },
  { x: 68, y: 14, w: 8, h: 6, rot: -19, color: '#34C759' },
  { x: 77, y: 10, w: 7, h: 10, rot: 25, color: '#AF52DE' },
  { x: 36, y: 26, w: 8, h: 6, rot: -28, color: '#FFCC00' },
  { x: 76, y: 26, w: 8, h: 9, rot: 19, color: '#FF3B30' },
  { x: 84, y: 23, w: 7, h: 8, rot: -12, color: '#AF52DE' },
  // Top-right cluster
  { x: 92, y: 29, w: 8, h: 10, rot: 24, color: '#34C759' },
  { x: 114, y: 31, w: 8, h: 10, rot: -20, color: '#FF3B30' },
  { x: 98, y: 42, w: 7, h: 6, rot: 14, color: '#FFCC00' },
  { x: 107, y: 41, w: 7, h: 8, rot: -30, color: '#FF3B30' },
  { x: 89, y: 56, w: 8, h: 9, rot: 27, color: '#34C759' },
  { x: 85, y: 63, w: 8, h: 6, rot: -18, color: '#0A84FF' },
  { x: 97, y: 61, w: 8, h: 6, rot: 16, color: '#AF52DE' },
  { x: 103, y: 66, w: 8, h: 6, rot: -10, color: '#0A84FF' },
  { x: 112, y: 58, w: 8, h: 6, rot: 22, color: '#FF4F8B' },
  { x: 84, y: 79, w: 8, h: 7, rot: -25, color: '#FF4F8B' },
  { x: 115, y: 76, w: 7, h: 10, rot: 18, color: '#FF3B30' },
]

export default function StudentProfileCard({
  roleLabel = 'Student',
  fullName = 'Mohammad Hossein Valizadeh',
  bio = 'UI/UX Designer focused on crafting intuitive digital experiences. I bridge the gap between user needs and business goals through research-driven design and functional prototyping. Dedicated to continuous learning and building products that matter',
  avatarUrl,
  progressPercent = 76,
  enrolledCount = 6,
  completedCount = 35,
  certificatesCount = 3,
  isEditing = false,
  onEditClick,
  onEditRoleClick,
}: StudentProfileCardProps) {

  // Smart fallback: Generates an avatar with the user's initials if no S3 URL is provided or if it fails
  const fallbackAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName)}&background=FF4D5E&color=fff&size=256`

  const [imgSrc, setImgSrc] = useState(avatarUrl || fallbackAvatar)

  const clampedProgress = Math.max(0, Math.min(100, progressPercent))
  const ringSize = 158
  const strokeWidth = 5.5
  const radius = (ringSize - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const dashLength = (clampedProgress / 100) * circumference

  // Split name nicely across two lines if it has multiple words
  const nameParts = fullName.trim().split(/\s+/)
  const firstLineName = nameParts.length > 2 ? nameParts.slice(0, 2).join(' ') : fullName
  const secondLineName = nameParts.length > 2 ? nameParts.slice(2).join(' ') : ''

  return (
    <section className='relative bg-white dark:bg-[#0A0A0A] rounded-[32px] p-5 sm:p-6 border border-[#EFEFEF] dark:border-white/[0.04] overflow-hidden flex flex-col justify-between gap-6 h-full max-md:min-h-[399px] max-md:rounded-[32px] max-md:border-0 max-md:bg-[radial-gradient(120%_70%_at_50%_100%,#EEFFD9_0%,#F9FFF2_45%,#FFFFFF_78%)] max-md:p-2 max-md:pb-9 dark:max-md:bg-[#0A0A0A]'>
      {/* Top Ambient Confetti & Soft Tint Wash */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-x-0 top-0 h-64 overflow-hidden select-none max-md:hidden'
      >
        {/* Light & Dark top glow */}
        <div
          className='absolute inset-0 dark:hidden'
          style={{
            background:
              'radial-gradient(ellipse 85% 75% at 50% 0%, rgba(235, 250, 214, 0.55) 0%, rgba(255, 255, 255, 0) 78%)',
          }}
        />
        <div
          className='hidden dark:block absolute inset-0'
          style={{
            background:
              'radial-gradient(ellipse 85% 75% at 50% 0%, rgba(36, 54, 20, 0.42) 0%, rgba(10, 10, 10, 0) 78%)',
          }}
        />

        {/* Scattered Confetti Shapes */}
        <svg
          viewBox='0 0 120 92'
          className='w-full h-full'
          preserveAspectRatio='xMidYMin slice'
        >
          {CONFETTI_PIECES.map((piece, idx) => (
            <rect
              key={idx}
              x={piece.x}
              y={piece.y}
              width={piece.w * 0.45}
              height={piece.h * 0.45}
              rx='0.7'
              fill={piece.color}
              opacity='0.92'
              transform={`rotate(${piece.rot} ${piece.x + piece.w * 0.225} ${piece.y + piece.h * 0.225})`}
            />
          ))}
        </svg>
      </div>

      {/* Top Row: Edit Button (hidden while editing) */}
      <div className='relative z-10 flex items-center justify-end min-h-[44px]'>
        {!isEditing ? (
          <button
            type='button'
            onClick={onEditClick}
            aria-label='Edit profile'
            className='size-11 rounded-full bg-white/90 dark:bg-[#111111]/90 border border-[#EAEAEA] dark:border-white/[0.08] hover:border-[#CCCCCC] dark:hover:border-white/20 flex items-center justify-center text-[#262626] dark:text-white/90 transition cursor-pointer max-md:border-[#EFEFEF] max-md:bg-white max-md:text-[#1e1e1e]'
          >
            <SquarePen className='hidden size-4 stroke-[1.75] md:block' />
            <ArrowUpRight className='size-4 stroke-[1.75] md:hidden' />
          </button>
        ) : null}
      </div>

      {/* Center Avatar with Coral Progress Ring */}
      <div className='relative z-10 flex flex-col items-center -mt-3'>
        <div className='relative size-[158px] flex items-center justify-center max-md:size-[120px]'>
          <svg
            width={ringSize}
            height={ringSize}
            viewBox={`0 0 ${ringSize} ${ringSize}`}
            className='absolute inset-0 -rotate-90 pointer-events-none max-md:hidden'
          >
            {/* Subtle track */}
            <circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={radius}
              fill='none'
              stroke='currentColor'
              className='text-[#F0F0F0] dark:text-white/[0.06]'
              strokeWidth={strokeWidth}
            />
            {/* Active coral arc */}
            <circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={radius}
              fill='none'
              stroke='#FF4D5E'
              strokeWidth={strokeWidth}
              strokeLinecap='round'
              strokeDasharray={`${dashLength} ${circumference}`}
            />
          </svg>
          <div className='size-[132px] rounded-full overflow-hidden bg-[#1A1A1A] ring-2 ring-white dark:ring-[#0A0A0A] max-md:size-[120px] max-md:ring-0'>
            <img
              src={imgSrc}
              alt={fullName}
              onError={() => setImgSrc(fallbackAvatar)} // Gracefully falls back if S3 image fails to load
              className='w-full h-full object-cover'
            />
          </div>
          <span className='pointer-events-none absolute -bottom-2.5 left-1/2 hidden size-[22px] -translate-x-1/2 items-center justify-center rounded-full bg-[#34C759] ring-2 ring-white max-md:flex dark:ring-[#0A0A0A]'>
            <Check className='size-3.5 stroke-[3] text-[#0F1A00]' />
          </span>
        </div>

        {/* Role + Name + Bio */}
        <div className='mt-4 flex flex-col items-center text-center max-w-xs sm:max-w-sm max-md:mt-9'>
          <div className='inline-flex items-center gap-1.5'>
            <span className='text-xs sm:text-sm font-normal text-[#7A7A7E] dark:text-[#8E8E93] max-md:text-sm max-md:leading-5'>
              {roleLabel}
            </span>
            {!isEditing ? (
              <button
                type='button'
                onClick={onEditRoleClick ?? onEditClick}
                aria-label={`Edit ${roleLabel}`}
                className='size-5 rounded-full inline-flex items-center justify-center text-[#8E8E93] dark:text-[#71717A] hover:text-[#111111] dark:hover:text-white hover:bg-[#F3F3F5] dark:hover:bg-white/[0.06] transition cursor-pointer max-md:hidden'
              >
                <SquarePen className='size-3 stroke-[1.75]' />
              </button>
            ) : null}
          </div>
          <h1 className='mt-2 text-2xl sm:text-[32px] font-normal text-[#111111] dark:text-white leading-[1.18] tracking-[-0.02em] max-md:mt-0 max-md:leading-8'>
            {secondLineName ? (
              <>
                <span className='block'>{firstLineName}</span>
                <span className='block'>{secondLineName}</span>
              </>
            ) : (
              fullName
            )}
          </h1>
          <p className='mt-4 text-xs sm:text-[13.5px] font-light text-[#6E6E73] dark:text-[#8E8E93] leading-[1.55] max-md:hidden'>
            {bio}
          </p>
        </div>
      </div>

      {/* Mobile compact metrics (Figma mobile frame) */}
      <div className='relative z-10 hidden items-center justify-center gap-16 pb-1 max-md:flex'>
        <div className='flex items-baseline gap-2'>
          <span className='font-numeric text-2xl leading-none font-normal text-[#111111] dark:text-white'>
            {enrolledCount}
          </span>
          <span className='text-xs font-light text-[#7A7A7E] dark:text-[#8E8E93]'>
            Enrolled
          </span>
        </div>
        <div className='flex items-baseline gap-2'>
          <span className='font-numeric text-2xl leading-none font-normal text-[#111111] dark:text-white'>
            {completedCount}
          </span>
          <span className='text-xs font-light text-[#7A7A7E] dark:text-[#8E8E93]'>
            Completed
          </span>
        </div>
      </div>

      {/* Bottom 3-Column Metrics */}
      <div className='relative z-10 grid grid-cols-3 items-center pt-2 pb-1 max-md:hidden'>
        {/* Enrolled */}
        <div className='flex flex-col items-center justify-center gap-1.5 px-2'>
          <div className='size-9 rounded-full bg-[#FFF6E5] dark:bg-[#241B0C] flex items-center justify-center'>
            <Sparkles className='size-4 stroke-[1.75] text-[#FF9F0A]' />
          </div>
          <span className='font-numeric text-xl sm:text-2xl font-normal text-[#111111] dark:text-white leading-tight'>
            {enrolledCount}
          </span>
          <span className='text-[11px] sm:text-xs font-light text-[#7A7A7E] dark:text-[#8E8E93]'>
            Enrolled
          </span>
        </div>

        {/* Completed */}
        <div className='flex flex-col items-center justify-center gap-1.5 px-2 border-x border-[#EFEFEF] dark:border-white/[0.06]'>
          <div className='size-9 rounded-full bg-[#E8FAEE] dark:bg-[#102917] flex items-center justify-center'>
            <BadgeCheck className='size-4 stroke-[1.75] text-[#34C759] fill-[#34C759]/20' />
          </div>
          <span className='font-numeric text-xl sm:text-2xl font-normal text-[#111111] dark:text-white leading-tight'>
            {completedCount}
          </span>
          <span className='text-[11px] sm:text-xs font-light text-[#7A7A7E] dark:text-[#8E8E93]'>
            Completed
          </span>
        </div>

        {/* Certificates */}
        <div className='flex flex-col items-center justify-center gap-1.5 px-2'>
          <div className='size-9 rounded-full bg-[#FFECEB] dark:bg-[#291313] flex items-center justify-center'>
            <Medal className='size-4 stroke-[1.75] text-[#FF453A]' />
          </div>
          <span className='font-numeric text-xl sm:text-2xl font-normal text-[#111111] dark:text-white leading-tight'>
            {certificatesCount}
          </span>
          <span className='text-[11px] sm:text-xs font-light text-[#7A7A7E] dark:text-[#8E8E93]'>
            Certificates
          </span>
        </div>
      </div>
    </section>
  )
}