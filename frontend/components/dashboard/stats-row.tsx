'use client'

import type { ReactNode } from 'react'
import { BookOpen, Award, GraduationCap, Clock, Calendar } from 'lucide-react'

export interface StatItem {
  id: string
  label: string
  value: string | number
  suffix?: string
  icon: ReactNode
  iconBoxClass: string
}

export interface StatsRowProps {
  items?: StatItem[]
  totalCourses?: number
  certificates?: number
  quizzesPassed?: number
  watchtime?: string | number
  watchtimeSuffix?: string
  dayStreak?: number
}

export default function StatsRow({
  items,
  totalCourses = 24,
  certificates = 3,
  quizzesPassed = 95,
  watchtime = '42.5',
  watchtimeSuffix = 'min/day',
  dayStreak = 16,
}: StatsRowProps) {
  const stats: StatItem[] = items ?? [
    {
      id: 'total-courses',
      label: 'Total Courses',
      value: totalCourses,
      icon: <BookOpen className='size-4 stroke-[1.75] text-[#FF9500]' />,
      iconBoxClass: 'bg-[#FF9500]/15 dark:bg-[#2A200E]',
    },
    {
      id: 'certificates',
      label: 'Certificates',
      value: certificates,
      icon: <Award className='size-4 stroke-[1.75] text-[#95FF00]' />,
      iconBoxClass: 'bg-[#95FF00]/15 dark:bg-[#1A260D]',
    },
    {
      id: 'quizzes-passed',
      label: 'QuizzesPassed',
      value: quizzesPassed,
      icon: <GraduationCap className='size-4 stroke-[1.75] text-[#FF453A]' />,
      iconBoxClass: 'bg-[#FF453A]/15 dark:bg-[#291414]',
    },
    {
      id: 'watchtime',
      label: 'Watchtime',
      value: watchtime,
      suffix: watchtimeSuffix,
      icon: <Clock className='size-4 stroke-[1.75] text-[#0A84FF]' />,
      iconBoxClass: 'bg-[#0A84FF]/15 dark:bg-[#102033]',
    },
    {
      id: 'day-streak',
      label: 'Day Streak',
      value: dayStreak,
      icon: <Calendar className='size-4 stroke-[1.75] text-[#BF5AF2]' />,
      iconBoxClass: 'bg-[#BF5AF2]/15 dark:bg-[#21122E]',
    },
  ]

  return (
    <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4'>
      {stats.map((stat) => (
        <div
          key={stat.id}
          className='bg-card dark:bg-[#0A0A0A] rounded-[28px] p-5 sm:p-6 border border-border/50 dark:border-white/[0.04] flex flex-col justify-between min-h-[156px]'
        >
          {/* Top Icon Badge */}
          <div
            className={`size-9 rounded-xl flex items-center justify-center shrink-0 ${stat.iconBoxClass}`}
          >
            {stat.icon}
          </div>

          {/* Label + Big Numeric Value */}
          <div className='mt-5 flex flex-col gap-2.5'>
            <span className='text-sm sm:text-[15px] font-normal text-foreground/90 leading-snug'>
              {stat.label}
            </span>

            <div className='flex items-baseline gap-1.5 min-w-0'>
              <span className='font-numeric text-3xl sm:text-[34px] font-normal leading-none tracking-[-0.02em] text-foreground'>
                {stat.value}
              </span>
              {stat.suffix ? (
                <span className='text-xs font-light text-muted-foreground truncate'>
                  {stat.suffix}
                </span>
              ) : null}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}