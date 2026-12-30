'use client'

import { useState } from 'react'
import { ArrowRight, GraduationCap } from 'lucide-react'

export interface LiveSessionItem {
  id: string
  statusBadge?: string
  isLive?: boolean
  title: string
  courseName: string
  dateText: string
  timeText: string
  watchingCount: number | string
  bannerUrl?: string
  avatars?: string[]
}

export interface UpcomingLivesCardProps {
  id?: string
  title?: string
  sessions?: LiveSessionItem[]
  onJoinClick?: (session: LiveSessionItem) => void
}

const DEFAULT_SESSIONS: LiveSessionItem[] = [
{
  id: 'session-1',
  statusBadge: 'Live Now',
  isLive: true,
  title: 'Grade 11 Mathematics — Trigonometry & Geometry (Full Chapter & Past Papers)',
  courseName: 'G.C.E. O/L Sri Lanka — Target A+ Grade',
  dateText: 'Monday, May 11',
  timeText: '15:30 PM',
  watchingCount: '+98',
  bannerUrl: '/images/math.jpeg',
  avatars: ['/images/avatars/images/avatars/avatar.jpg', '/images/avatars/avatar2.jpg', '/images/avatars/avatar3.jpg'],
},
  {
    id: 'session-2',
    statusBadge: 'Upcoming',
    isLive: false,
    title: 'Structuring design tokens for scale',
    courseName: 'Design System Mastery',
    dateText: 'Wednesday, May 13',
    timeText: '17:00 Pm',
    watchingCount: '+64',
    bannerUrl: '/images/avatars/avatar.jpg',
    avatars: ['/images/avatars/images/avatars/avatar.jpg', '/images/avatars/avatar2.jpg', '/images/avatars/avatar3.jpg'],
  },
  {
    id: 'session-3',
    statusBadge: 'Upcoming',
    isLive: false,
    title: 'Handing off interactive states cleanly',
    courseName: 'Design System Mastery',
    dateText: 'Friday, May 15',
    timeText: '16:00 Pm',
    watchingCount: '+41',
    bannerUrl: '/images/avatars/avatar.jpg',
    avatars: ['/images/avatars/avatar2.jpg', '/images/avatars/images/avatars/avatar.jpg', '/images/avatars/avatar3.jpg'],
  },
]

export default function UpcomingLivesCard({
  id,
  title = 'Upcoming Lives',
  sessions = DEFAULT_SESSIONS,
  onJoinClick,
}: UpcomingLivesCardProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const safeSessions = sessions.length > 0 ? sessions : DEFAULT_SESSIONS
  const current = safeSessions[activeIndex] ?? safeSessions[0]

  return (
    <section
      id={id}
      className='bg-card dark:bg-[#0A0A0A] rounded-[28px] p-5 sm:p-6 border border-border/50 dark:border-white/[0.04] flex flex-col justify-between gap-4 h-full scroll-mt-6 max-md:gap-0 max-md:rounded-[32px] max-md:border-0 max-md:p-2'
    >
      {/* Header */}
      <h2 className='text-lg sm:text-xl font-normal text-foreground tracking-[-0.01em] max-md:px-5 max-md:pt-4 max-md:pb-3 max-md:text-2xl max-md:leading-8'>
        {title}
      </h2>

      {/* Inner spotlight panel */}
      <div className='flex flex-1 flex-col justify-between gap-4 max-md:gap-3 max-md:rounded-[24px] max-md:bg-[#FAFAFA] max-md:p-3 dark:max-md:bg-[#111111]'>
        {/* Banner Preview */}
        <div className='relative w-full h-36 sm:h-40 rounded-[20px] overflow-hidden border border-border/50 dark:border-white/[0.06] bg-muted/40 dark:bg-[#111111] max-md:h-[140px] max-md:rounded-[20px]'>
          {current.bannerUrl ? (
            <img
              src={current.bannerUrl}
              alt={current.title}
              className='w-full h-full object-cover'
            />
          ) : null}
          <div
            aria-hidden='true'
            className='absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent'
          />
        </div>

        {/* Session Details */}
        <div className='flex flex-col gap-2.5 max-md:gap-1.5 max-md:px-2'>
          <div>
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-normal border ${
                current.isLive
                  ? 'bg-[#34C759]/10 text-[#34C759] border-[#34C759]/30'
                  : 'bg-muted/70 dark:bg-white/[0.05] text-muted-foreground border-border/70 dark:border-white/10'
              }`}
            >
              {current.statusBadge ?? (current.isLive ? 'Live Now' : 'Upcoming')}
            </span>
          </div>

          <h3 className='text-base sm:text-lg font-normal text-foreground leading-snug line-clamp-1 max-md:text-base'>
            {current.title}
          </h3>

          <div className='flex items-center gap-2 text-xs sm:text-sm font-light text-muted-foreground max-md:text-xs max-md:leading-4'>
            <GraduationCap className='size-4 stroke-[1.75] shrink-0' />
            <span className='truncate'>{current.courseName}</span>
          </div>

          <div className='flex items-center gap-2 text-xs sm:text-sm text-foreground/80 flex-wrap max-md:text-base'>
            <span className='font-numeric'>{current.dateText}</span>
            <span className='text-muted-foreground'>·</span>
            <span className='font-numeric'>{current.timeText}</span>
          </div>
        </div>

        {/* Footer: Avatars + Watching + Join Now */}
        <div className='flex items-center justify-between gap-3 pt-1 max-md:pt-0 max-md:px-2'>
          <div className='flex items-center gap-2 min-w-0'>
            <div className='flex -space-x-2 shrink-0'>
              {(current.avatars ?? ['/images/avatars/avatar.jpg', '/images/avatars/avatar.jpg', '/images/avatars/avatar.jpg'])
                .slice(0, 3)
                .map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt=''
                    className='size-7 rounded-full object-cover ring-2 ring-card dark:ring-[#0A0A0A]'
                  />
                ))}
              <span className='font-numeric size-7 rounded-full bg-muted dark:bg-[#1E1E1E] ring-2 ring-card dark:ring-[#0A0A0A] text-[11px] font-normal text-foreground flex items-center justify-center'>
                {current.watchingCount}
              </span>
            </div>

            <span className='text-xs sm:text-sm font-light text-muted-foreground truncate max-md:text-sm'>
              Watching
            </span>
          </div>

          <button
            type='button'
            onClick={() => onJoinClick?.(current)}
            className='h-10 px-4 sm:px-5 rounded-full bg-[#95FF00] hover:bg-[#88EB00] active:scale-[0.99] text-[#0F1A00] text-xs sm:text-sm font-normal inline-flex items-center gap-1.5 transition shrink-0 max-md:h-8 max-md:gap-1 max-md:px-2.5 max-md:text-sm'
          >
            <span>Join Now</span>
            <ArrowRight className='size-4 stroke-[2]' />
          </button>
        </div>
      </div>

      {/* Pagination Dots */}
      <div className='flex items-center justify-center gap-2 pt-0.5 max-md:pt-2 max-md:pb-1'>
        {safeSessions.map((session, idx) => {
          const isActive = idx === activeIndex
          return (
            <button
              key={session.id}
              type='button'
              onClick={() => setActiveIndex(idx)}
              aria-label={`View session ${idx + 1}: ${session.title}`}
              className={`rounded-full transition-all ${
                isActive
                  ? 'size-2 bg-foreground'
                  : 'size-1.5 bg-muted-foreground/40 hover:bg-muted-foreground/70'
              }`}
            />
          )
        })}
      </div>
    </section>
  )
}